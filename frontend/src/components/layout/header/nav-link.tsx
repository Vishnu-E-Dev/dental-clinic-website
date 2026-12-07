"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { isRouteActive } from "@/lib/navigation";
import { navItemClassName } from "@/components/layout/header/nav-styles";

type NavLinkProps = {
  href: string;
  label: string;
  pathname: string;
  onNavigate?: () => void;
  className?: string;
};

export function NavLink({
  href,
  label,
  pathname,
  onNavigate,
  className,
}: NavLinkProps) {
  const active = isRouteActive(pathname, href);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        navItemClassName,
        "hover:text-primary",
        active && "is-active text-primary",
        className,
      )}
    >
      {label}
    </Link>
  );
}
