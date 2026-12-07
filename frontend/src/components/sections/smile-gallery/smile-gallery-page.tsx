"use client";

import { useMemo, useState } from "react";
import { SmileGalleryCollection } from "@/components/sections/smile-gallery/smile-gallery-collection";
import { SmileGalleryCta } from "@/components/sections/smile-gallery/smile-gallery-cta";
import { SmileGalleryFeatured } from "@/components/sections/smile-gallery/smile-gallery-featured";
import { SmileGalleryHero } from "@/components/sections/smile-gallery/smile-gallery-hero";
import { SmileGalleryPreviewModal } from "@/components/sections/smile-gallery/smile-gallery-preview-modal";
import { SmileGalleryStories } from "@/components/sections/smile-gallery/smile-gallery-stories";
import {
  smileGalleryCases,
  type SmileGalleryCategory,
} from "@/data/smile-gallery";

export function SmileGalleryPage() {
  const [category, setCategory] =
    useState<SmileGalleryCategory>("All");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const previewCase = useMemo(
    () => smileGalleryCases.find((item) => item.id === previewId) ?? null,
    [previewId],
  );

  const openPreview = (caseId: string) => setPreviewId(caseId);

  return (
    <>
      <SmileGalleryHero />
      <SmileGalleryFeatured onOpenPreview={openPreview} />
      <SmileGalleryCollection
        category={category}
        onCategoryChange={setCategory}
        onOpenPreview={openPreview}
      />
      <SmileGalleryStories />
      <SmileGalleryCta />
      <SmileGalleryPreviewModal
        open={Boolean(previewId)}
        caseItem={previewCase}
        onOpenChange={(open) => {
          if (!open) setPreviewId(null);
        }}
      />
    </>
  );
}
