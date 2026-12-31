import parse from "html-react-parser";

/** Tags that must never be rendered from CMS content. */
const BLOCKED_TAGS = new Set(["script", "style", "link", "meta", "object", "embed", "form"]);

/**
 * Renders the article HTML on the server, so the full story is in the page
 * source for readers and search engines alike.
 *
 * While parsing it also:
 * - drops scripts and inline event handlers,
 * - turns the CMS's wrapping <article> into a <div> (the page already has one),
 * - demotes any <h1> to <h2> so the page keeps a single main heading,
 * - lazy-loads images and iframes, and makes external links safe.
 */
export default function ArticleBody({ html }) {
  if (!html) return null;

  const content = parse(html, {
    replace(node) {
      if (node.type === "script" || node.type === "style") return <></>;
      if (node.type !== "tag") return undefined;
      if (BLOCKED_TAGS.has(node.name)) return <></>;

      for (const attribute of Object.keys(node.attribs || {})) {
        if (attribute.toLowerCase().startsWith("on")) delete node.attribs[attribute];
      }

      if (node.name === "article") {
        node.name = "div";
        delete node.attribs.style; // typography comes from .article-body
      }
      if (node.name === "h1") node.name = "h2";

      if (node.name === "img") {
        node.attribs.loading = "lazy";
        node.attribs.decoding = "async";
        if (!node.attribs.alt) node.attribs.alt = "";
        if (node.attribs.src) node.attribs.src = node.attribs.src.replace(/^http:\/\//i, "https://");
      }
      if (node.name === "iframe") node.attribs.loading = "lazy";

      if (node.name === "a" && /^https?:\/\//i.test(node.attribs.href || "")) {
        const internal = /^https?:\/\/(www\.)?topbriefing\.in/i.test(node.attribs.href);
        if (!internal) {
          node.attribs.target = "_blank";
          node.attribs.rel = "noopener noreferrer nofollow";
        }
      }
      if (node.name === "a" && /^\s*javascript:/i.test(node.attribs.href || "")) {
        delete node.attribs.href;
      }
      return undefined;
    },
  });

  return <div className="article-body">{content}</div>;
}
