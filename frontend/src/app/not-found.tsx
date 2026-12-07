import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-caption font-medium tracking-[0.08em] text-secondary-foreground uppercase">
        404
      </p>
      <h1 className="text-h2 mt-3">Page not found</h1>
      <p className="text-body-lg mt-3 max-w-lg text-muted-foreground">
        The page you requested is unavailable or the link may be incorrect.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button render={<Link href={routes.home} />}>Back to Home</Button>
        <Button variant="outline" render={<Link href={routes.contactUs} />}>
          Contact Us
        </Button>
      </div>
    </Container>
  );
}
