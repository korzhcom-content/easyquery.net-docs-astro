import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

// git runs in `root` so the rollback addresses the docs repository whatever
// directory the command was started from.
const defaultGit = (args, cwd) => {
    const r = spawnSync('git', args, { cwd, encoding: 'utf8' })
    if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${r.stderr}`)
}

// Replaces <root>/<slug> with <staged>/<slug> for every slug. If anything
// fails half-way, puts the committed state of those folders back.
export function swapFolders(root, staged, slugs, git = defaultGit) {
    const targets = slugs.map(s => path.join(root, s))
    try {
        for (const s of slugs) {
            const from = path.join(staged, s)
            if (!fs.existsSync(from)) throw new Error(`Nothing staged for ${s}`)
            fs.rmSync(path.join(root, s), { recursive: true, force: true })
            fs.cpSync(from, path.join(root, s), { recursive: true })
        }
    } catch (e) {
        // `git checkout -- <path>` fails for a path git does not track (a package
        // new to the site), so restore only tracked targets; clean removes the rest.
        try {
            const tracked = targets.filter(t => spawnSync('git', ['ls-files', '--error-unmatch', t], { cwd: root, stdio: 'ignore' }).status === 0)
            if (tracked.length) git(['checkout', '--', ...tracked], root)
            git(['clean', '-fdq', '--', ...targets], root)
        } catch (rollback) {
            throw new Error(`${e.message}\nRollback also failed, restore ${root} by hand: ${rollback.message}`)
        }
        throw e
    }
}
