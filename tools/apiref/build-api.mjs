#!/usr/bin/env node
// Builds the EasyQuery.NET API reference (HTML, docfx) from the NuGet packages pinned in apiref.json
// and puts it into public/api/, which Astro copies to <base>/api/. Nothing it writes is committed.
// Usage: node tools/apiref/build-api.mjs
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { downloadNupkg } from './lib/registry.mjs'
import headerLinks from '../../links.js'

const here = path.dirname(fileURLToPath(import.meta.url))

// The one target framework documented per package: the widest one each of ours ships, unless apiref.json's
// "frameworks" names another for that package (for types that exist only in the newer builds).
export const TFM_ORDER = ['netstandard2.0', 'net461']

export function pickTfm(id, folders, preferred) {
    if (preferred) {
        if (!folders.includes(preferred)) throw new Error(`${id} has no lib/${preferred}, named in apiref.json's "frameworks" (it has: ${folders.join(', ')})`)
        return preferred
    }
    const tfm = TFM_ORDER.find(t => folders.includes(t))
    if (!tfm) throw new Error(`${id} has none of ${TFM_ORDER.join(', ')} under lib/ (it has: ${folders.join(', ') || 'nothing'})`)
    return tfm
}

// Minimal zip reader (a nupkg is a zip): returns the entries whose name passes `filter`.
export function readZip(buf, filter = () => true) {
    let eocd = -1
    for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--)
        if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
    if (eocd < 0) throw new Error('Not a zip file (no end of central directory)')
    const count = buf.readUInt16LE(eocd + 10)
    let p = buf.readUInt32LE(eocd + 16)
    const out = []
    for (let n = 0; n < count; n++) {
        if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('Corrupt zip central directory')
        const method = buf.readUInt16LE(p + 10)
        const size = buf.readUInt32LE(p + 20)
        const nameLen = buf.readUInt16LE(p + 28), extraLen = buf.readUInt16LE(p + 30), commentLen = buf.readUInt16LE(p + 32)
        const local = buf.readUInt32LE(p + 42)
        const name = decodeURIComponent(buf.toString('utf8', p + 46, p + 46 + nameLen).replace(/%(?![0-9A-Fa-f]{2})/g, '%25'))
        p += 46 + nameLen + extraLen + commentLen
        if (name.endsWith('/') || !filter(name)) continue
        const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28)
        const raw = buf.subarray(start, start + size)
        if (method === 0) out.push({ name, data: Buffer.from(raw) })
        else if (method === 8) out.push({ name, data: zlib.inflateRawSync(raw) })
        else throw new Error(`Unsupported zip compression method ${method} for ${name}`)
    }
    return out
}

// A Razor class library's compiled pages (Korzh.EasyQuery.RazorUi.Views.dll): generated classes, not API.
export const isViewsAssembly = file => /\.Views\.(dll|xml)$/i.test(file)

// Copies one package's documented assemblies (+ XML docs) into binDir; returns the assembly names.
export function extractPackage(id, nupkgBuffer, binDir, preferred) {
    const entries = readZip(nupkgBuffer, n => n.startsWith('lib/'))
    const folders = [...new Set(entries.map(e => e.name.split('/')[1]))]
    const tfm = pickTfm(id, folders, preferred)
    const assemblies = []
    for (const e of entries) {
        const [, f, file, ...rest] = e.name.split('/')
        if (f !== tfm || rest.length || !/\.(dll|xml)$/i.test(file) || isViewsAssembly(file)) continue
        fs.writeFileSync(path.join(binDir, file), e.data)
        if (/\.dll$/i.test(file)) assemblies.push(file.replace(/\.dll$/i, ''))
    }
    if (!assemblies.length) throw new Error(`${id}: lib/${tfm} has no .dll`)
    return { tfm, assemblies }
}

// Pages sit at the root (api/<uid>.html). The root toc.yml is docfx's navbar (back to the docs, API
// index); the namespace tree goes to namespaces/ and every page names it as its sidebar via _tocRel —
// left at the root, docfx would turn ~40 namespaces into navbar dropdowns and show no sidebar.
// The navbar looks like the docs site's: its logo (images/, a light and a dark one, swapped by the theme in
// template/public/main.css) and favicon, and the logo links to the docs hub (apiref.json "hub").
export const LOGOS = { light: 'korzh-docs-black.png', dark: 'korzh-docs-white.png' } // as astro.config.mjs

