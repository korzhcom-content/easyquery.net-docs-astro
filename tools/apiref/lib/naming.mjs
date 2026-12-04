// Naming rules that map AistDoc output onto the site's existing URLs.

const KINDS = ['class', 'interface', 'enum', 'struct']

export const packageSlug = id => id.toLowerCase().replace(/\./g, '-')

// Split on any of `seps`, but not inside <...> (generic arguments).
export function splitTopLevel(s, seps) {
    const parts = []
    let depth = 0, cur = ''
    for (const ch of s) {
        if (ch === '<') depth++
        if (ch === '>') depth--
        if (depth === 0 && seps.includes(ch)) {
            parts.push(cur)
            cur = ''
            continue
        }
        cur += ch
    }
    parts.push(cur)
    return parts
}

// AistDoc writes "<Name> <kind>.md", dropping "<" and ">" from generics
// ("ObjectGraphT class") and the outer type of a "/"-nested type
// ("BuilderResultT class" for LinqQueryBuilder/BuilderResult<T>). The page's
// declaration line keeps the real name, so the name is taken from there and
// the file name only says how many trailing segments belong to it.
export function parseTypeFile(fileBase, declLine) {
    const f = fileBase.match(/^(.+) (\w+)$/)
    if (!f || !KINDS.includes(f[2])) throw new Error(`Unexpected AistDoc file name: ${fileBase}`)
    const [, fileName, kind] = f

    const d = declLine.trim().match(/^public (?:(?:static|abstract|sealed) )*(class|interface|enum|struct) (\S.*)$/)
    if (!d) throw new Error(`Unexpected declaration line in "${fileBase}": ${declLine}`)
    const fullName = d[2]

    const nameSegs = fileName.split('.').length
    const nested = fullName.includes('/')
    const segs = splitTopLevel(fullName, ['.', '/'])
    const name = segs.slice(-nameSegs).join('.')
    const namespace = segs.slice(0, -(nameSegs + (nested ? 1 : 0))).join('.')

    if (name.replace(/[<>, ]/g, '') !== fileName)
        throw new Error(`Declared name "${name}" does not match AistDoc file name "${fileBase}"`)

    return { name, kind, namespace }
}

export const typeSlug = (name, kind) => `${name}-${kind}`.toLowerCase().replace(/[<>.,/ ]/g, '-')

export const typeTitle = (name, kind) => `${name} ${kind}`
