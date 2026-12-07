export type NavLinkItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroupItem = {
  id: string;
  label: string;
  href?: string;
  children: NavLinkItem[];
  mega?: boolean;
};

export type PrimaryNavItem = NavLinkItem | NavGroupItem;

export function isNavGroup(item: PrimaryNavItem): item is NavGroupItem {
  return "children" in item;
}
