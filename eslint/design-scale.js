// @ts-check

/**
 * Keeps class names on the design scale (doc/design-tokens.md). It reads
 * every string in a file, not only `class=` attributes, so class names kept
 * in cva tables and constant maps are checked too. It flags:
 *
 *  - arbitrary values and variable shorthands: `text-[15px]`, `w-(--x)`;
 *  - fractional spacing (`gap-2.5`, `leading-6.5`): the grid is 4 px;
 *  - palette primitives (`text-purple-705`): use semantic tokens, so a site
 *    can re-theme them;
 *  - the deprecated px radius steps (`rounded-15`);
 *  - arbitrary variants that reach inside a component (`[&_h3]:`,
 *    `[&>svg]:` in the class of `<Card>`, not of a `<ul>`): they depend on
 *    its markup, which can change in any release. A look that needs one is
 *    a missing token or prop.
 *
 * A value the scale doesn't have is either a new token or a sign the design
 * should use the scale.
 *
 * This file lives outside `lib/` on purpose: Tailwind scans `lib/` (and
 * `dist/` once published), and the examples above would become utilities.
 */

const Spacing =
  'p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y|w|h|size|min-w|min-h|max-w|max-h|inset|inset-x|inset-y|top|right|bottom|left|start|end|translate-x|translate-y|basis|indent|scroll-m|scroll-p|leading';
const Hues =
  'purple|neutral|orange|green|blue|pink|red|yellow|indigo|seafoam|fuchsia|gray|slate|zinc|stone|amber|lime|emerald|teal|cyan|sky|violet|rose';
const ColourUtilities =
  'bg|text|border|border-t|border-r|border-b|border-l|border-x|border-y|from|via|to|fill|stroke|ring|outline|decoration|divide|shadow|caret|placeholder';

const Checks = [
  {
    pattern: /[[(]/,
    message: 'arbitrary value or variable shorthand; use a token utility',
  },
  {
    pattern: new RegExp(`^-?(${Spacing})-\\d+\\.\\d+$`),
    message: 'fractional spacing; use the 4 px grid',
  },
  {
    pattern: new RegExp(`^(${ColourUtilities})-(${Hues})-\\d+(/\\d+)?$`),
    message: 'palette primitive; use a semantic or categorical token',
  },
  {
    pattern: /^rounded(-[a-z]+)?-(10|15|20|30|5xl)$/,
    message: 'deprecated px radius step; use Tailwind’s radius scale',
  },
];

/** Attributes whose values are class names. Every other attribute (SVG geometry, URLs, ARIA, …) is skipped. */
const ClassAttributes = new Set([
  'class',
  'className',
  'classList',
  'class:list',
]);

/** A class attribute, or a class-name prop such as `imageClass`. @param {string} name */
function isClassAttribute(name) {
  return ClassAttributes.has(name) || /Class$/.test(name);
}

/** `class`, or `class:list` for Astro's namespaced attribute. @param {any} attribute */
function attributeName(attribute) {
  const { name } = attribute;
  return name.type === 'JSXNamespacedName'
    ? `${name.namespace.name}:${name.name.name}`
    : String(name.name);
}

/** A class's variants and its utility, split at the colons outside brackets. @param {string} token */
function partsOf(token) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < token.length; i += 1) {
    const c = token[i];
    if (c === '[' || c === '(') depth += 1;
    else if (c === ']' || c === ')') depth -= 1;
    else if (c === ':' && depth === 0) {
      parts.push(token.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(token.slice(start));
  return parts;
}

/** @param {string} token */
function utilityOf(token) {
  // Drop variants (`md:`, `hover:`, `data-highlighted:`) and the `!`
  // modifier, leading (v3) or trailing (v4).
  const parts = partsOf(token);
  return parts[parts.length - 1].replace(/^!|!$/g, '');
}

/** `[&_h3]`, `[&>svg]`: a selector from the element to something inside it. */
const ReachesInside = /^\[&.*[_>+~ ]/;

/** @type {import('eslint').Rule.RuleModule} */
export const designScale = {
  meta: {
    type: 'problem',
    schema: [],
    docs: { description: 'Class names stay on the design scale' },
  },
  create(context) {
    /** @param {import('eslint').Rule.Node} node @param {string} text */
    function check(node, text) {
      const component = isOnComponent(node);
      for (const token of text.split(/\s+/)) {
        if (
          component &&
          partsOf(token)
            .slice(0, -1)
            .some((v) => ReachesInside.test(v))
        )
          context.report({
            node,
            message: `'${token}': arbitrary variant reaches inside a component; use a token or a prop`,
          });
        const utility = utilityOf(token);
        // Test the utility, not the token: `2xl:px-5` starts with a digit.
        if (!/^[a-z-]/.test(utility) || !utility.includes('-')) continue;
        for (const { pattern, message } of Checks) {
          if (pattern.test(utility))
            context.report({ node, message: `'${token}': ${message}` });
        }
      }
    }

    /** True for strings in an attribute of a component (`<Card>`, `<Ark.Item>`), not of an element. @param {any} node */
    function isOnComponent(node) {
      let current = node.parent;
      while (current && current.type !== 'JSXAttribute') {
        if (current.type === 'Program') return false;
        current = current.parent;
      }
      const name = current?.parent?.name;
      return Boolean(
        name &&
        (name.type === 'JSXMemberExpression' ||
          (name.type === 'JSXIdentifier' && /^[A-Z]/.test(name.name)))
      );
    }

    /** True for strings inside a JSX attribute that doesn't hold class names. @param {any} node */
    function isNonClassAttributeValue(node) {
      let current = node.parent;
      while (current && current.type !== 'JSXAttribute') {
        if (current.type === 'CallExpression' || current.type === 'Program')
          return false;
        current = current.parent;
      }
      return Boolean(current && !isClassAttribute(attributeName(current)));
    }

    return {
      Literal(node) {
        if (typeof node.value !== 'string') return;
        const parent = /** @type {any} */ (node).parent;
        if (
          parent?.type === 'ImportDeclaration' ||
          parent?.type === 'ExportNamedDeclaration'
        )
          return;
        if (isNonClassAttributeValue(node)) return;
        check(node, node.value);
      },
      TemplateElement(node) {
        if (isNonClassAttributeValue(node)) return;
        check(node, node.value.cooked ?? '');
      },
    };
  },
};
