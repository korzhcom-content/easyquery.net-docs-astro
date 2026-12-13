import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
import {
    pickTfm, readZip, extractPackage, docfxConfig, LOGOS, mainCss, conceptualExtension, managedReferenceExtension, navbarToc, indexPage, typesByAssembly, checkOutput, docfxFailed, main,
    canonicalUrl, addCanonical, canonicalPrefix, sitemapXml,
} from '../build-api.mjs'

// Writes a zip (deflated entries) the way a nupkg is laid out.
function makeZip(files) {
    const locals = [], centrals = []
    let offset = 0
    for (const [name, content] of Object.entries(files)) {
        const data = Buffer.from(content), comp = zlib.deflateRawSync(data), nameBuf = Buffer.from(name)
        const local = Buffer.alloc(30)
        local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(8, 8)
        local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(data.length, 22); local.writeUInt16LE(nameBuf.length, 26)
        const central = Buffer.alloc(46)
        central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(8, 10)
        central.writeUInt32LE(comp.length, 20); central.writeUInt32LE(data.length, 24); central.writeUInt16LE(nameBuf.length, 28)
        central.writeUInt32LE(offset, 42)
        locals.push(local, nameBuf, comp); centrals.push(central, nameBuf)
        offset += 30 + nameBuf.length + comp.length
    }
    const cd = Buffer.concat(centrals), eocd = Buffer.alloc(22)
    eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(Object.keys(files).length, 8); eocd.writeUInt16LE(Object.keys(files).length, 10)
    eocd.writeUInt32LE(cd.length, 12); eocd.writeUInt32LE(offset, 16)
    return Buffer.concat([...locals, cd, eocd])
}

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'apiref-test-'))

test('pickTfm prefers netstandard2.0, then net461, and names the folders when neither is there', () => {
    assert.equal(pickTfm('A', ['net461', 'netstandard2.0', 'net8.0']), 'netstandard2.0')
    assert.equal(pickTfm('A', ['net461', 'net8.0-windows']), 'net461')
    assert.throws(() => pickTfm('Korzh.X', ['net8.0-windows']), /Korzh\.X has none of netstandard2\.0, net461 .*net8\.0-windows/)
})

test('pickTfm takes the framework apiref.json names for the package, and fails if the package lacks it', () => {
    assert.equal(pickTfm('A', ['netstandard2.0', 'net8.0'], 'net8.0'), 'net8.0')
    assert.throws(() => pickTfm('Korzh.X', ['netstandard2.0'], 'net8.0'), /Korzh\.X has no lib\/net8\.0.*it has: netstandard2\.0/)
})

test('readZip returns the filtered entries, inflated', () => {
    const zip = makeZip({ 'lib/netstandard2.0/A.dll': 'dll', 'A.nuspec': 'x', 'lib/net461/A.xml': '<doc/>' })
    const entries = readZip(zip, n => n.startsWith('lib/'))
    assert.deepEqual(entries.map(e => [e.name, e.data.toString()]), [['lib/netstandard2.0/A.dll', 'dll'], ['lib/net461/A.xml', '<doc/>']])
})

test('extractPackage copies dll + xml of the chosen framework only', () => {
    const bin = tmp()
    const zip = makeZip({
        'lib/net461/Korzh.EasyQuery.dll': 'old', 'lib/netstandard2.0/Korzh.EasyQuery.dll': 'new',
        'lib/netstandard2.0/Korzh.EasyQuery.xml': '<doc/>', 'lib/netstandard2.0/de/Korzh.EasyQuery.resources.dll': 'res',
    })
    assert.deepEqual(extractPackage('Korzh.EasyQuery', zip, bin), { tfm: 'netstandard2.0', assemblies: ['Korzh.EasyQuery'] })
    assert.deepEqual(fs.readdirSync(bin).sort(), ['Korzh.EasyQuery.dll', 'Korzh.EasyQuery.xml'])
    assert.equal(fs.readFileSync(path.join(bin, 'Korzh.EasyQuery.dll'), 'utf8'), 'new')
})

