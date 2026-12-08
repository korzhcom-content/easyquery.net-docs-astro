#!/usr/bin/env node
// Reports, per family in apiref.json, whether nuget.org has a newer stable release to document.
// Usage: node tools/apiref/check.mjs [--write]   (--write records the new versions in apiref.json)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { resolveFamilies } from './lib/registry.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))

export async function main(argv, deps = {}) {
    const repoRoot = deps.repoRoot ?? path.resolve(here, '..', '..')
    const log = deps.log ?? console.log
    let args
    try { args = parseArgs({ args: argv, options: { write: { type: 'boolean' } } }).values }
    catch (e) { log(e.message); return 2 }

    const configPath = path.join(repoRoot, 'tools', 'apiref', 'apiref.json')
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'))
    let plan
    try { plan = await resolveFamilies(config, {}, deps.fetch ?? fetch) }
    catch (e) { log(e.message); return 1 }

    for (const [name, f] of Object.entries(plan)) {
        const recorded = config.families[name].version
        if (f.notReady) log(`${name} ${recorded}: not ready — ${f.notReady}`)
        else if (f.update) log(`${name} ${recorded}: ${f.version} available`)
        else log(`${name} ${recorded}: up to date`)
    }

    const updates = Object.keys(plan).filter(n => plan[n].update)
    if (args.write && updates.length) {
        for (const n of updates) config.families[n].version = plan[n].version
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + '\n')
        log(`apiref.json: ${updates.map(n => `${n} → ${plan[n].version}`).join(', ')}`)
    }
    return 0
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).then(code => process.exit(code), e => { console.error(e.message); process.exit(1) })
}
