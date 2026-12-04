import fs from 'node:fs'
import path from 'node:path'
import { extractLinks } from './links.mjs'

// Member signatures: the first cell of every table row except each table's
// header and separator rows. A cell may contain "|" only inside backticks,
// which AistDoc does not produce, so splitting on "|" is enough.
function members(text) {
    const found = new Set()
    let row = -1
    for (const line of text.split('\n')) {
        if (!line.startsWith('|')) { row = -1; continue }
        row++
        if (row >= 2) found.add(line.split('|')[1].trim())
    }
    return found
}

export function collectPages(dir, prefix = '') {
    const pages = new Map()
    if (!fs.existsSync(dir)) return pages
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const rel = prefix ? `${prefix}/${e.name}` : e.name
        if (e.isDirectory()) {
            for (const [k, v] of collectPages(path.join(dir, e.name), rel)) pages.set(k, v)
        } else if (e.name.endsWith('.md') && e.name !== '__section.md' && e.name !== 'index.md') {
            const text = fs.readFileSync(path.join(dir, e.name), 'utf8').replace(/\r\n/g, '\n')
            pages.set(rel.replace(/\.md$/, ''), {
                links: new Set(extractLinks(text).map(l => `${l.text} -> ${l.target}`)),
                members: members(text),
            })
        }
    }
    return pages
}

export function symbolCounts(pages) {
    const counts = new Map()
    for (const [slug, p] of pages) {
        const pkg = slug.split('/')[0]
        counts.set(pkg, (counts.get(pkg) ?? 0) + 1 + p.members.size)
    }
    return counts
}

export function guard(oldPages, newPages, packageSlugs, threshold = 0.2) {
    const before = symbolCounts(oldPages), after = symbolCounts(newPages)
    const fatal = [], loss = []
    for (const pkg of [...packageSlugs].sort()) {
        const a = after.get(pkg) ?? 0, b = before.get(pkg) ?? 0
        if (a === 0) fatal.push(`${pkg}: no generated output`)
        else if (b > 0 && (b - a) / b > threshold)
            loss.push(`${pkg}: documented symbols fell from ${b} to ${a} (-${Math.round((b - a) / b * 100)}%)`)
    }
    return { fatal, loss }
}

const minus = (a, b) => [...a].filter(x => !b.has(x)).sort()

export function diffPages(oldPages, newPages) {
    const removed = [...oldPages.keys()].filter(k => !newPages.has(k)).sort()
    const added = [...newPages.keys()].filter(k => !oldPages.has(k)).sort()
    const changed = []
    for (const [page, o] of [...oldPages].sort(([a], [b]) => a.localeCompare(b))) {
        const n = newPages.get(page)
        if (!n) continue
        const c = {
            page,
            membersRemoved: minus(o.members, n.members), membersAdded: minus(n.members, o.members),
            linksRemoved: minus(o.links, n.links), linksAdded: minus(n.links, o.links),
        }
        if (c.membersRemoved.length || c.membersAdded.length || c.linksRemoved.length || c.linksAdded.length) changed.push(c)
    }
    return { removed, added, changed }
}

export function formatReport(diff, oldCounts, newCounts) {
    const list = xs => xs.length ? xs.map(s => `- ${s}`) : ['None']
    const out = ['# API reference regeneration report', '']
    out.push('## Removed pages (redirect candidates)', '', ...list(diff.removed), '')
    out.push('## Added pages', '', ...list(diff.added), '')
    out.push('## Documented symbols per package', '', '| Package | Before | After |', '| --- | --- | --- |')
    for (const pkg of [...new Set([...oldCounts.keys(), ...newCounts.keys()])].sort())
        out.push(`| ${pkg} | ${oldCounts.get(pkg) ?? 0} | ${newCounts.get(pkg) ?? 0} |`)
    out.push('', '## Changes on pages that exist on both sides', '')
    if (!diff.changed.length) out.push('None')
    for (const c of diff.changed) {
        out.push(`### ${c.page}`, '')
        for (const m of c.membersRemoved) out.push(`- member removed: ${m}`)
        for (const m of c.membersAdded) out.push(`- member added: ${m}`)
        for (const l of c.linksRemoved) out.push(`- link removed: ${l}`)
        for (const l of c.linksAdded) out.push(`- link added: ${l}`)
        out.push('')
    }
    return out.join('\n') + '\n'
}