test('extractPackage leaves out a Razor class library\'s compiled views', () => {
    const bin = tmp()
    const zip = makeZip({ 'lib/netstandard2.0/R.dll': 'r', 'lib/netstandard2.0/R.Views.dll': 'v', 'lib/netstandard2.0/R.Views.xml': '<doc/>' })
    assert.deepEqual(extractPackage('R', zip, bin), { tfm: 'netstandard2.0', assemblies: ['R'] })
    assert.deepEqual(fs.readdirSync(bin), ['R.dll'])
})

test('extractPackage takes the preferred framework when one is given', () => {
    const bin = tmp()
    const zip = makeZip({ 'lib/netstandard2.0/A.dll': 'ns', 'lib/net8.0/A.dll': 'net8', 'lib/net8.0/A.xml': '<doc/>' })
    assert.deepEqual(extractPackage('A', zip, bin, 'net8.0'), { tfm: 'net8.0', assemblies: ['A'] })
    assert.equal(fs.readFileSync(path.join(bin, 'A.dll'), 'utf8'), 'net8')
})

test('docfx.json: one metadata pass over bin/, pages at the root, namespace tree as sidebar, modern template, Microsoft xref, search', () => {
    const c = docfxConfig({ base: '/easyquery-net', versions: { EasyQuery: '7.5.1', EasyData: '1.7.0' }, hub: 'https://docs.korzh.com/' })
    assert.deepEqual(c.metadata[0].src, [{ src: 'bin', files: ['*.dll'] }])
    assert.deepEqual(c.build.content[0], { src: 'yml', files: ['*.yml'], exclude: ['toc.yml'], dest: '.' })
    assert.deepEqual(c.build.content[1], { src: 'yml', files: ['toc.yml'], dest: 'namespaces' })
    assert.equal(c.build.fileMetadata._tocRel['*.yml'], 'namespaces/toc.html')
    assert.match(navbarToc({ base: '/easyquery-net' }), /href: \/easyquery-net\/\n/)
    assert.deepEqual(c.build.template, ['default', 'modern', 'template'])
    assert.deepEqual(c.build.resource, [{ files: ['images/*'] }])
    assert.equal(c.build.globalMetadata._appLogoPath, 'images/korzh-docs-black.png')
    assert.equal(c.build.globalMetadata._appFaviconPath, 'images/favicon.ico')
    assert.match(mainCss(), /\[data-bs-theme="dark"\] #logo \{ content: url\("\.\.\/images\/korzh-docs-white\.png"\); \}/)
    assert.deepEqual(c.build.xref, ['https://learn.microsoft.com/en-us/dotnet/.xrefmap.json'])
    assert.equal(c.build.globalMetadata._enableSearch, true)
    assert.equal(c.build.globalMetadata._appLogoUrl, 'https://docs.korzh.com/')
    assert.match(c.build.globalMetadata._appFooter, /EasyQuery 7\.5\.1, EasyData 1\.7\.0/)
    assert.match(c.build.globalMetadata._appFooter, /Copyright by <a href="https:\/\/korzh\.com">Korzh\.com<\/a>/)
})

test('navbar ends with the docs site header links; API pages lose Inherited Members', () => {
    const toc = navbarToc({ base: '/b', links: [{ label: 'Home', link: 'https://korzh.com/x' }] })
    assert.equal(toc, '- name: EasyQuery.NET docs\n  href: /b/\n- name: API reference\n  href: index.md\n- name: Home\n  href: https://korzh.com/x\n')
    assert.match(navbarToc({ base: '/b' }), /- name: Home\n  href: https:\/\/korzh\.com\/easyquery\n/)
    const ext = {}
    new Function('exports', managedReferenceExtension())(ext)
    assert.deepEqual(ext.postTransform({ uid: 'A', inheritedMembers: [{ uid: 'B' }] }), { uid: 'A', inheritedMembers: null })
    assert.doesNotMatch(mainCss(), /\r/)
})

test('index page lists the documented versions and links back to the docs', () => {
    const md = indexPage({ base: '/b', families: { EasyQuery: { version: '7.5.1', packages: ['Korzh.EasyQuery'] } } })
    assert.match(md, /\| EasyQuery \| 7\.5\.1 \| `Korzh\.EasyQuery` \|/)
    assert.match(md, /\]\(\/b\/\)/)
    const ext = {}
    new Function('exports', conceptualExtension())(ext)
    assert.deepEqual(ext.postTransform({ _tocRel: 'toc.html', _navRel: 'toc.html', _disableToc: true }),
        { _tocRel: 'namespaces/toc.html', _navRel: 'toc.html', _disableToc: false })
    assert.deepEqual(ext.postTransform({ _tocRel: 'a/toc.html', _navRel: 'toc.html' }), { _tocRel: 'a/toc.html', _navRel: 'toc.html' })
})

