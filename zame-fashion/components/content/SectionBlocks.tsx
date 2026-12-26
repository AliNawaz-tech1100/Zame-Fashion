import Link from "next/link";
import type { ReactNode } from "react";

type Block =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "subheading"; text: string };

const LINK_PATTERN = /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g;

function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  LINK_PATTERN.lastIndex = 0;

  while ((match = LINK_PATTERN.exec(text)) !== null) {
    const [full, label, href] = match;
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const className = "text-gold font-medium underline underline-offset-2 hover:opacity-80";
    parts.push(
      href.startsWith("/") ? (
        <Link key={`${match.index}-${href}`} href={href} className={className}>
          {label}
        </Link>
      ) : (
        <a
          key={`${match.index}-${href}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {label}
        </a>
      ),
    );
    lastIndex = match.index + full.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export function SectionBlocks({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block.type === "subheading") {
          return (
            <h3 key={i} className="font-display text-lg font-semibold text-charcoal pt-2">
              {block.text}
            </h3>
          );
        }
        if (block.type === "list") {
          const items = block.items.map((item, j) => (
            <li key={j}>{renderInline(item)}</li>
          ));
          return block.ordered ? (
            <ol key={i} className="space-y-2 font-body text-sm leading-relaxed text-warm-gray list-decimal list-inside">
              {items}
            </ol>
          ) : (
            <ul key={i} className="space-y-2 font-body text-sm leading-relaxed text-warm-gray list-disc list-inside">
              {items}
            </ul>
          );
        }
        return (
          <p key={i} className="font-body text-sm leading-relaxed text-warm-gray">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}
