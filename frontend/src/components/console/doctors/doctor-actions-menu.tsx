"use client";
"use no memo";

import { Eye, Pencil, Power, Trash2 } from "lucide-react";
import {
  ConsoleRowActionsMenu,
  RowMenuButton,
  RowMenuDivider,
  RowMenuLink,
} from "@/components/console/console-row-actions-menu";
import { consoleRoutes } from "@/config/console-routes";
import type { ConsoleDoctor } from "@/types/console-doctor";

type DoctorActionsMenuProps = {
  doctor: ConsoleDoctor;
  onToggleActive: (doctor: ConsoleDoctor) => void;
  onDelete: (doctor: ConsoleDoctor) => void;
  align?: "left" | "right";
  menuOpensUp?: boolean;
};

export function DoctorActionsMenu({
  doctor,
  onToggleActive,
  onDelete,
  align = "right",
  menuOpensUp,
}: DoctorActionsMenuProps) {
  return (
    <ConsoleRowActionsMenu
      ariaLabel={`Actions for ${doctor.name}`}
      align={align}
      menuOpensUp={menuOpensUp}
      estimatedHeight={188}
    >
      <RowMenuLink
        href={consoleRoutes.doctorDetail(doctor.id)}
        icon={Eye}
        label="View Details"
      />
      <RowMenuLink
        href={consoleRoutes.doctorEdit(doctor.id)}
        icon={Pencil}
        label="Edit Doctor"
      />
      <RowMenuButton
        icon={Power}
        label={doctor.isActive ? "Deactivate" : "Activate"}
        onClick={() => onToggleActive(doctor)}
      />
      <RowMenuDivider />
      <RowMenuButton
        icon={Trash2}
        label="Delete Doctor"
        tone="destructive"
        onClick={() => onDelete(doctor)}
      />
    </ConsoleRowActionsMenu>
  );
}