const yml = (uid, asm) => `### YamlMime:ManagedReference\r\nitems:\r\n- uid: ${uid}\r\n  id: X\r\n  assemblies:\r\n  - ${asm}\r\n  namespace: N\r\n`

test('output check: each assembly needs at least one generated page (CRLF yml too)', () => {
    const dir = tmp(), ymlDir = path.join(dir, 'yml'), site = path.join(dir, '_site')
    fs.mkdirSync(ymlDir); fs.mkdirSync(site)
    fs.writeFileSync(path.join(ymlDir, 'A.T.yml'), yml('A.T', 'A'))
    fs.writeFileSync(path.join(ymlDir, 'B.T.yml'), yml('B.T', 'B'))
    fs.writeFileSync(path.join(ymlDir, 'toc.yml'), '- uid: A\n')
    fs.writeFileSync(path.join(site, 'A.T.html'), '')
    const types = typesByAssembly(ymlDir)
    assert.deepEqual([...types.keys()].sort(), ['A', 'B'])
    assert.deepEqual(checkOutput([{ id: 'PkgA', assemblies: ['A'] }, { id: 'PkgB', assemblies: ['B'] }, { id: 'PkgC', assemblies: ['C'] }], types, site),
        ['PkgB: no pages for assembly B', 'PkgC: no pages for assembly C'])
})

test('docfx counts as failed on a non-zero exit or any reported error', () => {
    assert.equal(docfxFailed({ status: 0, output: 'Build succeeded with warning.\n    3 warning(s)\n    0 error(s)' }), false)
    assert.equal(docfxFailed({ status: 0, output: '    2 error(s)' }), true)
    assert.equal(docfxFailed({ status: 1, output: '' }), true)
})

test('canonical URL: lower case, no .html, an index page is its folder', () => {
    const p = 'https://docs.korzh.com/b/api/'
    assert.equal(canonicalUrl(p, 'Korzh.EasyQuery.Query.html'), 'https://docs.korzh.com/b/api/korzh.easyquery.query')
    assert.equal(canonicalUrl(p, path.join('interfaces', '_easyquery_ui.EqViewSlots.html')), 'https://docs.korzh.com/b/api/interfaces/_easyquery_ui.eqviewslots')
    assert.equal(canonicalUrl(p, 'index.html'), 'https://docs.korzh.com/b/api/')
    assert.equal(canonicalUrl(p, path.join('namespaces', 'index.html')), 'https://docs.korzh.com/b/api/namespaces/')
})

