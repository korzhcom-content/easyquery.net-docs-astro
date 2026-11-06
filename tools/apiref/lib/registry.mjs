import fs from 'node:fs'
import path from 'node:path'

const FLAT = 'https://api.nuget.org/v3-flatcontainer'

const parts = v => v.split('-')[0].split('.').map(Number)

export function compareVersions(a, b) {
    const pa = parts(a), pb = parts(b)
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
        const d = (pa[i] ?? 0) - (pb[i] ?? 0)
        if (d) return d
    }
    return 0
}

export const latestStable = versions => versions.filter(v => !v.includes('-')).sort(compareVersions).at(-1) ?? null

export async function nugetVersions(id, fetchImpl = fetch) {
    const res = await fetchImpl(`${FLAT}/${id.toLowerCase()}/index.json`)
    if (res.status === 404) return []
    if (!res.ok) throw new Error(`nuget.org returned ${res.status} for ${id}`)
    return (await res.json()).versions
}

const major = v => parts(v)[0]

// Decides, per family, which version to generate and whether it is an update.
export async function resolveFamilies(config, { family, version } = {}, fetchImpl = fetch) {
    if (family && !(family in config.families)) throw new Error(`Unknown family ${family}`)
    const plan = {}

    for (const [name, fam] of Object.entries(config.families)) {
        const selected = !family || family === name
        const anchorVersions = await nugetVersions(fam.anchor, fetchImpl)
        const recorded = fam.version

        if (!selected) {
            plan[name] = { version: recorded ?? latestStable(anchorVersions), update: false }
            continue
        }

        const target = version ?? latestStable(anchorVersions)
        if (!target) throw new Error(`${fam.anchor} has no stable version on nuget.org`)

        // Only a newer release is an update. A registry answer older than what
        // the pages already document (a stale cache) must not roll them back;
        // an explicit --version is the way to regenerate an older release.
        if (!version && recorded && compareVersions(target, recorded) <= 0) {
            plan[name] = { version: recorded, update: false }
            continue
        }

        if (recorded && major(target) !== major(recorded))
            throw new Error(`${name}: major version changes from ${recorded} to ${target}. Freeze the current folder and create a new one by hand (see the spec, "Older versions").`)

        let missing = null
        for (const id of fam.packages) {
            const vs = id === fam.anchor ? anchorVersions : await nugetVersions(id, fetchImpl)
            if (!vs.includes(target)) { missing = `${id} has no ${target} yet`; break }
        }
        if (missing) {
            if (version) throw new Error(missing)
            if (!recorded) throw new Error(`${name}: ${missing}, and no recorded version to fall back on`)
            plan[name] = { version: recorded, update: false, notReady: missing }
            continue
        }

        plan[name] = { version: target, update: Boolean(version) || target !== recorded }
    }
    return plan
}

export async function downloadNupkg(id, version, dir, fetchImpl = fetch) {
    const lower = id.toLowerCase()
    const res = await fetchImpl(`${FLAT}/${lower}/${version}/${lower}.${version}.nupkg`)
    if (!res.ok) throw new Error(`Download of ${id} ${version} failed: ${res.status}`)
    const file = path.join(dir, `${lower}.${version}.nupkg`)
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()))
    return file
}
