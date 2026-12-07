import Link from "next/link";
import { PageBanner } from "@/components/common/page-banner";
import { SectionWrapper } from "@/components/common/section-wrapper";
import { AppointmentCta } from "@/components/cards/appointment-cta";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";

type PagePlaceholderProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function PagePlaceholder({
  title,
  description,
  eyebrow = "DentalCare Clinic",
}: PagePlaceholderProps) {
  return (
    <>
      <PageBanner
        eyebrow={eyebrow}
        title={title}
        description={description}
        actions={
          <>
            <AppointmentCta />
            <Button variant="outline" render={<Link href={routes.contactUs} />}>
              Contact Us
            </Button>
          </>
        }
      />
      <SectionWrapper>
        <div className="max-w-3xl space-y-4 rounded-lg border border-dashed border-border bg-card p-6 md:p-8">
          <h2 className="text-h4">Page foundation ready</h2>
          <p className="text-body text-muted-foreground">
            This route is reserved for full page development in a later phase.
            Navigation, layout and reusable components are already connected.
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
