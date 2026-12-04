// AistDoc writes links relative to the knowledge-base root, in two shapes:
// "api-reference/<package>/..." (type columns) and "<package>/..." (<see cref>
// in descriptions). The live pages use "<base>/api-reference/<package>/...".

// Link text may contain "[]" pairs: AistDoc writes cref texts such as
// "XPanel.DoSignal(System.Object,…,System.String[])".
const LINK = /\[((?:[^[\]]|\[\])*)\]\(([^)\s]+)\)/g

export function normalizeLinks(md, { base, packageSlugs }) {
    return md.replace(LINK, (all, text, target) => {
        if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#') || target.startsWith('/')) return all
        const rel = target.startsWith('api-reference/') ? target.slice('api-reference/'.length) : target
        if (!packageSlugs.has(rel.split('/')[0])) return all
        return `[${text}](${base}/api-reference/${rel})`
    })
}

export const extractLinks = md => [...md.matchAll(LINK)].map(m => ({ text: m[1], target: m[2] }))
