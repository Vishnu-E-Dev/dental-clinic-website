"use client";

import {
  Archive,
  CalendarPlus,
  Eye,
  History,
  Pencil,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  ConsoleRowActionsMenu,
  RowMenuButton,
  RowMenuDivider,
  RowMenuLink,
} from "@/components/console/console-row-actions-menu";
import { consoleRoutes } from "@/config/console-routes";
import { usePatientsListUi } from "@/stores/patientsUI.store";
import type { ConsolePatient } from "@/types/console-patient";

type PatientActionsMenuProps = {
  patient: ConsolePatient;
  onArchive: (patient: ConsolePatient) => void;
  onRestore: (patient: ConsolePatient) => void;
  onDelete: (patient: ConsolePatient) => void;
  menuOpensUp?: boolean;
};

export function PatientActionsMenu({
  patient,
  onArchive,
  onRestore,
  onDelete,
  menuOpensUp,
}: PatientActionsMenuProps) {
  const { openEditForm } = usePatientsListUi();

  return (
    <ConsoleRowActionsMenu
      ariaLabel={`Actions for ${patient.fullName}`}
      menuOpensUp={menuOpensUp}
      estimatedHeight={248}
    >
      <RowMenuLink
        href={consoleRoutes.patientDetail(patient.id)}
        icon={Eye}
        label="View patient"
      />
      <RowMenuButton
        icon={Pencil}
        label="Edit patient"
        onClick={() => openEditForm(patient.id)}
      />
      <RowMenuLink
        href={`${consoleRoutes.appointmentsAdd}?patientId=${patient.id}`}
        icon={CalendarPlus}
        label="Book appointment"
      />
      <RowMenuLink
        href={`${consoleRoutes.patientDetail(patient.id)}#history`}
        icon={History}
        label="Appointment history"
      />
      <RowMenuDivider />
      {!patient.archived ? (
        <RowMenuButton
          icon={Archive}
          label="Archive patient"
          tone="warning"
          onClick={() => onArchive(patient)}
        />
      ) : (
        <>
          <RowMenuButton
            icon={RotateCcw}
            label="Restore patient"
            onClick={() => onRestore(patient)}
          />
          <RowMenuButton
            icon={Trash2}
            label="Delete permanently"
            tone="destructive"
            onClick={() => onDelete(patient)}
          />
        </>
      )}
    </ConsoleRowActionsMenu>
  );
}
