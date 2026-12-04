import { test } from 'node:test'
import assert from 'node:assert/strict'
import { packageSlug, parseTypeFile, typeSlug, typeTitle, splitTopLevel } from '../lib/naming.mjs'

test('packageSlug lower-cases and turns dots into hyphens', () => {
    assert.equal(packageSlug('Korzh.EasyQuery.AspNetCore'), 'korzh-easyquery-aspnetcore')
    assert.equal(packageSlug('EasyData.Exporters.ClosedXML'), 'easydata-exporters-closedxml')
})

test('splitTopLevel ignores separators inside angle brackets', () => {
    assert.deepEqual(splitTopLevel('A.B<C.D>.E', ['.']), ['A', 'B<C.D>', 'E'])
})

const cases = [
    // [file base, declaration line, name, kind, namespace, slug, title]
    ['EqControllerBaseExtentions class', 'public static class Korzh.EasyQuery.AspNetCore.EqControllerBaseExtentions',
        'EqControllerBaseExtentions', 'class', 'Korzh.EasyQuery.AspNetCore', 'eqcontrollerbaseextentions-class', 'EqControllerBaseExtentions class'],
    ['ObjectGraphT class', 'public class Korzh.EasyQuery.ObjectGraph<T>',
        'ObjectGraph<T>', 'class', 'Korzh.EasyQuery', 'objectgraph-t--class', 'ObjectGraph<T> class'],
    ['EasyQueryMiddlewareTHandler class', 'public class Korzh.EasyQuery.AspNetCore.EasyQueryMiddleware<THandler>',
        'EasyQueryMiddleware<THandler>', 'class', 'Korzh.EasyQuery.AspNetCore', 'easyquerymiddleware-thandler--class', 'EasyQueryMiddleware<THandler> class'],
    ['Query.Error class', 'public class Korzh.EasyQuery.Query.Error',
        'Query.Error', 'class', 'Korzh.EasyQuery', 'query-error-class', 'Query.Error class'],
    ['BuilderResultT class', 'public class Korzh.EasyQuery.Linq.LinqQueryBuilder/BuilderResult<T>',
        'BuilderResult<T>', 'class', 'Korzh.EasyQuery.Linq', 'builderresult-t--class', 'BuilderResult<T> class'],
    ['IPagedListT interface', 'public interface Korzh.EasyQuery.Services.IPagedList<T>',
        'IPagedList<T>', 'interface', 'Korzh.EasyQuery.Services', 'ipagedlist-t--interface', 'IPagedList<T> interface'],
    ['ChangeType enum', 'public enum Korzh.EasyQuery.ChangeType',
        'ChangeType', 'enum', 'Korzh.EasyQuery', 'changetype-enum', 'ChangeType enum'],
    ['ColumnDescriptor struct', 'public struct Korzh.EasyQuery.ColumnDescriptor',
        'ColumnDescriptor', 'struct', 'Korzh.EasyQuery', 'columndescriptor-struct', 'ColumnDescriptor struct'],
    ['QueryPanel class', 'public abstract class Korzh.EasyQuery.WinForms.QueryPanel',
        'QueryPanel', 'class', 'Korzh.EasyQuery.WinForms', 'querypanel-class', 'QueryPanel class'],
    ['License class', 'public sealed class Korzh.EasyQuery.Wpf.License',
        'License', 'class', 'Korzh.EasyQuery.Wpf', 'license-class', 'License class'],
]

for (const [fileBase, decl, name, kind, namespace, slug, title] of cases) {
    test(`parse ${fileBase}`, () => {
        const t = parseTypeFile(fileBase, decl)
        assert.deepEqual(t, { name, kind, namespace })
        assert.equal(typeSlug(t.name, t.kind), slug)
        assert.equal(typeTitle(t.name, t.kind), title)
    })
}

test('an unknown kind in the file name fails loudly', () => {
    assert.throws(() => parseTypeFile('Handler delegate', 'public delegate void Korzh.EasyQuery.Handler'),
        /Unexpected AistDoc file name: Handler delegate/)
})

test('an unrecognised declaration line fails loudly', () => {
    assert.throws(() => parseTypeFile('Foo class', 'internal class Korzh.EasyQuery.Foo'),
        /Unexpected declaration line/)
})

test('a declaration that does not match the file name fails loudly', () => {
    // two-parameter generic: AistDoc's file name and the declared name disagree in a way we have never seen
    assert.throws(() => parseTypeFile('PairTKey class', 'public class Korzh.EasyQuery.Pair<TKey, TValue>'),
        /does not match/)
})
