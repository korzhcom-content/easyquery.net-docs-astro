import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { collectPages, symbolCounts, guard, diffPages, formatReport } from '../lib/compare.mjs'

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'apiref-cmp-'))
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text) }
const page = (links, members) => ({ links: new Set(links), members: new Set(members) })

test('collectPages reads slugs, links and member signatures, skipping section and index pages', () => {
    const dir = tmp()
    write(path.join(dir, 'pkg/ns/a-class.md'), [
        '---', 'title: A class', '---', '', 'See [B](/x/b#m) and [String[]](/x/s).', '',
        '### Methods', '', '| Name | Type | Description |', '| --- | --- | --- |',
        '| Run(`int` n) | `void` | Runs. |', '| Stop() | `void` |  |', '',
        '### Properties', '', '| Name | Type | Description |', '| --- | --- | --- |', '| Count | `int` |  |', '',
    ].join('\r\n'))
    write(path.join(dir, 'pkg/ns/__section.md'), '# ns')
    write(path.join(dir, 'pkg/ns/index.md'), '---\ntitle: ns\n---')
    const pages = collectPages(dir)
    assert.deepEqual([...pages.keys()], ['pkg/ns/a-class'])
    assert.deepEqual(pages.get('pkg/ns/a-class'), page(
        ['B -> /x/b#m', 'String[] -> /x/s'],
        ['Run(`int` n)', 'Stop()', 'Count']))
})

test('symbolCounts adds pages and members per package', () => {
    const pages = new Map([
        ['p1/ns/a-class', page([], ['A', 'B', 'C'])],
        ['p1/ns/b-class', page([], [])],
        ['p2/ns/c-class', page([], ['X'])],
    ])
    assert.deepEqual(symbolCounts(pages), new Map([['p1', 5], ['p2', 2]]))
})

test('guard: no output is fatal, a loss over 20 % is a loss', () => {
    const nine = Array.from({ length: 9 }, (_, i) => `m${i}`)
    const old = new Map([['p1/ns/a', page([], nine)], ['p2/ns/b', page([], nine)], ['p3/ns/c', page([], nine)]])
    const neu = new Map([['p1/ns/a', page([], nine)], ['p2/ns/b', page([], nine.slice(0, 5))]])
    assert.deepEqual(guard(old, neu, ['p1', 'p2', 'p3']), {
        fatal: ['p3: no generated output'],
        loss: ['p2: documented symbols fell from 10 to 6 (-40%)'],
    })
})

test('guard accepts a package that is new to the site', () => {
    assert.deepEqual(guard(new Map(), new Map([['p9/ns/a', page([], ['m'])]]), ['p9']), { fatal: [], loss: [] })
})

test('diffPages lists removed and added pages, and member and link changes on shared pages', () => {
    const old = new Map([
        ['p/ns/a', page(['B -> /b', 'C -> /c'], ['Run()', 'Old()'])],
        ['p/ns/same', page(['B -> /b'], ['X'])],
        ['p/ns/gone', page([], [])],
    ])
    const neu = new Map([
        ['p/ns/a', page(['B -> /b', 'C -> /c2'], ['Run()', 'New()'])],
        ['p/ns/same', page(['B -> /b'], ['X'])],
        ['p/ns/new', page([], [])],
    ])
    assert.deepEqual(diffPages(old, neu), {
        removed: ['p/ns/gone'],
        added: ['p/ns/new'],
        changed: [{ page: 'p/ns/a', membersRemoved: ['Old()'], membersAdded: ['New()'], linksRemoved: ['C -> /c'], linksAdded: ['C -> /c2'] }],
    })
})

test('formatReport names removed pages first, as redirect candidates', () => {
    const md = formatReport({ removed: ['p/ns/gone'], added: [], changed: [] }, new Map([['p', 2]]), new Map([['p', 1]]))
    assert.match(md, /## Removed pages \(redirect candidates\)\n\n- p\/ns\/gone/)
    assert.match(md, /\| p \| 2 \| 1 \|/)
})
