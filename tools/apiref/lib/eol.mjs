import { spawnSync } from 'node:child_process'

// The line endings git keeps in the working tree. Files are stored with LF;
// with core.autocrlf=true (the Windows default) the working tree holds CRLF,
// and writing LF there makes git warn "LF will be replaced by CRLF" on every
// touched file. Writing what git expects keeps the repository content the
// same and the output quiet.
export function workingTreeEol(cwd, run = spawnSync) {
    const r = run('git', ['config', '--get', 'core.autocrlf'], { cwd, encoding: 'utf8' })
    return r.status === 0 && r.stdout.trim().toLowerCase() === 'true' ? '\r\n' : '\n'
}

// Text is built with LF; convert it on write.
export const withEol = (text, eol) => eol === '\n' ? text : text.replace(/\n/g, eol)
