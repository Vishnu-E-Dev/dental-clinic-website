"use client";
"use no memo";

import { Eye, Pencil, Trash2 } from "lucide-react";
import {
  ConsoleRowActionsMenu,
  RowMenuButton,
  RowMenuDivider,
  RowMenuLink,
} from "@/components/console/console-row-actions-menu";
import { consoleRoutes } from "@/config/console-routes";
import type { ConsoleBlog } from "@/types/console-blog";

type BlogActionsMenuProps = {
  blog: ConsoleBlog;
  onPreview: (blog: ConsoleBlog) => void;
  onDelete: (blog: ConsoleBlog) => void;
  align?: "left" | "right";
  menuOpensUp?: boolean;
};

export function BlogActionsMenu({
  blog,
  onPreview,
  onDelete,
  align = "right",
  menuOpensUp,
}: BlogActionsMenuProps) {
  return (
    <ConsoleRowActionsMenu
      ariaLabel={`Actions for ${blog.title}`}
      align={align}
      menuOpensUp={menuOpensUp}
      estimatedHeight={168}
    >
      <RowMenuButton
        icon={Eye}
        label="Preview"
        onClick={() => onPreview(blog)}
      />
      <RowMenuLink
        href={consoleRoutes.blogEdit(blog.id)}
        icon={Pencil}
        label="Edit blog"
      />
      <RowMenuDivider />
      <RowMenuButton
        icon={Trash2}
        label="Delete blog"
        tone="destructive"
        onClick={() => onDelete(blog)}
      />
    </ConsoleRowActionsMenu>
  );
}
