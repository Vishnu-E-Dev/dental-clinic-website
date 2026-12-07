"use client";

import { useState } from "react";
import { Check, Copy, Globe2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type BlogShareProps = {
  title: string;
  url: string;
};

export function BlogShare({ title, url }: BlogShareProps) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function nativeShare() {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title, url });
      } catch {
        // user cancelled
      }
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="rounded-[1rem] border border-sky-200/80 bg-white p-5">
      <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-primary uppercase">
        Share article
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="rounded-full"
          onClick={copyLink}
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy link"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="rounded-full"
          render={
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <Globe2 className="size-3.5" />
          Facebook
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="rounded-full"
          render={
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <Share2 className="size-3.5" />
          LinkedIn
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="rounded-full"
          render={
            <a
              href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <Share2 className="size-3.5" />
          X
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="rounded-full"
          onClick={nativeShare}
        >
          <Share2 className="size-3.5" />
          Share
        </Button>
      </div>
    </div>
  );
}
