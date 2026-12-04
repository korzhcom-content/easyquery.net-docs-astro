import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalizeLinks, extractLinks } from '../lib/links.mjs'

const opts = { base: '/easyquery/docs', packageSlugs: new Set(['korzh-easyquery', 'korzh-easyquery-aspnetcore']) }

test('table links get the site base', () => {
    assert.equal(
        normalizeLinks('[EqErrorResult](api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/eqerrorresult-class)', opts),
        '[EqErrorResult](/easyquery/docs/api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/eqerrorresult-class)')
})

test('cref links get the missing api-reference segment and the base', () => {
    assert.equal(
        normalizeLinks('of the [Korzh.EasyQuery.AspNetCore.EasyQueryApiHandler](korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/easyqueryapihandler-class) class', opts),
        'of the [Korzh.EasyQuery.AspNetCore.EasyQueryApiHandler](/easyquery/docs/api-reference/korzh-easyquery-aspnetcore/korzh-easyquery-aspnetcore-namespace/easyqueryapihandler-class) class')
})

test('link text with an array type is still a link (real WinForms cref)', () => {
    assert.equal(
        normalizeLinks('Overrides [Korzh.EasyQuery.WinForms.XPanel.DoSignal(System.Object,Korzh.EasyQuery.WinForms.Signals,System.String[])](korzh-easyquery/korzh-easyquery-namespace/x-class)', opts),
        'Overrides [Korzh.EasyQuery.WinForms.XPanel.DoSignal(System.Object,Korzh.EasyQuery.WinForms.Signals,System.String[])](/easyquery/docs/api-reference/korzh-easyquery/korzh-easyquery-namespace/x-class)')
    assert.deepEqual(extractLinks('[String[]](/a)'), [{ text: 'String[]', target: '/a' }])
})

test('external, anchor, absolute and unknown-package links are left alone', () => {
    const md = '[a](https://x.org/y) [b](#members) [c](/easyquery/docs/intro) [d](system-object/x)'
    assert.equal(normalizeLinks(md, opts), md)
})

test('extractLinks returns text and target of every inline link', () => {
    assert.deepEqual(extractLinks('x [A](/p/a) y [B C](/p/b#m)'), [
        { text: 'A', target: '/p/a' },
        { text: 'B C', target: '/p/b#m' },
    ])
})