test('addCanonical adds one link per page with a <head>, nested ones included, and leaves the rest', () => {
    const dir = tmp()
    fs.mkdirSync(path.join(dir, 'sub'))
    fs.writeFileSync(path.join(dir, 'A.B.html'), '<html><head><title>x</title></head><body></body></html>')
    fs.writeFileSync(path.join(dir, 'sub', 'index.html'), '<head></head>')
    fs.writeFileSync(path.join(dir, 'has.html'), '<head><link rel="canonical" href="https://x/"></head>')
    fs.writeFileSync(path.join(dir, 'fragment.html'), '<ul></ul>')
    fs.writeFileSync(path.join(dir, 'style.css'), '</head>')
    assert.deepEqual(addCanonical(dir, 'https://d/b/api/'), ['https://d/b/api/a.b', 'https://d/b/api/sub/'])
    assert.equal(fs.readFileSync(path.join(dir, 'A.B.html'), 'utf8'),
        '<html><head><title>x</title><link rel="canonical" href="https://d/b/api/a.b">\n</head><body></body></html>')
    assert.match(fs.readFileSync(path.join(dir, 'sub', 'index.html'), 'utf8'), /href="https:\/\/d\/b\/api\/sub\/"/)
    assert.equal(fs.readFileSync(path.join(dir, 'has.html'), 'utf8'), '<head><link rel="canonical" href="https://x/"></head>')
    assert.equal(fs.readFileSync(path.join(dir, 'fragment.html'), 'utf8'), '<ul></ul>')
    assert.equal(fs.readFileSync(path.join(dir, 'style.css'), 'utf8'), '</head>')
    assert.deepEqual(addCanonical(dir, 'https://d/b/api/'), [])
})

test('sitemap lists the URLs, escaped', () => {
    assert.equal(sitemapXml(['https://d/a', 'https://d/b?x&y']),
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        '<url><loc>https://d/a</loc></url>\n<url><loc>https://d/b?x&amp;y</loc></url>\n</urlset>\n')
})

test('canonical prefix needs apiref.json "site" as a bare https origin', () => {
    assert.equal(canonicalPrefix({ site: 'https://docs.korzh.com', base: '/b' }), 'https://docs.korzh.com/b/api/')
    for (const site of [undefined, 'https://docs.korzh.com/', 'http://docs.korzh.com'])
        assert.throws(() => canonicalPrefix({ site, base: '/b' }), /"site" must be the docs origin/)
})

function fixtureRepo() {
    const repo = tmp()
    fs.mkdirSync(path.join(repo, 'tools', 'apiref'), { recursive: true })
    fs.writeFileSync(path.join(repo, 'tools', 'apiref', 'apiref.json'), JSON.stringify({
        site: 'https://docs.korzh.com',
        base: '/easyquery-net',
        families: {
            EasyQuery: { anchor: 'Korzh.EasyQuery', version: '7.5.1', packages: ['Korzh.EasyQuery', 'Korzh.EasyQuery.Wpf'] },
            EasyData: { anchor: 'EasyData.Core', version: '1.7.0', packages: ['EasyData.Core'] },
        },
    }))
    fs.mkdirSync(path.join(repo, 'public', 'api'), { recursive: true })
    fs.writeFileSync(path.join(repo, 'public', 'api', 'stale.html'), 'old')
    fs.writeFileSync(path.join(repo, 'public', 'favicon.ico'), 'ico')
    fs.mkdirSync(path.join(repo, 'src', 'assets'), { recursive: true })
    for (const logo of Object.values(LOGOS)) fs.writeFileSync(path.join(repo, 'src', 'assets', logo), 'png')
    return repo
}

const nupkgs = {
    'korzh.easyquery/7.5.1': makeZip({ 'lib/netstandard2.0/Korzh.EasyQuery.dll': 'a' }),
    'korzh.easyquery.wpf/7.5.1': makeZip({ 'lib/net461/Korzh.EasyQuery.WPF.dll': 'b' }),
    'easydata.core/1.7.0': makeZip({ 'lib/netstandard2.0/EasyData.Core.dll': 'c' }),
}
const fakeFetch = async url => {
    const key = url.split('/').slice(-3, -1).join('/')
    if (!nupkgs[key]) return { ok: false, status: 404 }
    return { ok: true, status: 200, arrayBuffer: async () => nupkgs[key] }
}