// docfx's modern template loads public/main.css on every page; a template folder after 'modern' replaces it.
// docfx-main.css gives the pages the docs site's fonts, colours, header and footer.
export const mainCss = () => fs.readFileSync(path.join(here, 'docfx-main.css'), 'utf8').replace(/\r\n/g, '\n')

// Run by the default template's ManagedReference.html.primary.js on every API page: drops the
// "Inherited Members" list, long and rarely useful; the Inheritance chain above it links to the base types.
export const managedReferenceExtension = () => [
    'exports.postTransform = function (model) {',
    '  model.inheritedMembers = null',
    '  return model',
    '}',
    '',
].join('\n')

// The index page is Markdown, and docfx gives a Markdown page the nearest toc.yml, overriding fileMetadata and
// front matter: for index.md that is the root one, the navbar's, so docfx hides its sidebar. This hook (run by
// the default template's conceptual.html.primary.js) gives it the namespace tree, as every API page has.
export const conceptualExtension = () => [
    'exports.postTransform = function (model) {',
    '  if (model._tocRel === model._navRel) {',
    "    model._tocRel = 'namespaces/toc.html'",
    '    model._disableToc = false',
    '  }',
    '  return model',
    '}',
    '',
].join('\n')

export function docfxConfig({ base, versions, hub }) {
    return {
        metadata: [{ src: [{ src: 'bin', files: ['*.dll'] }], dest: 'yml' }],
        build: {
            content: [
                { src: 'yml', files: ['*.yml'], exclude: ['toc.yml'], dest: '.' },
                { src: 'yml', files: ['toc.yml'], dest: 'namespaces' },
                { files: ['index.md', 'toc.yml'] },
            ],
            fileMetadata: { _tocRel: { '*.yml': 'namespaces/toc.html' } },
            resource: [{ files: ['images/*'] }],
            template: ['default', 'modern', 'template'],
            output: '_site',
            xref: ['https://learn.microsoft.com/en-us/dotnet/.xrefmap.json'],
            globalMetadata: {
                _appTitle: 'EasyQuery.NET API',
                _appName: 'EasyQuery.NET',
                _appLogoPath: `images/${LOGOS.light}`,
                _appLogoUrl: hub,
                _appFaviconPath: 'images/favicon.ico',
                _enableSearch: true,
                _disableContribution: true,
                _appFooter: footer(versions),
            },
        },
    }
}

export const footer = versions =>
    `<p>EasyQuery ${versions.EasyQuery}, EasyData ${versions.EasyData}. Generated from the published NuGet packages.</p>` +
    '<p>Copyright by <a href="https://korzh.com">Korzh.com</a>. All rights reserved.</p>'

