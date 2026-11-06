import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { swapFolders } from '../lib/swap.mjs'

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'apiref-swap-'))
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text) }

test('swapFolders replaces each package folder wholesale', () => {
    const root = tmp(), staged = tmp()
    write(path.join(root, 'p1/ns/old-class.md'), 'old')
    write(path.join(root, 'untouched/x.md'), 'keep')
    write(path.join(staged, 'p1/ns/new-class.md'), 'new')
    swapFolders(root, staged, ['p1'], () => {})
    assert.deepEqual(fs.readdirSync(path.join(root, 'p1/ns')), ['new-class.md'])
    assert.equal(fs.readFileSync(path.join(root, 'untouched/x.md'), 'utf8'), 'keep')
})

test('the real git rollback works whatever the current directory is', () => {
    // A real repository, while the test process runs from the docs repo: the
    // rollback must address the target repository, not the cwd.
    const root = tmp(), staged = tmp()
    const git = (...args) => spawnSync('git', args, { cwd: root, encoding: 'utf8' })
    git('init', '-q')
    write(path.join(root, 'p1/a.md'), 'a')
    git('add', '.')
    git('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'base')
    write(path.join(staged, 'p1/b.md'), 'b')
    write(path.join(staged, 'pnew/c.md'), 'c')
    assert.notEqual(path.resolve(process.cwd()), path.resolve(root))
    assert.throws(() => swapFolders(root, staged, ['p1', 'pnew', 'p2']), /Nothing staged for p2/)
    assert.deepEqual(fs.readdirSync(path.join(root, 'p1')), ['a.md'])
    assert.equal(fs.existsSync(path.join(root, 'pnew')), false)
})

test('a failure part-way rolls back through git and rethrows', () => {
    const root = tmp(), staged = tmp()
    write(path.join(root, 'p1/a.md'), 'a')
    write(path.join(staged, 'p1/b.md'), 'b')
    // p2 is not staged -> the swap fails after p1 was already replaced
    const calls = []
    assert.throws(() => swapFolders(root, staged, ['p1', 'p2'], args => calls.push(args)), /Nothing staged for p2/)
    // The temp dirs are not in a git repository, so no target is tracked: checkout is skipped, clean still runs
    assert.deepEqual(calls.map(c => c.slice(0, 2)), [['clean', '-fdq']])
    assert.ok(calls[0].includes(path.join(root, 'p1')) && calls[0].includes(path.join(root, 'p2')))
})
