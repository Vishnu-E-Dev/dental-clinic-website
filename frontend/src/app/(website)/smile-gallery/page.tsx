import type { Metadata } from "next";
import { SmileGalleryPage } from "@/components/sections/smile-gallery/smile-gallery-page";

export const metadata: Metadata = {
  title: "Smile Gallery",
  description:
    "Explore illustrative before-and-after smile transformations with interactive comparison sliders. Demonstration imagery only — replace with consent-approved photographs before launch.",
};

export default function Page() {
  return <SmileGalleryPage />;
}
