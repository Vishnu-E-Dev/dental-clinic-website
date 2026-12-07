"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BeforeAfterSlider } from "@/components/common/before-after-slider";
import type { SmileGalleryCase } from "@/data/smile-gallery";

type SmileGalleryPreviewModalProps = {
  open: boolean;
  caseItem: SmileGalleryCase | null;
  onOpenChange: (open: boolean) => void;
};

export function SmileGalleryPreviewModal({
  open,
  caseItem,
  onOpenChange,
}: SmileGalleryPreviewModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[92vh] w-[min(96vw,56rem)] max-w-none overflow-y-auto rounded-[1.5rem] border-sky-100 bg-white p-4 sm:p-6"
        showCloseButton
      >
        {caseItem ? (
          <>
            <DialogHeader className="pr-8">
              <DialogTitle className="font-heading text-xl font-bold tracking-tight text-navy md:text-2xl">
                {caseItem.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-600 md:text-base">
                {caseItem.category} · {caseItem.patientLabel}. Drag the slider to
                compare illustrative before and after frames.
              </DialogDescription>
            </DialogHeader>

            <BeforeAfterSlider
              key={caseItem.id}
              beforeSrc={caseItem.beforeSrc}
              afterSrc={caseItem.afterSrc}
              beforeAlt={`Illustrative before image for ${caseItem.title}`}
              afterAlt={`Illustrative after image for ${caseItem.title}`}
              title={caseItem.title}
              description={caseItem.description}
              category={caseItem.category}
              showCaption={false}
              faceFramed
              iconHandle
              demonstrationLabel="Illustrative"
              aspectClassName="aspect-[5/4] sm:aspect-[4/3]"
              className="mt-2 border-sky-200/80 shadow-none"
              priority
              sizes="(max-width: 768px) 96vw, 56rem"
            />

            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {caseItem.description}
            </p>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
