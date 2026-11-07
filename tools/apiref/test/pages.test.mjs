import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { transformRaw } from '../lib/pages.mjs'

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'apiref-test-'))
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text) }

const RAW_PAGE = [
    'Query exception class.',
    '```csharp',
    'public class Korzh.EasyQuery.Query.Error',
    '    : Exception',
    '',
    '```',
    'See [Query](korzh-easyquery/korzh-easyquery-namespace/query-class).',
    '',
].join('\r\n')

function setup() {
    const rawDir = tmp(), outDir = tmp(), existingRoot = tmp()
    write(path.join(rawDir, 'korzh-easyquery/korzh-easyquery-namespace/Query.Error class.md'), RAW_PAGE)
    write(path.join(rawDir, 'korzh-easyquery/korzh-easyquery-namespace/$index.md'), '## Query.Error class\r\n')
    // CRLF, as the working tree has it under core.autocrlf
    write(path.join(existingRoot, 'korzh-easyquery/__section.md'), '# Korzh.EasyQuery\r\n\r\nBasic classes of EasyQuery library.')
    return { rawDir, outDir, existingRoot }
}

const opts = d => ({
    ...d,
    base: '/easyquery/docs',
    packages: [{ id: 'Korzh.EasyQuery', slug: 'korzh-easyquery' }],
    allPackageSlugs: new Set(['korzh-easyquery']),
})

test('a type page gets frontmatter, the live slug, LF endings and base links', () => {
    const d = setup()
    const r = transformRaw(opts(d))
    assert.equal(r.pages, 1)
    const page = fs.readFileSync(path.join(d.outDir, 'korzh-easyquery/korzh-easyquery-namespace/query-error-class.md'), 'utf8')
    assert.ok(page.startsWith('---\ntitle: Query.Error class\nslug: api-reference/korzh-easyquery/korzh-easyquery-namespace/query-error-class\n---\n\nQuery exception class.\n'))
    assert.ok(page.includes('[Query](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/query-class)'))
    assert.ok(!page.includes('\r'))
    assert.ok(!page.includes('sidebar'))
})

test('with eol CRLF every written file uses CRLF only (what core.autocrlf=true expects)', () => {
    const d = setup()
    transformRaw({ ...opts(d), eol: '\r\n' })
    for (const f of ['korzh-easyquery/__section.md', 'korzh-easyquery/korzh-easyquery-namespace/__section.md',
        'korzh-easyquery/korzh-easyquery-namespace/query-error-class.md']) {
        const text = fs.readFileSync(path.join(d.outDir, f), 'utf8')
        assert.ok(text.includes('\r\n'), `${f} has CRLF`)
        assert.ok(!/[^\r]\n/.test(text), `${f} has no bare LF`)
    }
})

test('AistDoc landing pages are dropped and the namespace gets a __section.md', () => {
    const d = setup()
    transformRaw(opts(d))
    const ns = path.join(d.outDir, 'korzh-easyquery/korzh-easyquery-namespace')
    assert.deepEqual(fs.readdirSync(ns).sort(), ['__section.md', 'query-error-class.md'])
    assert.equal(fs.readFileSync(path.join(ns, '__section.md'), 'utf8'), '# Korzh.EasyQuery namespace\n')
})

test('the package __section.md is kept from the site (as LF), or created from the id', () => {
    const d = setup()
    transformRaw(opts(d))
    assert.equal(fs.readFileSync(path.join(d.outDir, 'korzh-easyquery/__section.md'), 'utf8'),
        '# Korzh.EasyQuery\n\nBasic classes of EasyQuery library.')

    const e = setup()
    fs.rmSync(path.join(e.existingRoot, 'korzh-easyquery/__section.md'))
    transformRaw(opts(e))
    assert.equal(fs.readFileSync(path.join(e.outDir, 'korzh-easyquery/__section.md'), 'utf8'), '# Korzh.EasyQuery\n')
})

test('a configured package with no AistDoc output fails', () => {
    const d = setup()
    assert.throws(() => transformRaw({ ...opts(d), packages: [...opts(d).packages, { id: 'Korzh.EasyQuery.Wpf', slug: 'korzh-easyquery-wpf' }] }),
        /No AistDoc output for package Korzh.EasyQuery.Wpf/)
})

test('a type AistDoc lost by overwriting a file fails the run (index lists more types than files)', () => {
    // Two types sharing one AistDoc file name (case-only difference on NTFS,
    // Foo<T> next to FooT) leave one file; AistDoc's $index.md still lists both.
    const d = setup()
    write(path.join(d.rawDir, 'korzh-easyquery/korzh-easyquery-namespace/$index.md'),
        '## Query.Error class\r\nQuery exception class.\r\n## Query.ERROR class\r\nOther.\r\n')
    assert.throws(() => transformRaw(opts(d)), /korzh-easyquery\/korzh-easyquery-namespace: AistDoc's index lists 2 types but wrote 1 page/)
})

test('similar names stay distinct', () => {
    const d = setup()
    write(path.join(d.rawDir, 'korzh-easyquery/korzh-easyquery-namespace/QueryError class.md'),
        RAW_PAGE.replace('Korzh.EasyQuery.Query.Error', 'Korzh.EasyQuery.QueryError'))
    write(path.join(d.rawDir, 'korzh-easyquery/korzh-easyquery-namespace/$index.md'), '## Query.Error class\r\n## QueryError class\r\n')
    // "QueryError" -> queryerror-class, "Query.Error" -> query-error-class
    assert.equal(transformRaw(opts(d)).pages, 2)
})

test('two types with the same slug in one folder fail', t => {
    // C# is case-sensitive, slugs are not: Query.Error and Query.ERROR collide.
    // Both files cannot exist side by side on a case-insensitive file system
    // (Windows, macOS), so the second one is served through a mocked fs.
    const d = setup()
    const ns = path.join(d.rawDir, 'korzh-easyquery/korzh-easyquery-namespace')
    const extra = 'Query.ERROR class.md'
    const readdir = fs.readdirSync, readFile = fs.readFileSync
    t.mock.method(fs, 'readdirSync', (dir, ...rest) => {
        const list = readdir(dir, ...rest)
        return path.resolve(dir) === path.resolve(ns) && !rest.length ? [...list, extra] : list
    })
    t.mock.method(fs, 'readFileSync', (file, ...rest) => path.resolve(file) === path.join(ns, extra)
        ? RAW_PAGE.replace('Korzh.EasyQuery.Query.Error', 'Korzh.EasyQuery.Query.ERROR')
        : readFile(file, ...rest))
    assert.throws(() => transformRaw(opts(d)), /produce the same slug query-error-class/)
})
