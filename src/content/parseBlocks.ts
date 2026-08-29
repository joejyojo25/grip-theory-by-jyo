import type { FaqItem, PostBlock } from "../types";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function parseAttr(raw: string, name: string): string {
  const re = new RegExp(`${name}="([^"]*)"`);
  const m = re.exec(raw);
  return m ? m[1] : "";
}

function inlineToMarkdown(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .trim();
}

function toParagraph(text: string): PostBlock {
  return { kind: "paragraph", text: inlineToMarkdown(text) };
}

export function parseBlocks(markdown: string): PostBlock[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: PostBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    // Directives: :::kind key="..." ... (block form with closing :::), or
    // self-closing markers :::toc and :::faq which carry no body content.
    const directive = /^:::([a-z]+)\b(.*)$/.exec(line.trim());
    if (directive) {
      const kind = directive[1] as PostBlock["kind"];
      const attr = directive[2];
      const body: string[] = [];
      i++;

      const selfClosing = kind === "toc" || kind === "faq";
      if (!selfClosing) {
        while (i < lines.length && !/^:::$/.test(lines[i].trim())) {
          body.push(lines[i]);
          i++;
        }
        i++; // consume closing :::
      }

      const content = body.join("\n").trim();

      switch (kind) {
        case "image":
          blocks.push({
            kind: "image",
            src: parseAttr(attr, "src"),
            alt: parseAttr(attr, "alt") || "Climbing image",
            caption: parseAttr(attr, "caption") || undefined,
            ratio: parseAttr(attr, "ratio") || undefined,
          });
          break;
        case "video":
          blocks.push({
            kind: "video",
            url: parseAttr(attr, "url"),
            title: parseAttr(attr, "title") || "Video",
          });
          break;
        case "quote":
          blocks.push({
            kind: "quote",
            text: inlineToMarkdown(content),
            author: parseAttr(attr, "author") || undefined,
          });
          break;
        case "info":
          blocks.push({
            kind: "info",
            title: parseAttr(attr, "title") || undefined,
            text: inlineToMarkdown(content),
          });
          break;
        case "list":
          blocks.push({
            kind: "list",
            title: parseAttr(attr, "title") || undefined,
            items: content
              .split(/\r?\n/)
              .map((l) => l.replace(/^[-*]\s*/, "").trim())
              .filter(Boolean),
          });
          break;
        case "faq": {
          const items = parseFaq(content);
          blocks.push({ kind: "faq", items });
          break;
        }
        case "toc":
          blocks.push({ kind: "toc" });
          break;
      }
      continue;
    }

    // Heading
    const heading = /^##\s+(.+)$/.exec(line.trim());
    if (heading) {
      blocks.push({ kind: "heading", id: slugify(heading[1]), text: heading[1] });
      i++;
      continue;
    }

    // Pull quote: line starting with > that is NOT a standard paragraph quote
    const blockquote = /^>\s*(.+)$/.exec(line.trim());
    if (blockquote) {
      const quoteLines: string[] = [blockquote[1]];
      i++;
      while (i < lines.length && /^>\s*/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s*/, ""));
        i++;
      }
      blocks.push({
        kind: "quote",
        text: inlineToMarkdown(quoteLines.join(" ")),
      });
      continue;
    }

    // Regular paragraph (may span multiple lines)
    const para: string[] = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^##\s/.test(lines[i].trim()) && !/^:::\w+/.test(lines[i].trim())) {
      para.push(lines[i]);
      i++;
    }
    blocks.push(toParagraph(para.join(" ")));
  }

  return blocks;
}

function parseFaq(content: string): FaqItem[] {
  const items: FaqItem[] = [];
  const chunks = content.split(/\r?\n{2,}/);
  for (const chunk of chunks) {
    const q = /^Q:\s*(.+)$/.exec(chunk);
    const a = /^A:\s*([\s\S]+)$/.exec(chunk);
    if (q && a) {
      items.push({
        q: q[1].trim(),
        a: inlineToMarkdown(a[1].trim()),
      });
    }
  }
  return items;
}