// Fakes a docfx run: metadata yml + one page per type for the assemblies it is given.
const fakeDocfx = (assemblies, output = '    0 warning(s)\n    0 error(s)') => configPath => {
    const work = path.dirname(configPath)
    assert.deepEqual(fs.readdirSync(path.join(work, 'images')).sort(), ['favicon.ico', ...Object.values(LOGOS).sort()])
    assert.equal(fs.readFileSync(path.join(work, 'template', 'public', 'main.css'), 'utf8'), mainCss())
    assert.equal(fs.readFileSync(path.join(work, 'template', 'conceptual.extension.js'), 'utf8'), conceptualExtension())
    assert.equal(fs.readFileSync(path.join(work, 'template', 'ManagedReference.extension.js'), 'utf8'), managedReferenceExtension())
    assert.deepEqual(fs.readdirSync(path.join(work, 'bin')).sort(), ['EasyData.Core.dll', 'Korzh.EasyQuery.WPF.dll', 'Korzh.EasyQuery.dll'])
    fs.mkdirSync(path.join(work, 'yml')); fs.mkdirSync(path.join(work, '_site'))
    for (const a of assemblies) {
        fs.writeFileSync(path.join(work, 'yml', `${a}.T.yml`), yml(`${a}.T`, a))
        fs.writeFileSync(path.join(work, '_site', `${a}.T.html`), '')
    }
    fs.writeFileSync(path.join(work, '_site', 'index.html'), '<head></head>')
    return { status: 0, output }
}

test('main builds public/api from the pinned versions and replaces what was there', async () => {
    const repo = fixtureRepo(), lines = []
    const code = await main({ repoRoot: repo, fetch: fakeFetch, log: l => lines.push(l),
        runDocfx: fakeDocfx(['Korzh.EasyQuery', 'Korzh.EasyQuery.WPF', 'EasyData.Core']) })
    assert.equal(code, 0)
    assert.deepEqual(fs.readdirSync(path.join(repo, 'public', 'api')).sort(),
        ['EasyData.Core.T.html', 'Korzh.EasyQuery.T.html', 'Korzh.EasyQuery.WPF.T.html', 'index.html', 'sitemap.xml'])
    assert.ok(lines.some(l => /Korzh\.EasyQuery\.Wpf \(net461\)/.test(l)))
    assert.ok(fs.existsSync(path.join(repo, 'docfx.log')))
    assert.equal(fs.readFileSync(path.join(repo, 'public', 'api', 'index.html'), 'utf8'),
        '<head><link rel="canonical" href="https://docs.korzh.com/easyquery-net/api/">\n</head>')
    assert.match(fs.readFileSync(path.join(repo, 'public', 'api', 'sitemap.xml'), 'utf8'), /<loc>https:\/\/docs\.korzh\.com\/easyquery-net\/api\/<\/loc>/)
})

test('main fails and leaves public/api alone when a package produced no pages', async () => {
    const repo = fixtureRepo()
    await assert.rejects(main({ repoRoot: repo, fetch: fakeFetch, log: () => {}, runDocfx: fakeDocfx(['Korzh.EasyQuery', 'EasyData.Core']) }),
        /Korzh\.EasyQuery\.Wpf: no pages for assembly Korzh\.EasyQuery\.WPF/)
    assert.deepEqual(fs.readdirSync(path.join(repo, 'public', 'api')), ['stale.html'])
})

test('main fails on docfx errors and on a missing package', async () => {
    await assert.rejects(main({ repoRoot: fixtureRepo(), fetch: fakeFetch, log: () => {},
        runDocfx: fakeDocfx(['Korzh.EasyQuery'], '    1 error(s)') }), /docfx failed/)
    const missing = async url => url.includes('easydata.core') ? { ok: false, status: 404 } : fakeFetch(url)
    await assert.rejects(main({ repoRoot: fixtureRepo(), fetch: missing, log: () => {}, runDocfx: fakeDocfx([]) }),
        /Download of EasyData\.Core 1\.7\.0 failed: 404/)
})
