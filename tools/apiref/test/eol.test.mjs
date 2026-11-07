import { test } from 'node:test'
import assert from 'node:assert/strict'
import { workingTreeEol, withEol } from '../lib/eol.mjs'

const gitSays = value => () => ({ status: value === null ? 1 : 0, stdout: value === null ? '' : `${value}\n` })

test('core.autocrlf=true means the working tree holds CRLF', () => {
    assert.equal(workingTreeEol('.', gitSays('true')), '\r\n')
})

test('autocrlf input, false or unset means LF', () => {
    assert.equal(workingTreeEol('.', gitSays('input')), '\n')
    assert.equal(workingTreeEol('.', gitSays('false')), '\n')
    assert.equal(workingTreeEol('.', gitSays(null)), '\n')
})

test('withEol converts LF text, and leaves LF alone', () => {
    assert.equal(withEol('a\nb\n', '\r\n'), 'a\r\nb\r\n')
    assert.equal(withEol('a\nb\n', '\n'), 'a\nb\n')
})
