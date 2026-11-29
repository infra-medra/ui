import * as fs from 'node:fs';
import * as path from 'node:path';
import * as ts from 'typescript';

/**
 * UTL-018 — library code reaches the DOM only through Angular's injected `DOCUMENT` (and its
 * `defaultView` for window APIs). The global `document` and `window`, and the window-only functions
 * below, do not exist during server rendering, so a stray use inside an `effect()`, a constructor or a
 * field initializer breaks SSR and prerender.
 */

const REPO_ROOT = path.resolve(__dirname, '../..');
const LIB_DIR = path.join(REPO_ROOT, 'projects/medra/ui/src/lib');

const BROWSER_GLOBALS = new Set([
  'document',
  'window',
  'getComputedStyle',
  'matchMedia',
  'requestAnimationFrame',
  'cancelAnimationFrame',
  'localStorage',
  'sessionStorage',
]);

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return sourceFiles(full);
    }
    return entry.name.endsWith('.ts') && !entry.name.endsWith('.spec.ts') ? [full] : [];
  });
}

/** Whether `node` is a name that is declared or accessed as a member, rather than a reference to a global value. */
function isNonReferenceName(node: ts.Identifier): boolean {
  const parent = node.parent;
  if (ts.isPropertyAccessExpression(parent) || ts.isQualifiedName(parent)) {
    return parent.name === node || (ts.isQualifiedName(parent) && parent.right === node);
  }
  if (
    ts.isPropertyAssignment(parent) ||
    ts.isPropertyDeclaration(parent) ||
    ts.isPropertySignature(parent) ||
    ts.isMethodDeclaration(parent) ||
    ts.isMethodSignature(parent) ||
    ts.isGetAccessorDeclaration(parent) ||
    ts.isSetAccessorDeclaration(parent) ||
    ts.isEnumMember(parent) ||
    ts.isVariableDeclaration(parent) ||
    ts.isParameter(parent) ||
    ts.isBindingElement(parent) ||
    ts.isFunctionDeclaration(parent) ||
    ts.isClassDeclaration(parent) ||
    ts.isImportSpecifier(parent) ||
    ts.isExportSpecifier(parent)
  ) {
    return (
      (parent as { name?: ts.Node }).name === node ||
      (ts.isBindingElement(parent) && parent.propertyName === node) ||
      ts.isImportSpecifier(parent) ||
      ts.isExportSpecifier(parent)
    );
  }
  return false;
}

/** Global objects that expose the browser globals as members (`globalThis.document`, `self['localStorage']`). */
const GLOBAL_OBJECTS = new Set(['globalThis', 'self', 'window']);

function isGlobalObject(node: ts.Expression): boolean {
  return ts.isIdentifier(node) && GLOBAL_OBJECTS.has(node.text);
}

/** The browser global that `node` reads as a member of a global object, by property access, element access or destructuring. */
function globalMemberRead(node: ts.Node): string | null {
  if (ts.isPropertyAccessExpression(node) && isGlobalObject(node.expression) && BROWSER_GLOBALS.has(node.name.text)) {
    return node.name.text;
  }
  if (
    ts.isElementAccessExpression(node) &&
    isGlobalObject(node.expression) &&
    ts.isStringLiteralLike(node.argumentExpression) &&
    BROWSER_GLOBALS.has(node.argumentExpression.text)
  ) {
    return node.argumentExpression.text;
  }
  if (ts.isBindingElement(node) && ts.isObjectBindingPattern(node.parent) && ts.isVariableDeclaration(node.parent.parent)) {
    const initializer = node.parent.parent.initializer;
    const key = node.propertyName ?? node.name;
    if (initializer && isGlobalObject(initializer) && (ts.isIdentifier(key) || ts.isStringLiteralLike(key)) && BROWSER_GLOBALS.has(key.text)) {
      return key.text;
    }
  }
  return null;
}

/** Every `line:name` where `source` references one of the browser globals as a value. */
function browserGlobalUses(fileName: string, source: string): string[] {
  const sourceFile = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true);
  const uses: string[] = [];
  const report = (node: ts.Node, name: string): void => {
    const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile));
    uses.push(`${line + 1}:${name}`);
  };
  const visit = (node: ts.Node): void => {
    if (ts.isIdentifier(node) && BROWSER_GLOBALS.has(node.text) && !isNonReferenceName(node)) {
      report(node, node.text);
    }
    const member = globalMemberRead(node);
    if (member && !(ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'window')) {
      report(node, member);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return uses;
}

describe('library DOM access (UTL-018)', () => {
  it('the scanner reports global references, including members of globalThis and self, and ignores members, keys, declarations, comments and strings', () => {
    const sample = [
      'const a = document.body;',
      'const b = window.innerWidth;',
      'const c = getComputedStyle(el);',
      'requestAnimationFrame(() => {});',
      'const d = { document };',
      'const e = this.document.body;',
      'const f = this.document.defaultView?.matchMedia("(x)");',
      'const g = { window: 1 };',
      "const h = 'window';",
      '// document.body in a comment',
      'export const sessionStorage = 1;',
      'const i = globalThis.document;',
      'self.requestAnimationFrame(() => {});',
      "const j = globalThis['localStorage'];",
      'const { document: doc } = globalThis;',
      'const k = this.self.document;',
      'const { document: own } = this;',
    ].join('\n');
    expect(browserGlobalUses('sample.ts', sample)).toEqual([
      '1:document',
      '2:window',
      '3:getComputedStyle',
      '4:requestAnimationFrame',
      '5:document',
      '12:document',
      '13:requestAnimationFrame',
      '14:localStorage',
      '15:document',
    ]);
  });

  it('UTL-018.S1: no non-spec library source references the global document, window or a window-only function', () => {
    const offenders = sourceFiles(LIB_DIR).flatMap((file) =>
      browserGlobalUses(file, fs.readFileSync(file, 'utf8')).map((use) => `${path.relative(REPO_ROOT, file)}:${use}`),
    );
    expect(offenders).toEqual([]);
  });
});