export function indexPage({ base, families }) {
    const rows = Object.entries(families)
        .map(([name, f]) => `| ${name} | ${f.version} | ${f.packages.map(p => `\`${p}\``).join(', ')} |`)
    return [
        '# EasyQuery.NET API reference',
        '',
        'Generated from the published NuGet packages of these versions:',
        '',
        '| Family | Version | Packages |',
        '|---|---|---|',
        ...rows,
        '',
        'Pick a namespace on the left. Each type page shows the assembly the type is in.',
        '',
        `Back to the [EasyQuery.NET documentation](${base}/).`,
        '',
    ].join('\n')
}

// The navbar: the docs, this reference, then the docs site's own header links (links.js).
export const navbarToc = ({ base, links = headerLinks }) =>
    `- name: EasyQuery.NET docs\n  href: ${base}/\n- name: API reference\n  href: index.md\n` +
    links.map(l => `- name: ${l.label}\n  href: ${l.link}\n`).join('')

// Maps each type uid in docfx's metadata to its assemblies.
export function typesByAssembly(ymlDir) {
    const map = new Map()
    for (const f of fs.readdirSync(ymlDir).filter(f => f.endsWith('.yml') && f !== 'toc.yml')) {
        const text = fs.readFileSync(path.join(ymlDir, f), 'utf8').replace(/\r\n/g, '\n')
        const uid = /^- uid: (.+)$/m.exec(text)?.[1]?.trim()
        const asm = /^  assemblies:\n((?:  - .+\n)+)/m.exec(text)
        if (!uid || !asm) continue
        for (const a of asm[1].trim().split('\n').map(l => l.replace(/^\s*- /, '').trim())) {
            if (!map.has(a)) map.set(a, [])
            map.get(a).push(uid)
        }
    }
    return map
}

// Every package must have contributed at least one generated page per assembly.
export function checkOutput(packages, types, siteDir) {
    const problems = []
    for (const { id, assemblies } of packages)
        for (const a of assemblies) {
            const pages = (types.get(a) ?? []).filter(uid => fs.existsSync(path.join(siteDir, `${uid}.html`)))
            if (!pages.length) problems.push(`${id}: no pages for assembly ${a}`)
        }
    return problems
}

// Netlify serves a generated page at its path in lower case, without .html, and an index.html as its folder
// (Pretty URLs: Korzh.EasyQuery.Query.html is at korzh.easyquery.query); the canonical URL is that address.
export const canonicalUrl = (prefix, rel) =>
    prefix + rel.split(path.sep).join('/').toLowerCase().replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')

const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Gives every generated page a canonical URL on docs.korzh.com. The same pages are also served by this site's
// own Netlify hosts (the production one is what docs.korzh.com proxies to, so it can carry neither a noindex nor
// a redirect); the generators write no canonical themselves. Pages without a <head>, or that already have a
// canonical, are left alone. Returns the canonical URLs it added, sorted.
export function addCanonical(dir, prefix) {
    const urls = []
    const walk = rel => {
        for (const e of fs.readdirSync(path.join(dir, rel), { withFileTypes: true })) {
            const r = path.join(rel, e.name)
            if (e.isDirectory()) { walk(r); continue }
            if (!e.name.endsWith('.html')) continue
            const file = path.join(dir, r), html = fs.readFileSync(file, 'utf8')
            if (!html.includes('</head>') || /<link\s+rel="canonical"/i.test(html)) continue
            fs.writeFileSync(file, html.replace('</head>', `<link rel="canonical" href="${attr(canonicalUrl(prefix, r))}">\n</head>`))
            urls.push(canonicalUrl(prefix, r))
        }
    }
    walk('')
    return urls.sort()
}

// api/sitemap.xml: Astro's sitemap lists only the pages Astro builds, not public/api/. It lists the canonical
// URLs; docs-hub's robots.txt names it.
export const sitemapXml = urls =>
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => `<url><loc>${attr(u)}</loc></url>\n`).join('') + '</urlset>\n'

// apiref.json "site" (as astro.config.mjs) + "base": where docs.korzh.com serves this reference.
export function canonicalPrefix(config) {
    if (!/^https:\/\/[^/]+$/.test(config.site ?? '')) throw new Error('apiref.json: "site" must be the docs origin, e.g. "https://docs.korzh.com"')
    return `${config.site}${config.base}/api/`
}

function sdkMajors() {
    const r = spawnSync('dotnet', ['--list-sdks'], { encoding: 'utf8' })
    if (r.status !== 0) return []
    return r.stdout.split('\n').map(l => parseInt(l, 10)).filter(Number.isFinite)
}

// docfx 2.82.0 needs SDK 10: on the .NET 11 runtime it loads no assembly (CS0518), so global.json pins 10.
// Netlify's image ships SDK 8 only (2026-12-05), so there it installs SDK 10 first (~7 s).
export function ensureDotnet(env = process.env, log = console.log) {
    if (sdkMajors().includes(10)) return env
    if (process.platform === 'win32') throw new Error('docfx needs the .NET SDK 10 (see global.json): install it from https://dot.net')
    const dir = path.join(env.HOME ?? os.homedir(), '.dotnet')
    log(`No .NET SDK 10 found; installing it into ${dir}`)
    const r = spawnSync('bash', ['-c', `curl -sSL https://dot.net/v1/dotnet-install.sh | bash -s -- --channel 10.0 --install-dir "${dir}"`], { stdio: 'inherit' })
    if (r.status !== 0) throw new Error('.NET SDK installation failed')
    return { ...env, PATH: `${dir}${path.delimiter}${env.PATH}`, DOTNET_ROOT: dir }
}

