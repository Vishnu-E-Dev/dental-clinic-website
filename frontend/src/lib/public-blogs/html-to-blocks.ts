import type { BlogContentBlock } from "@/types/blog";

function stripTags(html: string) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function slugifyHeading(text: string, index: number) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `section-${index + 1}`;
}

/**
 * Converts admin rich-text HTML into the public BlogContentBlock shape
 * used by the existing detail page design.
 */
export function htmlToBlogContentBlocks(html: string): BlogContentBlock[] {
  const source = (html || "").trim();
  if (!source) return [];

  const blocks: BlogContentBlock[] = [];
  const chunkRegex =
    /<(h2|h3|p|ul|ol|blockquote|figure)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi;
  let match: RegExpExecArray | null;
  let headingIndex = 0;
  let cursor = 0;

  while ((match = chunkRegex.exec(source))) {
    const before = source.slice(cursor, match.index).trim();
    if (before) {
      const text = stripTags(before);
      if (text) blocks.push({ type: "paragraph", text });
    }
    cursor = match.index + match[0].length;

    const tag = match[1].toLowerCase();
    const inner = match[3] || "";

    if (tag === "h2" || tag === "h3") {
      const text = stripTags(inner);
      if (text) {
        blocks.push({
          type: "heading",
          id: slugifyHeading(text, headingIndex),
          text,
        });
        headingIndex += 1;
      }
      continue;
    }

    if (tag === "ul" || tag === "ol") {
      const items = Array.from(inner.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi))
        .map((item) => stripTags(item[1] || ""))
        .filter(Boolean);
      if (items.length) blocks.push({ type: "list", items });
      continue;
    }

    if (tag === "blockquote") {
      const text = stripTags(inner);
      if (text) {
        blocks.push({
          type: "tip",
          title: "Clinical note",
          text,
        });
      }
      continue;
    }

    if (tag === "figure") {
      const img = inner.match(/<img[^>]+>/i)?.[0] || "";
      const src = img.match(/src=["']([^"']+)["']/i)?.[1] || "";
      const alt = img.match(/alt=["']([^"']*)["']/i)?.[1] || "";
      const caption = stripTags(
        inner.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1] || "",
      );
      if (src) {
        blocks.push({
          type: "image",
          src,
          alt: alt || "Article image",
          caption: caption || undefined,
        });
      }
      continue;
    }

    const text = stripTags(inner);
    if (text) blocks.push({ type: "paragraph", text });
  }

  const trailing = source.slice(cursor).trim();
  if (trailing) {
    const text = stripTags(trailing);
    if (text) blocks.push({ type: "paragraph", text });
  }

  if (!blocks.length) {
    const text = stripTags(source);
    if (text) blocks.push({ type: "paragraph", text });
  }

  return blocks;
}
