"use client";

import { useRef } from "react";
import {
  Bold,
  Heading2,
  ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type ConsoleRichTextEditorProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
};

function wrapSelection(
  value: string,
  start: number,
  end: number,
  before: string,
  after: string,
) {
  const selected = value.slice(start, end) || "text";
  const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`;
  return {
    next,
    caret: start + before.length + selected.length + after.length,
  };
}

export function ConsoleRichTextEditor({
  id = "console-rich-text",
  value,
  onChange,
  placeholder = "Write the article body…",
  disabled,
  error,
  className,
}: ConsoleRichTextEditorProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function apply(before: string, after = before) {
    const el = ref.current;
    if (!el || disabled) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const { next, caret } = wrapSelection(value, start, end, before, after);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(caret, caret);
    });
  }

  function insertBlock(snippet: string) {
    const el = ref.current;
    if (!el || disabled) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const prefix = start > 0 && value[start - 1] !== "\n" ? "\n\n" : "";
    const next = `${value.slice(0, start)}${prefix}${snippet}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const caret = start + prefix.length + snippet.length;
      el.setSelectionRange(caret, caret);
    });
  }

  const tools = [
    {
      label: "Bold",
      icon: Bold,
      onClick: () => apply("<strong>", "</strong>"),
    },
    {
      label: "Italic",
      icon: Italic,
      onClick: () => apply("<em>", "</em>"),
    },
    {
      label: "Heading",
      icon: Heading2,
      onClick: () => insertBlock("<h2>Section title</h2>\n"),
    },
    {
      label: "Bullet list",
      icon: List,
      onClick: () => insertBlock("<ul>\n  <li>Item</li>\n</ul>\n"),
    },
    {
      label: "Numbered list",
      icon: ListOrdered,
      onClick: () => insertBlock("<ol>\n  <li>Item</li>\n</ol>\n"),
    },
    {
      label: "Quote",
      icon: Quote,
      onClick: () => insertBlock("<blockquote>Quoted guidance</blockquote>\n"),
    },
    {
      label: "Link",
      icon: Link2,
      onClick: () => apply('<a href="https://">', "</a>"),
    },
    {
      label: "Image",
      icon: ImageIcon,
      onClick: () =>
        insertBlock(
          '<figure><img src="" alt="" /><figcaption>Caption</figcaption></figure>\n',
        ),
    },
  ] as const;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex flex-wrap gap-1 rounded-md border border-input bg-background p-1.5">
        {tools.map((tool) => (
          <Button
            key={tool.label}
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled}
            className="h-8 gap-1 rounded-md px-2.5 text-xs text-navy hover:bg-muted dark:text-slate-200"
            onClick={tool.onClick}
            aria-label={tool.label}
            title={tool.label}
          >
            <tool.icon className="size-3.5" />
            <span className="hidden sm:inline">{tool.label}</span>
          </Button>
        ))}
      </div>
      <Textarea
        id={id}
        ref={ref}
        rows={14}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={cn(
          "min-h-[18rem] rounded-md font-mono text-[0.85rem] leading-relaxed",
          error && "border-red-300",
        )}
      />
      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Use the toolbar to insert HTML blocks matching the public blog article
          structure (paragraphs, headings, lists, tips, images).
        </p>
      )}
    </div>
  );
}
