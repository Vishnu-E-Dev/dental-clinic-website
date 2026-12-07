"use client";

import { Eye, MessageSquare, Trash2 } from "lucide-react";
import {
  ConsoleRowActionsMenu,
  RowMenuButton,
  RowMenuDivider,
} from "@/components/console/console-row-actions-menu";
import {
  ENQUIRY_STATUSES,
  ENQUIRY_STATUS_LABELS,
  type ConsoleEnquiry,
  type EnquiryStatus,
} from "@/types/console-enquiry";

type EnquiryActionsMenuProps = {
  enquiry: ConsoleEnquiry;
  menuOpensUp?: boolean;
  onView: (enquiry: ConsoleEnquiry) => void;
  onReply: (enquiry: ConsoleEnquiry) => void;
  onStatus: (enquiry: ConsoleEnquiry, status: EnquiryStatus) => void;
  onDelete: (enquiry: ConsoleEnquiry) => void;
};

export function EnquiryActionsMenu({
  enquiry,
  menuOpensUp,
  onView,
  onReply,
  onStatus,
  onDelete,
}: EnquiryActionsMenuProps) {
  return (
    <ConsoleRowActionsMenu
      ariaLabel={`Actions for ${enquiry.referenceId}`}
      menuOpensUp={menuOpensUp}
      estimatedHeight={320}
      widthClassName="w-52"
    >
      <RowMenuButton
        icon={Eye}
        label="View details"
        onClick={() => onView(enquiry)}
      />
      <RowMenuButton
        icon={MessageSquare}
        label="Reply"
        onClick={() => onReply(enquiry)}
      />
      <RowMenuDivider />
      {ENQUIRY_STATUSES.filter((status) => status !== enquiry.status).map(
        (status) => (
          <RowMenuButton
            key={status}
            label={`Mark ${ENQUIRY_STATUS_LABELS[status]}`}
            onClick={() => onStatus(enquiry, status)}
          />
        ),
      )}
      <RowMenuDivider />
      <RowMenuButton
        icon={Trash2}
        label="Delete enquiry"
        tone="destructive"
        onClick={() => onDelete(enquiry)}
      />
    </ConsoleRowActionsMenu>
  );
}
