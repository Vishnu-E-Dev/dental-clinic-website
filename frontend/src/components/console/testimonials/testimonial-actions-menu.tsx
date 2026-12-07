"use client";
"use no memo";

import { CheckCircle2, Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import {
  ConsoleRowActionsMenu,
  RowMenuButton,
  RowMenuDivider,
  RowMenuLink,
} from "@/components/console/console-row-actions-menu";
import { consoleRoutes } from "@/config/console-routes";
import type { ConsoleTestimonial } from "@/types/console-testimonial";

type TestimonialActionsMenuProps = {
  testimonial: ConsoleTestimonial;
  onPreview: (item: ConsoleTestimonial) => void;
  onApprove: (item: ConsoleTestimonial) => void;
  onHide: (item: ConsoleTestimonial) => void;
  onDelete: (item: ConsoleTestimonial) => void;
};

export function TestimonialActionsMenu({
  testimonial,
  onPreview,
  onApprove,
  onHide,
  onDelete,
}: TestimonialActionsMenuProps) {
  return (
    <ConsoleRowActionsMenu
      ariaLabel={`Actions for ${testimonial.patientName}`}
      estimatedHeight={220}
    >
      <RowMenuButton
        icon={Eye}
        label="Preview"
        onClick={() => onPreview(testimonial)}
      />
      <RowMenuLink
        href={consoleRoutes.testimonialEdit(testimonial.id)}
        icon={Pencil}
        label="Edit testimonial"
      />
      {testimonial.status !== "published" ? (
        <RowMenuButton
          icon={CheckCircle2}
          label="Approve / publish"
          onClick={() => onApprove(testimonial)}
        />
      ) : null}
      {testimonial.status !== "hidden" ? (
        <RowMenuButton
          icon={EyeOff}
          label="Hide"
          onClick={() => onHide(testimonial)}
        />
      ) : null}
      <RowMenuDivider />
      <RowMenuButton
        icon={Trash2}
        label="Delete testimonial"
        tone="destructive"
        onClick={() => onDelete(testimonial)}
      />
    </ConsoleRowActionsMenu>
  );
}
