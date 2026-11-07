#!/usr/bin/env node
// Regenerates the .NET API reference from the published NuGet packages.
// Usage: node tools/apiref/generate.mjs [--family F [--version X]] [--force]
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { spawnSync } from 'node:child_process'
import { packageSlug } from './lib/naming.mjs'
import { resolveFamilies, downloadNupkg } from './lib/registry.mjs'
import { transformRaw } from './lib/pages.mjs'
import { collectPages, symbolCounts, guard, diffPages, formatReport } from './lib/compare.mjs'
import { swapFolders } from './lib/swap.mjs'
import { workingTreeEol, withEol } from './lib/eol.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))

function runAistdocReal(repoRoot) {
    return (pkgsDir, rawDir) => {
        const cfg = path.join(path.dirname(rawDir), 'aistdoc.json')
        fs.writeFileSync(cfg, JSON.stringify({
            aistant: { username: '', password: '', team: 'x', kb: 'x', section: { uri: 'api-reference', title: 'API reference' } },
            source: { mode: 'csharp', packages: pkgsDir, filter: { assembly: '^(Korzh|EasyData)', namespace: '' } },
        }))
        const r = spawnSync('dotnet', ['tool', 'run', 'aistdoc', 'publish', `--config:${cfg}`, `--output:${rawDir}`], {
            cwd: repoRoot, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
            env: { ...process.env, DOTNET_ROLL_FORWARD: 'LatestMajor' },
        })
        const out = (r.stdout ?? '') + (r.stderr ?? '')
        if (r.status !== 0 || !out.includes('Done!') || /crit:/.test(out))
            throw new Error(`AistDoc failed (exit ${r.status}):\n${out.split('\n').slice(-30).join('\n')}`)
    }
}

export async function main(argv, deps = {}) {
    const repoRoot = deps.repoRoot ?? path.resolve(here, '..', '..')
    const log = deps.log ?? console.log
    const fetchImpl = deps.fetch ?? fetch
    const runAistdoc = deps.runAistdoc ?? runAistdocReal(repoRoot)
    const eol = deps.eol ?? workingTreeEol(repoRoot)

    let args
    try {
        args = parseArgs({ args: argv, options: { family: { type: 'string' }, version: { type: 'string' }, force: { type: 'boolean' } } }).values
    } catch (e) { log(e.message); return 2 }
    if (args.version && !args.family) { log('--version needs --family: one number cannot fit EasyQuery and EasyData.'); return 2 }

    const configPath = path.join(repoRoot, 'tools', 'apiref', 'apiref.json')
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'))
    const root = path.join(repoRoot, config.root)

    const plan = await resolveFamilies(config, { family: args.family, version: args.version }, fetchImpl)
    for (const [name, f] of Object.entries(plan)) if (f.notReady) log(`${name}: not ready — ${f.notReady}. Try again later.`)
    const updating = Object.keys(plan).filter(n => plan[n].update)
    if (!updating.length) { log('API reference is up to date.'); return 0 }
    log(`Regenerating ${updating.map(n => `${n} ${plan[n].version}`).join(', ')}`)

    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'apiref-'))
    const pkgsDir = path.join(tmp, 'pkgs'), rawDir = path.join(tmp, 'raw'), outDir = path.join(tmp, 'out')
    fs.mkdirSync(pkgsDir)
    for (const [name, fam] of Object.entries(config.families))
        for (const id of fam.packages) await downloadNupkg(id, plan[name].version, pkgsDir, fetchImpl)

    runAistdoc(pkgsDir, rawDir)

    // Every package — context families included — must have produced output:
    // a missing context package silently drops the links into it.
    const allPackages = Object.values(config.families).flatMap(f => f.packages.map(id => ({ id, slug: packageSlug(id) })))
    const hasTypePages = dir => fs.existsSync(dir) && fs.readdirSync(dir, { withFileTypes: true })
        .some(e => e.isDirectory() && fs.readdirSync(path.join(dir, e.name)).some(f => f.endsWith('.md') && f !== '$index.md'))
    const silent = allPackages.filter(p => !hasTypePages(path.join(rawDir, p.slug)))
    if (silent.length) { log(`AistDoc produced nothing for: ${silent.map(p => p.id).join(', ')}. Nothing was changed.`); return 1 }

    const allPackageSlugs = new Set(allPackages.map(p => p.slug))
    const selected = updating.flatMap(n => config.families[n].packages.map(id => ({ id, slug: packageSlug(id) })))
    const { pages } = transformRaw({ rawDir, outDir, existingRoot: root, base: config.base, packages: selected, allPackageSlugs, eol })

    const oldPages = new Map(), newPages = collectPages(outDir)
    for (const { slug } of selected) for (const [k, v] of collectPages(path.join(root, slug), slug)) oldPages.set(k, v)

    const { fatal, loss } = guard(oldPages, newPages, selected.map(p => p.slug))
    if (fatal.length) { log(['Generated output is missing:', ...fatal.map(p => `  ${p}`), 'Nothing was changed.'].join('\n')); return 1 }
    if (loss.length) {
        log(['Loss guard failed:', ...loss.map(p => `  ${p}`)].join('\n'))
        if (!args.force) { log('Nothing was changed. Re-run with --force to accept.'); return 1 }
    }

    const reportPath = path.join(tmp, 'report.md')
    const diff = diffPages(oldPages, newPages)
    fs.writeFileSync(reportPath, formatReport(diff, symbolCounts(oldPages), symbolCounts(newPages)))

    // The recorded versions are written first and restored if the swap fails,
    // so pages and apiref.json never disagree.
    const configBefore = fs.readFileSync(configPath, 'utf8')
    for (const n of updating) config.families[n].version = plan[n].version
    fs.writeFileSync(configPath, withEol(JSON.stringify(config, null, 2) + '\n', eol))
    try {
        swapFolders(root, outDir, selected.map(p => p.slug), deps.git)
    } catch (e) {
        fs.writeFileSync(configPath, configBefore)
        throw e
    }

    log(`Generated ${pages} pages. Removed: ${diff.removed.length}, added: ${diff.added.length}, pages with member or link changes: ${diff.changed.length}.`)
    log(`Report: ${reportPath}`)
    return 0
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).then(code => process.exit(code), e => { console.error(e.message); process.exit(1) })
}
