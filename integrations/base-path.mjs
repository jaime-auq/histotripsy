// Build step: prefix root-relative URLs with Astro's `base` after the build.
//
// Why: the source uses root paths everywhere ("/images/...", "/about", url(/images/...)), also inside
// Markdown articles and HTML strings (FAQ answers). That is correct on the final custom domain
// (base "/"). For the GitHub Pages preview the site lives under a sub-path (e.g. /histotripsy-web/),
// so after the build this rewrites those URLs in dist/ instead of touching every source file.
// When base is "/" this step does nothing.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Root-relative URL that is not protocol-relative ("//") and not already prefixed. */
const rootPath = (base) => `\\/(?!\\/|${base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/)`;

function rewriteHtml(html, base) {
  const p = rootPath(base);
  return (
    html
      // href="/x", src="/x", action="/x", poster="/x" (double or single quotes)
      .replace(new RegExp(`\\b(href|src|action|poster)=(["'])${p}`, 'g'), `$1=$2${base}/`)
      // srcset="/a.webp 1x, /b.webp 2x"
      .replace(/\bsrcset=(["'])([^"']*)\1/g, (m, q, val) =>
        `srcset=${q}${val.replace(new RegExp(`(^|,\\s*)${p}`, 'g'), `$1${base}/`)}${q}`,
      )
      // url(/x) in inline styles and <style> blocks
      .replace(new RegExp(`url\\((["']?)${p}`, 'g'), `url($1${base}/`)
      // Image paths inside serialized island props (astro-island props="...&quot;/images/...")
      .replace(new RegExp(`&quot;${p}(images|data)\\/`, 'g'), `&quot;${base}/$1/`)
  );
}

function rewriteCss(css, base) {
  return css.replace(new RegExp(`url\\((["']?)${rootPath(base)}`, 'g'), `url($1${base}/`);
}

function rewriteJs(js, base) {
  // Only static asset strings (icons in the Hope Center finder). Routes are never built in JS.
  return js.replace(new RegExp(`(["'\`])${rootPath(base)}(images|data)\\/`, 'g'), `$1${base}/$2/`);
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

export default function basePath() {
  let base = '/';
  return {
    name: 'base-path-rewrite',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.replace(/\/$/, '') || '/';
      },
      'astro:build:done': async ({ dir, logger }) => {
        if (base === '/') return;
        const root = fileURLToPath(dir);
        let changed = 0;
        for await (const file of walk(root)) {
          const ext = extname(file);
          const rewrite = ext === '.html' ? rewriteHtml : ext === '.css' ? rewriteCss : ext === '.js' ? rewriteJs : null;
          if (!rewrite) continue;
          const before = await readFile(file, 'utf8');
          const after = rewrite(before, base);
          if (after !== before) {
            await writeFile(file, after);
            changed++;
          }
        }
        logger.info(`Prefixed root URLs with "${base}" in ${changed} files.`);
      },
    },
  };
}
