import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";

type DoctorCardProps = {
  name: string;
  role: string;
  specialty: string;
  href: string;
  initials: string;
  className?: string;
};

export function DoctorCard({
  name,
  role,
  specialty,
  href,
  initials,
  className,
}: DoctorCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-sky-200/80 bg-[linear-gradient(165deg,#ffffff_0%,#f5faff_55%,#ffffff_100%)] p-5 shadow-[0_16px_40px_rgb(15_39_66/0.07)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_rgb(11_79_138/0.14)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-white font-heading text-sm font-bold tracking-tight text-navy shadow-[0_10px_24px_rgb(15_39_66/0.12)] ring-4 ring-white"
          aria-hidden
        >
          {initials}
        </div>
        <Badge
          variant="secondary"
          className="rounded-full border border-sky-200/90 bg-white px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.08em] text-primary uppercase"
        >
          {specialty}
        </Badge>
      </div>

      <div className="mt-4 space-y-1.5">
        <h3 className="font-heading text-[1.08rem] leading-snug font-bold tracking-tight text-navy">
          {name}
        </h3>
        <p className="text-sm text-slate-600">{role}</p>
        <p className="text-small text-slate-500">
          Credentials shown only after clinic verification.
        </p>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
        <Button
          variant="outline"
          size="sm"
          className="h-9 rounded-full border-sky-200/90 bg-white text-[0.75rem] font-semibold text-navy hover:border-primary/35 hover:bg-sky-50 hover:text-primary"
          render={<Link href={href} />}
        >
          Profile
        </Button>
        <Button
          size="sm"
          className="h-9 rounded-full text-[0.75rem] font-semibold shadow-[0_10px_22px_rgb(11_79_138/0.22)]"
          render={<Link href={routes.bookAppointment} />}
        >
          <CalendarDays className="size-3.5" aria-hidden />
          Book
        </Button>
      </div>
    </article>
  );
}
