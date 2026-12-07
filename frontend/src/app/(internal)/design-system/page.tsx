import {
  CalendarDays,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { BrandLogo } from "@/components/common/brand-logo";
import { EmptyState } from "@/components/common/empty-state";
import { FaqAccordion } from "@/components/common/faq-accordion";
import { SectionHeading } from "@/components/common/section-heading";
import { BlogCard } from "@/components/cards/blog-card";
import { DoctorCard } from "@/components/cards/doctor-card";
import { SmileGalleryCard } from "@/components/cards/smile-gallery-card";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { TreatmentCard } from "@/components/cards/treatment-card";
import { Container } from "@/components/layout/container";
import { Spinner } from "@/components/ui/spinner";
import {
  demoBlogPosts,
  demoDoctors,
  demoFaqs,
  demoSmileCases,
  demoTestimonials,
} from "@/data/demo-content";
import { treatments } from "@/data/treatments";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { brandConfig } from "@/config/brand";
import { designTokens } from "@/config/design-tokens";
import { FormDemo } from "./_components/form-demo";
import { MotionDemo } from "./_components/motion-demo";

const palette = [
  { name: "Primary Blue", value: designTokens.colors.primary, swatch: "bg-primary" },
  {
    name: "Secondary Blue",
    value: designTokens.colors.secondary,
    swatch: "bg-[var(--dc-secondary)]",
  },
  { name: "Accent Blue", value: designTokens.colors.accent, swatch: "bg-accent" },
  { name: "Dark Navy", value: designTokens.colors.navy, swatch: "bg-navy" },
  {
    name: "Light Blue",
    value: designTokens.colors.lightBlue,
    swatch: "bg-surface-blue border border-border",
  },
  {
    name: "Background",
    value: designTokens.colors.background,
    swatch: "bg-background border border-border",
  },
  {
    name: "Secondary BG",
    value: designTokens.colors.backgroundSecondary,
    swatch: "bg-surface-muted border border-border",
  },
  { name: "Primary Text", value: designTokens.colors.text, swatch: "bg-foreground" },
  {
    name: "Secondary Text",
    value: designTokens.colors.textSecondary,
    swatch: "bg-muted-foreground",
  },
  {
    name: "Border",
    value: designTokens.colors.border,
    swatch: "bg-[var(--dc-border)] border border-border",
  },
  { name: "Success", value: designTokens.colors.success, swatch: "bg-success" },
  { name: "Error", value: designTokens.colors.error, swatch: "bg-destructive" },
  { name: "Warning", value: designTokens.colors.warning, swatch: "bg-warning" },
] as const;

const typeSamples = [
  { className: "text-display", label: "Display · 64px" },
  { className: "text-h1", label: "H1 · 48px" },
  { className: "text-h2", label: "H2 · 40px" },
  { className: "text-h3", label: "H3 · 32px" },
  { className: "text-h4", label: "H4 · 24px" },
  { className: "text-h5", label: "H5 · 20px" },
  { className: "text-h6", label: "H6 · 18px" },
  { className: "text-body-lg", label: "Large body · 18px" },
  { className: "text-body", label: "Body · 16px" },
  { className: "text-small", label: "Small · 14px" },
  { className: "text-caption", label: "Caption · 12px" },
] as const;

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-4">
            <BrandLogo variant="lockup" priority />
            <Badge variant="secondary">Internal</Badge>
          </div>
          <p className="text-small text-muted-foreground">
            Design system preview · excluded from indexing
          </p>
        </Container>
      </header>

      <main>
        <section className="section-y border-b border-border bg-surface-blue">
          <Container className="space-y-4">
            <p className="text-caption font-medium tracking-[0.08em] text-secondary-foreground uppercase">
              DentalCare Clinic
            </p>
            <h1 className="text-display max-w-3xl">
              Global design system foundation
            </h1>
            <p className="text-body-lg max-w-2xl text-muted-foreground">
              Premium blue-and-white healthcare tokens, typography, spacing,
              layout rules, and component standards for consistent website
              development. Temporary branding: {brandConfig.tagline}
            </p>
          </Container>
        </section>

        <section className="section-y border-b border-border">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Brand"
              title="Temporary identity"
              description="Centralized in config — replace assets and copy without rewriting components."
            />
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Mark</CardTitle>
                  <CardDescription>App icon / favicon usage</CardDescription>
                </CardHeader>
                <CardContent>
                  <BrandLogo variant="mark" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Wordmark</CardTitle>
                  <CardDescription>Compact navigation usage</CardDescription>
                </CardHeader>
                <CardContent>
                  <BrandLogo variant="wordmark" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Lockup</CardTitle>
                  <CardDescription>Primary brand presentation</CardDescription>
                </CardHeader>
                <CardContent>
                  <BrandLogo variant="lockup" />
                </CardContent>
              </Card>
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border bg-surface-muted">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Color"
              title="Palette"
              description="White-dominant surfaces with strategic clinical blues."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {palette.map((color) => (
                <div
                  key={color.name}
                  className="overflow-hidden rounded-lg border border-border bg-card shadow-xs"
                >
                  <div className={`h-20 ${color.swatch}`} />
                  <div className="space-y-1 p-4">
                    <p className="text-small font-medium">{color.name}</p>
                    <p className="text-caption font-mono text-muted-foreground uppercase">
                      {color.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Typography"
              title="Type scale"
              description="Manrope for headings. Inter for body. Responsive clamp sizes."
            />
            <div className="space-y-6 rounded-lg border border-border bg-card p-6 shadow-xs md:p-8">
              {typeSamples.map((sample) => (
                <div key={sample.label} className="space-y-2">
                  <p className="text-caption text-muted-foreground">
                    {sample.label}
                  </p>
                  <p className={sample.className}>
                    Precision care for every smile
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border bg-surface-muted">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Spacing"
              title="8-point spacing system"
              description="Reusable tokens from 4px to 120px."
            />
            <div className="space-y-3">
              {designTokens.spacing.map((value) => (
                <div key={value} className="flex items-center gap-4">
                  <span className="text-caption w-16 font-mono text-muted-foreground">
                    {value}px
                  </span>
                  <div
                    className="h-3 rounded-sm bg-primary"
                    style={{ width: value }}
                    aria-hidden
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Layout"
              title="Container and grid"
              description="Max width 1280px · 12 / 8 / 4 columns · responsive padding."
            />
            <div className="grid-page">
              {Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-md bg-surface-blue py-6 text-center text-caption font-medium text-secondary-foreground"
                >
                  {index + 1}
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border bg-surface-muted">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Components"
              title="Buttons and actions"
              description="Primary height 44–48px with clear hover, focus, and disabled states."
            />
            <div className="flex flex-wrap gap-3">
              <Button>{brandConfig.cta.primary}</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Text button</Button>
              <Button variant="destructive">Destructive</Button>
              <Button size="icon" aria-label="Call clinic">
                <Phone />
              </Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Small</Button>
              <Button size="default">Default 44px</Button>
              <Button size="lg">Large 48px</Button>
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Forms"
              title="Form controls"
              description="Consistent input height, labels, validation, and helper text."
            />
            <FormDemo />
          </Container>
        </section>

        <section className="section-y border-b border-border bg-surface-muted">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Surfaces"
              title="Cards, badges, and feedback"
            />
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <Badge>Popular</Badge>
                  <CardTitle className="text-h5">Dental Implants</CardTitle>
                  <CardDescription>
                    Specialist-led implant planning with digital diagnostics.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-small text-muted-foreground">
                  Clean card surfaces use light borders and soft shadows.
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Learn more
                  </Button>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-h5">Badges</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Alert</Badge>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-h5">Loading</CardTitle>
                  <CardDescription>Skeleton placeholders</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                </CardContent>
              </Card>
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Icons"
              title="Lucide iconography"
              description="Consistent stroke icons for clinical trust cues."
            />
            <div className="flex flex-wrap gap-4">
              {[ShieldCheck, Stethoscope, CalendarDays, Phone, CheckCircle2].map(
                (Icon) => (
                  <div
                    key={Icon.displayName ?? Icon.name}
                    className="flex size-14 items-center justify-center rounded-lg border border-border bg-card text-primary shadow-xs"
                  >
                    <Icon className="size-6" aria-hidden />
                  </div>
                ),
              )}
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border bg-surface-muted">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Elevation"
              title="Radius and shadows"
              description="6 / 8 / 12 / 16 radius scale with subtle elevation only."
            />
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { label: "6px", className: "rounded-[6px]" },
                { label: "8px", className: "rounded-md" },
                { label: "12px", className: "rounded-lg" },
                { label: "16px", className: "rounded-xl" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`border border-border bg-card p-6 shadow-md ${item.className}`}
                >
                  <p className="text-small font-medium">{item.label}</p>
                  <p className="text-caption text-muted-foreground">
                    Soft shadow
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section-y border-b border-border">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Patterns"
              title="Accordion, breadcrumbs, divider"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/design-system">Design System</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Components</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <Separator />
            <Accordion defaultValue={["sterilization"]}>
              <AccordionItem value="sterilization">
                <AccordionTrigger>How do you ensure sterilization?</AccordionTrigger>
                <AccordionContent>
                  Protocols follow clinical safety standards with visible process
                  cues for patient confidence.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="booking">
                <AccordionTrigger>How do I book an appointment?</AccordionTrigger>
                <AccordionContent>
                  Use Book Appointment, call the clinic, or continue on WhatsApp
                  for faster confirmation.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Container>
        </section>

        <section className="section-y border-b border-border bg-surface-muted">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Clinic components"
              title="Cards and FAQ patterns"
              description="Demonstration content only — not published clinic claims."
            />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {treatments.slice(0, 3).map((treatment) => (
                <TreatmentCard
                  key={treatment.slug}
                  name={treatment.name}
                  description={treatment.shortDescription}
                  href={treatment.href}
                />
              ))}
              {demoDoctors.map((doctor) => (
                <DoctorCard key={doctor.href} {...doctor} />
              ))}
              {demoTestimonials.map((item) => (
                <TestimonialCard
                  key={item.attribution}
                  quote={item.quote}
                  attribution={item.attribution}
                  context={item.context}
                />
              ))}
              {demoBlogPosts.map((post) => (
                <BlogCard key={post.href} {...post} />
              ))}
              {demoSmileCases.map((item) => (
                <SmileGalleryCard key={item.title} {...item} />
              ))}
            </div>
            <FaqAccordion items={demoFaqs} defaultValue={["first-visit"]} />
            <div className="grid gap-6 md:grid-cols-2">
              <EmptyState
                title="No results yet"
                description="Filters and search will surface matching content here."
              />
              <div className="flex items-center justify-center rounded-lg border border-border bg-card p-10">
                <Spinner label="Loading preview" />
              </div>
            </div>
          </Container>
        </section>

        <section className="section-y">
          <Container className="space-y-8">
            <SectionHeading
              eyebrow="Motion"
              title="Animation standards"
              description="150–400ms interactions. Reduced-motion preferences respected."
            />
            <MotionDemo />
          </Container>
        </section>
      </main>
    </div>
  );
}
