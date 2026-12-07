"use client";

import {
  Ban,
  CalendarClock,
  CheckCircle2,
  Eye,
  Pencil,
  Trash2,
  UserX,
} from "lucide-react";
import {
  ConsoleRowActionsMenu,
  RowMenuButton,
  RowMenuDivider,
} from "@/components/console/console-row-actions-menu";
import type { ConsoleAppointment } from "@/types/console-appointment";

type AppointmentActionsMenuProps = {
  appointment: ConsoleAppointment;
  onView: (apt: ConsoleAppointment) => void;
  onEdit: (apt: ConsoleAppointment) => void;
  onConfirm: (apt: ConsoleAppointment) => void;
  onReschedule: (apt: ConsoleAppointment) => void;
  onComplete: (apt: ConsoleAppointment) => void;
  onNoShow: (apt: ConsoleAppointment) => void;
  onCancel: (apt: ConsoleAppointment) => void;
  onDelete: (apt: ConsoleAppointment) => void;
  menuOpensUp?: boolean;
};

export function AppointmentActionsMenu({
  appointment,
  onView,
  onEdit,
  onConfirm,
  onReschedule,
  onComplete,
  onNoShow,
  onCancel,
  onDelete,
  menuOpensUp,
}: AppointmentActionsMenuProps) {
  return (
    <ConsoleRowActionsMenu
      ariaLabel={`Actions for ${appointment.referenceId}`}
      menuOpensUp={menuOpensUp}
      estimatedHeight={320}
      widthClassName="w-52"
    >
      <RowMenuButton
        icon={Eye}
        label="View appointment"
        onClick={() => onView(appointment)}
      />
      <RowMenuButton
        icon={Pencil}
        label="Edit appointment"
        onClick={() => onEdit(appointment)}
      />
      {appointment.status === "pending" ? (
        <RowMenuButton
          icon={CheckCircle2}
          label="Confirm appointment"
          onClick={() => onConfirm(appointment)}
        />
      ) : null}
      <RowMenuButton
        icon={CalendarClock}
        label="Reschedule"
        onClick={() => onReschedule(appointment)}
      />
      {!["completed", "cancelled"].includes(appointment.status) ? (
        <RowMenuButton
          icon={CheckCircle2}
          label="Mark as completed"
          onClick={() => onComplete(appointment)}
        />
      ) : null}
      {!["no_show", "cancelled", "completed"].includes(appointment.status) ? (
        <RowMenuButton
          icon={UserX}
          label="Mark as no show"
          onClick={() => onNoShow(appointment)}
        />
      ) : null}
      {appointment.status !== "cancelled" ? (
        <RowMenuButton
          icon={Ban}
          label="Cancel appointment"
          tone="warning"
          onClick={() => onCancel(appointment)}
        />
      ) : null}
      <RowMenuDivider />
      <RowMenuButton
        icon={Trash2}
        label="Delete record"
        tone="destructive"
        onClick={() => onDelete(appointment)}
      />
    </ConsoleRowActionsMenu>
  );
}
