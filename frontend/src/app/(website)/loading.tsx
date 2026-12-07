/**
 * Keeps main filled while the route streams so the footer
 * does not jump to the top of the viewport on refresh.
 */
export default function WebsiteLoading() {
  return (
    <div
      className="min-h-[calc(100dvh-var(--header-total-h))] flex-1 bg-background"
      aria-hidden
    />
  );
}