function runDocfxReal(repoRoot, log) {
    return (configPath) => {
        const env = { ...ensureDotnet(process.env, log), DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1' }
        const restore = spawnSync('dotnet', ['tool', 'restore'], { cwd: repoRoot, env, encoding: 'utf8' })
        if (restore.status !== 0) throw new Error(`dotnet tool restore failed:\n${restore.stdout}${restore.stderr}`)
        const r = spawnSync('dotnet', ['tool', 'run', 'docfx', configPath], { cwd: repoRoot, env, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
        return { status: r.status, output: (r.stdout ?? '') + (r.stderr ?? '') }
    }
}

export function docfxFailed({ status, output }) {
    const errors = Number(/(\d+) error\(s\)/.exec(output)?.[1] ?? 0)
    return status !== 0 || errors > 0
}

export async function main(deps = {}) {
    const repoRoot = deps.repoRoot ?? path.resolve(here, '..', '..')
    const log = deps.log ?? console.log
    const fetchImpl = deps.fetch ?? fetch
    const runDocfx = deps.runDocfx ?? runDocfxReal(repoRoot, log)

    const config = JSON.parse(fs.readFileSync(path.join(repoRoot, 'tools', 'apiref', 'apiref.json'), 'utf8'))
    const versions = Object.fromEntries(Object.entries(config.families).map(([n, f]) => [n, f.version]))
    log(`API reference: ${Object.entries(versions).map(([n, v]) => `${n} ${v}`).join(', ')}`)

    const work = deps.workDir ?? fs.mkdtempSync(path.join(os.tmpdir(), 'apiref-'))
    const pkgDir = path.join(work, 'pkgs'), binDir = path.join(work, 'bin')
    fs.mkdirSync(pkgDir, { recursive: true }); fs.mkdirSync(binDir, { recursive: true })

    const packages = []
    for (const fam of Object.values(config.families)) {
        for (const id of Object.keys(fam.frameworks ?? {}))
            if (!fam.packages.includes(id)) throw new Error(`apiref.json: "frameworks" names ${id}, which is not in its family's packages`)
        for (const id of fam.packages) {
            const file = await downloadNupkg(id, fam.version, pkgDir, fetchImpl)
            packages.push({ id, ...extractPackage(id, fs.readFileSync(file), binDir, fam.frameworks?.[id]) })
        }
    }
    const others = packages.filter(p => p.tfm !== TFM_ORDER[0]).map(p => `${p.id} (${p.tfm})`)
    log(`${packages.length} packages, ${TFM_ORDER[0]} except: ${others.join(', ') || 'none'}`)

    const configPath = path.join(work, 'docfx.json')
    fs.writeFileSync(configPath, JSON.stringify(docfxConfig({ base: config.base, versions, hub: config.hub }), null, 2))
    const images = path.join(work, 'images'), css = path.join(work, 'template', 'public')
    fs.mkdirSync(images); fs.mkdirSync(css, { recursive: true })
    for (const logo of Object.values(LOGOS)) fs.copyFileSync(path.join(repoRoot, 'src', 'assets', logo), path.join(images, logo))
    fs.copyFileSync(path.join(repoRoot, 'public', 'favicon.ico'), path.join(images, 'favicon.ico'))
    fs.writeFileSync(path.join(css, 'main.css'), mainCss())
    fs.writeFileSync(path.join(work, 'template', 'conceptual.extension.js'), conceptualExtension())
    fs.writeFileSync(path.join(work, 'template', 'ManagedReference.extension.js'), managedReferenceExtension())
    fs.writeFileSync(path.join(work, 'index.md'), indexPage({ base: config.base, families: config.families }))
    fs.writeFileSync(path.join(work, 'toc.yml'), navbarToc({ base: config.base }))

    const result = runDocfx(configPath)
    const logPath = path.join(repoRoot, 'docfx.log')
    fs.writeFileSync(logPath, result.output)
    if (docfxFailed(result)) {
        log(result.output.split('\n').filter(l => /error/i.test(l)).slice(0, 30).join('\n'))
        throw new Error(`docfx failed (exit ${result.status}); full log: ${logPath}`)
    }
    log(`docfx: ${/(\d+) warning\(s\)/.exec(result.output)?.[1] ?? '?'} warning(s), log: ${logPath}`)

    const siteDir = path.join(work, '_site')
    const problems = checkOutput(packages, typesByAssembly(path.join(work, 'yml')), siteDir)
    if (problems.length) throw new Error(`Generated API reference is incomplete:\n  ${problems.join('\n  ')}`)

    const prefix = canonicalPrefix(config)
    const urls = addCanonical(siteDir, prefix)
    fs.writeFileSync(path.join(siteDir, 'sitemap.xml'), sitemapXml(urls))
    log(`canonical URLs (${prefix}): ${urls.length} pages, listed in api/sitemap.xml`)

    const target = path.join(repoRoot, 'public', 'api')
    fs.rmSync(target, { recursive: true, force: true })
    fs.cpSync(siteDir, target, { recursive: true })
    log(`API reference written to ${path.relative(repoRoot, target)}`)
    if (!deps.workDir) fs.rmSync(work, { recursive: true, force: true })
    return 0
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main().then(code => process.exit(code), e => { console.error(e.message); process.exit(1) })
}
