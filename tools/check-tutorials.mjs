// Builds the code of every tutorial step, so a release or edit that breaks a
// tutorial shows up here instead of in class.
//
// For each tutorials/*.md, each ```template and ```blocks fence becomes a small
// MakeCode project in built/tutorial-checks/, built twice:
//   pinned:  with the package versions the tutorial names (what students get now)
//   current: with this checkout of robot-dance (what the next release would give)
// Then each project is built with `makecode build`, for micro:bit V2.
//
// Usage: node tools/check-tutorials.mjs [tutorial-name ...]
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const outDir = path.join(root, "built", "tutorial-checks")
const only = process.argv.slice(2)

function steps(md) {
    const out = []
    let title = "intro"
    const lines = md.split("\n")
    for (let i = 0; i < lines.length; i++) {
        const h = lines[i].match(/^##\s+(.*?)(\s+@\w+)*\s*$/)
        if (h) title = h[1]
        const f = lines[i].match(/^```(template|blocks)\s*$/)
        if (!f) continue
        const code = []
        for (i++; i < lines.length && !lines[i].startsWith("```"); i++) code.push(lines[i])
        out.push({ title, kind: f[1], code: code.join("\n") + "\n" })
    }
    return out
}

function packages(md) {
    const m = md.match(/```package\n([\s\S]*?)```/)
    const deps = {}
    for (const line of (m?.[1] ?? "").split("\n")) {
        const [name, ver] = line.split("=").map((s) => s?.trim())
        if (name && ver) deps[name] = ver
    }
    return deps
}

const own = JSON.parse(fs.readFileSync(path.join(root, "pxt.json"), "utf8"))
const ownDeps = { ...own.dependencies }
delete ownDeps.core

fs.rmSync(outDir, { recursive: true, force: true })
const results = []
const tutorials = fs.readdirSync(path.join(root, "tutorials")).filter((f) => f.endsWith(".md"))
for (const file of tutorials) {
    const name = file.replace(/\.md$/, "")
    if (only.length && !only.includes(name)) continue
    const md = fs.readFileSync(path.join(root, "tutorials", file), "utf8")
    const pinned = packages(md)
    const modes = { pinned }
    // current checkout: swap robot-dance for this folder (tutorials without it stay pinned only)
    if (pinned["robot-dance"]) {
        // the extension's own files go into the project, with its own dependencies
        const cur = { ...pinned }
        delete cur["robot-dance"]
        modes.current = { ...cur, ...ownDeps }
    }
    steps(md).forEach((step, n) => {
        for (const [mode, deps] of Object.entries(modes)) {
            const dir = path.join(outDir, `${name}-${String(n + 1).padStart(2, "0")}-${mode}`)
            fs.mkdirSync(dir, { recursive: true })
            fs.writeFileSync(path.join(dir, "main.ts"), step.code)
            const extra = mode === "current" ? own.files.filter((f) => f.endsWith(".ts")) : []
            for (const f of extra) fs.copyFileSync(path.join(root, f), path.join(dir, f))
            fs.writeFileSync(
                path.join(dir, "pxt.json"),
                JSON.stringify(
                    {
                        name: `${name}-${n + 1}`,
                        dependencies: { core: "*", radio: "*", ...deps },
                        files: [...extra, "main.ts"],
                        // students use micro:bit V2 only
                        disablesVariants: ["mbdal"],
                        supportedTargets: ["microbit"],
                    },
                    null,
                    2
                )
            )
            let ok = true
            let log = ""
            try {
                execFileSync("makecode", ["build"], { cwd: dir, stdio: "pipe" })
            } catch (e) {
                ok = false
                log = (e.stdout?.toString() ?? "") + (e.stderr?.toString() ?? "")
            }
            results.push({ tutorial: name, step: n + 1, title: step.title, mode, ok, log })
            console.log(`${ok ? "ok  " : "FAIL"} ${name} step ${n + 1} (${step.title}) [${mode}]`)
            if (!ok) console.log(log.split("\n").slice(-25).join("\n"))
        }
    })
}

const failed = results.filter((r) => !r.ok)
const summary = [
    `## Tutorial step check`,
    ``,
    `${results.length - failed.length} of ${results.length} builds passed.`,
    ``,
    `| Tutorial | Step | Title | Code | Result |`,
    `|---|---|---|---|---|`,
    ...results.map((r) => `| ${r.tutorial} | ${r.step} | ${r.title} | ${r.mode} | ${r.ok ? "✅" : "❌"} |`),
].join("\n")
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n")
console.log(`\n${results.length - failed.length}/${results.length} passed`)
process.exit(failed.length ? 1 : 0)
