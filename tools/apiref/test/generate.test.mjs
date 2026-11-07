import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { main } from '../generate.mjs'

const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text) }

function repo(recorded) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'apiref-repo-'))
    write(path.join(root, 'tools/apiref/apiref.json'), JSON.stringify({
        base: '/easyquery/docs', root: 'src/content/docs/api-reference',
        families: { EasyQuery: { anchor: 'Korzh.EasyQuery', version: recorded, packages: ['Korzh.EasyQuery'] } },
    }))
    write(path.join(root, 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/old-class.md'),
        '---\ntitle: Old class\n---\n\n| Name | Type |\n| --- | --- |\n| A() | x |\n')
    return root
}

const fetchWith = versions => async url => url.endsWith('index.json')
    ? { ok: true, status: 200, json: async () => ({ versions }) }
    : { ok: true, status: 200, arrayBuffer: async () => new ArrayBuffer(4) }

const fakeAistdoc = (pkgsDir, rawDir) => write(
    path.join(rawDir, 'korzh-easyquery/korzh-easyquery-namespace/Query class.md'),
    'Query.\n```csharp\npublic class Korzh.EasyQuery.Query\n```\n| Name | Type |\n| --- | --- |\n| A() | x |\n| B() | x |\n')

const quiet = { log: () => {}, git: () => {} }

test('nothing released: exit 0, "up to date", nothing touched', async () => {
    const root = repo('7.5.0')
    const lines = []
    const code = await main([], { ...quiet, repoRoot: root, fetch: fetchWith(['7.5.0']), runAistdoc: () => { throw new Error('must not run') }, log: l => lines.push(l) })
    assert.equal(code, 0)
    assert.ok(lines.some(l => /up to date/.test(l)))
    assert.ok(fs.existsSync(path.join(root, 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/old-class.md')))
})

test('a new release regenerates the package folder and records the version', async () => {
    const root = repo('7.4.2')
    const code = await main([], { ...quiet, repoRoot: root, fetch: fetchWith(['7.4.2', '7.5.0']), runAistdoc: fakeAistdoc })
    assert.equal(code, 0)
    const ns = path.join(root, 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace')
    assert.deepEqual(fs.readdirSync(ns).sort(), ['__section.md', 'query-class.md'])
    assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'tools/apiref/apiref.json'), 'utf8')).families.EasyQuery.version, '7.5.0')
})

test('pages and apiref.json are written with the working tree line endings', async () => {
    const root = repo('7.4.2')
    assert.equal(await main([], { ...quiet, repoRoot: root, fetch: fetchWith(['7.5.0']), runAistdoc: fakeAistdoc, eol: '\r\n' }), 0)
    for (const f of ['tools/apiref/apiref.json', 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class.md']) {
        const text = fs.readFileSync(path.join(root, f), 'utf8')
        assert.ok(text.includes('\r\n') && !/[^\r]\n/.test(text), `${f} uses CRLF only`)
    }
})

test('a loss beyond the threshold stops before the swap unless --force', async () => {
    const root = repo('7.4.2')
    const tiny = (p, raw) => write(path.join(raw, 'korzh-easyquery/korzh-easyquery-namespace/Query class.md'),
        'Q.\n```csharp\npublic class Korzh.EasyQuery.Query\n```\n')
    // old: 1 page + 1 member = 2 symbols; new: 1 page + 0 members = 1 symbol -> -50%
    assert.equal(await main([], { ...quiet, repoRoot: root, fetch: fetchWith(['7.5.0']), runAistdoc: tiny }), 1)
    assert.ok(fs.existsSync(path.join(root, 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/old-class.md')))
    assert.equal(await main(['--force'], { ...quiet, repoRoot: root, fetch: fetchWith(['7.5.0']), runAistdoc: tiny }), 0)
})

test('--version without --family is rejected', async () => {
    const root = repo('7.4.2')
    assert.equal(await main(['--version', '7.5.0'], { ...quiet, repoRoot: root, fetch: fetchWith([]), runAistdoc: () => {} }), 2)
})

test('a context family without AistDoc output stops the run, even with --force', async () => {
    const root = repo('7.4.2')
    const cfgPath = path.join(root, 'tools/apiref/apiref.json')
    const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'))
    cfg.families.EasyData = { anchor: 'EasyData.Core', version: '1.6.0', packages: ['EasyData.Core'] }
    fs.writeFileSync(cfgPath, JSON.stringify(cfg))
    // fakeAistdoc writes only korzh-easyquery; easydata-core (context) is missing
    const lines = []
    const code = await main(['--family', 'EasyQuery', '--force'], { ...quiet, repoRoot: root, fetch: fetchWith(['1.6.0', '7.5.0']), runAistdoc: fakeAistdoc, log: l => lines.push(l) })
    assert.equal(code, 1)
    assert.ok(lines.some(l => /produced nothing for: EasyData.Core/.test(l)))
    assert.ok(fs.existsSync(path.join(root, 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/old-class.md')))
})

test('a context family whose folder holds no type pages stops the run, even with --force', async () => {
    const root = repo('7.4.2')
    const cfgPath = path.join(root, 'tools/apiref/apiref.json')
    const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'))
    cfg.families.EasyData = { anchor: 'EasyData.Core', version: '1.6.0', packages: ['EasyData.Core'] }
    fs.writeFileSync(cfgPath, JSON.stringify(cfg))
    const emptyContext = (p, raw) => {
        fakeAistdoc(p, raw)
        write(path.join(raw, 'easydata-core/easydata-namespace/$index.md'), '')
    }
    const lines = []
    const code = await main(['--family', 'EasyQuery', '--force'], { ...quiet, repoRoot: root, fetch: fetchWith(['1.6.0', '7.5.0']), runAistdoc: emptyContext, log: l => lines.push(l) })
    assert.equal(code, 1)
    assert.ok(lines.some(l => /produced nothing for: EasyData.Core/.test(l)))
    assert.ok(fs.existsSync(path.join(root, 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/old-class.md')))
})

test('a package whose output has no type pages stops the run, even with --force', async () => {
    const root = repo('7.4.2')
    const emptyNs = (p, raw) => write(path.join(raw, 'korzh-easyquery/korzh-easyquery-namespace/$index.md'), '')
    assert.equal(await main(['--force'], { ...quiet, repoRoot: root, fetch: fetchWith(['7.5.0']), runAistdoc: emptyNs }), 1)
    assert.ok(fs.existsSync(path.join(root, 'src/content/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/old-class.md')))
    assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'tools/apiref/apiref.json'), 'utf8')).families.EasyQuery.version, '7.4.2')
})
