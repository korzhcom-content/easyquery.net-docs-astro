import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { parseTypeFile, typeSlug, typeTitle } from './naming.mjs'
import { normalizeLinks } from './links.mjs'
import { withEol } from './eol.mjs'

const DECL = /```csharp\n(.*)\n/

// Converts AistDoc's raw output for the given packages into the site's layout.
// Pages are built with LF and written with `eol` (see lib/eol.mjs).
export function transformRaw({ rawDir, outDir, existingRoot, base, packages, allPackageSlugs, eol = '\n' }) {
    const write = (file, text) => fs.writeFileSync(file, withEol(text, eol))
    let pages = 0
    for (const { id, slug: pkg } of packages) {
        const rawPkg = path.join(rawDir, pkg)
        if (!fs.existsSync(rawPkg)) throw new Error(`No AistDoc output for package ${id} (expected ${rawPkg})`)

        const outPkg = path.join(outDir, pkg)
        fs.mkdirSync(outPkg, { recursive: true })
        const existingSection = path.join(existingRoot, pkg, '__section.md')
        write(path.join(outPkg, '__section.md'),
            fs.existsSync(existingSection) ? fs.readFileSync(existingSection, 'utf8').replace(/\r\n/g, '\n') : `# ${id}\n`)

        for (const ns of fs.readdirSync(rawPkg, { withFileTypes: true }).filter(e => e.isDirectory())) {
            const outNs = path.join(outPkg, ns.name)
            fs.mkdirSync(outNs, { recursive: true })
            const seen = new Map()
            let namespace = null

            for (const file of fs.readdirSync(path.join(rawPkg, ns.name)).filter(f => f.endsWith('.md') && f !== '$index.md')) {
                const raw = fs.readFileSync(path.join(rawPkg, ns.name, file), 'utf8').replace(/\r\n/g, '\n')
                const decl = raw.match(DECL)
                if (!decl) throw new Error(`No declaration line in ${pkg}/${ns.name}/${file}`)
                const t = parseTypeFile(file.replace(/\.md$/, ''), decl[1])

                if (namespace === null) namespace = t.namespace
                else if (namespace !== t.namespace)
                    throw new Error(`Folder ${pkg}/${ns.name} mixes namespaces ${namespace} and ${t.namespace}`)

                const slug = typeSlug(t.name, t.kind)
                if (seen.has(slug)) throw new Error(`${file} and ${seen.get(slug)} produce the same slug ${slug}`)
                seen.set(slug, file)

                const body = '\n' + normalizeLinks(raw.trim(), { base, packageSlugs: allPackageSlugs }) + '\n'
                const page = matter.stringify(body, { title: typeTitle(t.name, t.kind), slug: `api-reference/${pkg}/${ns.name}/${slug}` })
                write(path.join(outNs, `${slug}.md`), page)
                pages++
            }
            // Two types sharing one AistDoc file name (a case-only difference on
            // NTFS, Foo<T> next to FooT) leave a single file: AistDoc overwrote
            // one with the other before we could see it. Its $index.md still
            // lists every type, so the counts tell.
            const index = path.join(rawPkg, ns.name, '$index.md')
            if (fs.existsSync(index)) {
                const listed = fs.readFileSync(index, 'utf8').split(/\r?\n/).filter(l => /^## .+ (class|interface|enum|struct)$/.test(l)).length
                if (listed !== seen.size)
                    throw new Error(`${pkg}/${ns.name}: AistDoc's index lists ${listed} types but wrote ${seen.size} page${seen.size === 1 ? '' : 's'}`)
            }

            // A folder with no type pages (only AistDoc's $index.md) is dropped;
            // the guard then reports the package if nothing at all is left.
            if (namespace === null) { fs.rmSync(outNs, { recursive: true }); continue }
            write(path.join(outNs, '__section.md'), `# ${namespace} namespace\n`)
        }
    }
    return { pages }
}
