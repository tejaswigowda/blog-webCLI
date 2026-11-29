// Every refusal has a stable code. Callers refuse rather than guess.
export const CODES = Object.freeze({
  'no-blog-json': 'The repository has no blog.json.',
  'bad-blog-json': 'blog.json is present but invalid.',
  'unsupported-blog-schema': 'This blog requires an unsupported schema version.',
  'bad-counter': 'A counter declaration or placeholder is invalid.',
  'undeclared-counter': 'A counter is used without a declaration.',
  'bad-comments': 'A comments file (comments/<slug>.json) is invalid.',
  'missing-frontmatter': 'A post lacks frontmatter or a required field.',
  'bad-frontmatter': 'Frontmatter has an invalid value.',
  'slug-mismatch': 'The slug in frontmatter does not match the file name.',
  'slug-collision': 'Two posts, or a post and a reserved path, share a slug.',
  'page-cycle': 'The page parent chain contains a cycle.',
  'no-such-parent': 'A page names a parent that does not exist or is not published.',
  'page-too-deep': 'A page is more than three levels deep.',
  'unresolved-asset': 'An asset reference has no pinned file behind it.',
  'provider-url': 'A post names an asset provider instead of an asset: reference.',
  'affiliate-link': 'A link to a configured affiliate domain needs rel="sponsored".',
  'bad-rel': 'A link has an unsupported rel value.',
  'unsafe-url': 'A link or image uses a URL scheme that is not allowed.',
  'lossy-round-trip': 'Content cannot be expressed in markdown without loss.',
  'draft-in-publish': 'Attempted to generate output for a draft.',
  'classic-token': 'Classic tokens grant write to every repository; use a fine-grained token.',
  'unpinned-ref': 'A theme must be pinned to a tag or a commit, never a branch.',
  'stale-app': 'This page was opened before the editor was updated; reload it so what it writes is made by the current version.',
  'missing-source': 'A file the repository lists could not be read.',
  'source-changed': 'The source changed or was deleted since the editor opened it.',
  'unsupported-permalink': 'The permalink setting is not one this generator can honour.',
  'permalink-move': 'Changing the date would move a published post to another address.',
  'bad-alias': 'An alias (an old address a page used to have) is not a plain path.',
  'alias-collision': 'An alias would write over an address the generator, the repository or another page owns.',
  'bad-html': 'An HTML block uses a tag, attribute or address that is not allowed, or is not balanced.',
  'bad-widget': 'A reserved widget class is unknown or its inner structure is invalid.',
  'bad-math': 'A math expression is invalid or outside the supported MathML subset.',
  'dollar-math': 'Dollar-delimited math is not supported: dollars are currency. Use \\( ... \\) or a math fence.',
  'unclosed-math': 'An inline math expression has no closing \\).',
  'math-macro': 'Author-defined math macros are not supported.',
  'math-in-heading': 'Math is not supported in headings; heading anchors must derive from plain text.',
  'registry-mismatch': 'The registry says this theme has a different sha256 or licence than the repository actually has.',
  'pin-mismatch': 'What was fetched does not match the sha256 the blog pinned.',
  'bad-theme': 'A theme is missing, invalid, or contains something that is not allowed.',
  'no-licence': 'A theme declares no licence.',
  'bad-licence': 'A theme declares a licence that cannot be used here.',
  'not-in-directory': 'WordPress themes are ingested only from the wordpress.org directory.',
  'bad-release': 'A video release is missing master.m3u8, holds something a release may not, or is too large.',
  'unknown-slug-in-order': 'order.json names a slug that has no post.',
  'duplicate-slug-in-order': 'order.json names the same slug twice.',
  'missing-order-field': 'A post lacks the frontmatter field the blog is ordered by.',
  'mixed-order-field-types': 'The ordering field holds both numbers and text.',
  'bad-order-field': 'The ordering field holds something that cannot be sorted (a list).',
  'bad-order-list': 'order.json is missing, or is not {"order": [slugs]}.',
  'bad-wp-export': 'The file is not a WordPress export (Tools → Export → All content).',
  'bad-wp-site': 'The address does not answer as a WordPress site with a public REST API.',
  'import-refused': 'The WordPress import cannot be written as asked.',
  cancelled: 'Stopped before it finished.',
});

export class Refusal extends Error {
  // `rule` names which check refused, finer than the code (a theme's CSS has a dozen); a tool that revises its work needs the rule, not a sentence.
  constructor(code, detail, where, rule) {
    if (!(code in CODES)) throw new Error(`Unknown refusal code: ${code}`);
    super(`${code}${where ? ` (${where})` : ''}: ${detail || CODES[code]}`);
    this.name = 'Refusal';
    this.code = code;
    this.detail = detail || CODES[code];
    this.where = where || null;
    this.rule = rule || null;
  }

  toJSON() {
    return { code: this.code, rule: this.rule, where: this.where, reason: this.detail };
  }

  // Attach the file a refusal came from, once.
  at(where) {
    if (!this.where) {
      this.where = where;
      this.message = `${this.code} (${where}): ${this.detail}`;
    }
    return this;
  }
}
