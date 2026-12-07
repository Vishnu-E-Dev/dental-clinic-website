export function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  // Hash deep-links are handled by in-page scrolling; do not mark every sibling active.
  if (href.includes("#")) {
    return false;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isGroupActive(
  pathname: string,
  hrefs: string[],
): boolean {
  return hrefs.some((href) => isRouteActive(pathname, href));
}
