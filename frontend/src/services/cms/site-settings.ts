import { unstable_noStore as noStore } from "next/cache";
import { brandConfig } from "@/config/brand";
import { fetchBackendJson } from "@/lib/backend-api";

type BackendSiteSettings = {
  clinicName?: string;
  name?: string;
  shortName?: string;
  tagline?: string;
  description?: string;
  contactVerified?: boolean;
  phoneDisplay?: string;
  phoneHref?: string;
  whatsappDisplay?: string;
  whatsappHref?: string;
  emailDisplay?: string;
  emailHref?: string;
  addressLine1?: string;
  addressLine2?: string;
  mapsHref?: string;
  hoursDisplay?: string;
  hoursNote?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  contact?: Partial<(typeof brandConfig)["contact"]>;
  hours?: Partial<(typeof brandConfig)["hours"]>;
  social?: Partial<(typeof brandConfig)["social"]>;
};

function normalizeSiteSettings(data: unknown) {
  if (!data || typeof data !== "object") return null;

  const settings = (
    "data" in data && data.data && typeof data.data === "object"
      ? data.data
      : data
  ) as BackendSiteSettings;

  const clinicName = settings.clinicName || settings.name;
  if (!clinicName && !settings.shortName && !settings.tagline) {
    return null;
  }

  return {
    ...brandConfig,
    name: clinicName || brandConfig.name,
    shortName: settings.shortName || brandConfig.shortName,
    tagline: settings.tagline || brandConfig.tagline,
    description: settings.description || brandConfig.description,
    contactVerified: Boolean(
      settings.contactVerified ?? brandConfig.contactVerified,
    ),
    contact: {
      ...brandConfig.contact,
      ...settings.contact,
      phoneDisplay:
        settings.phoneDisplay ||
        settings.contact?.phoneDisplay ||
        brandConfig.contact.phoneDisplay,
      phoneHref:
        settings.phoneHref ||
        settings.contact?.phoneHref ||
        brandConfig.contact.phoneHref,
      whatsappDisplay:
        settings.whatsappDisplay ||
        settings.contact?.whatsappDisplay ||
        brandConfig.contact.whatsappDisplay,
      whatsappHref:
        settings.whatsappHref ||
        settings.contact?.whatsappHref ||
        brandConfig.contact.whatsappHref,
      emailDisplay:
        settings.emailDisplay ||
        settings.contact?.emailDisplay ||
        brandConfig.contact.emailDisplay,
      emailHref:
        settings.emailHref ||
        settings.contact?.emailHref ||
        brandConfig.contact.emailHref,
      addressLine1:
        settings.addressLine1 ||
        settings.contact?.addressLine1 ||
        brandConfig.contact.addressLine1,
      addressLine2:
        settings.addressLine2 ||
        settings.contact?.addressLine2 ||
        brandConfig.contact.addressLine2,
      mapsHref:
        settings.mapsHref ||
        settings.contact?.mapsHref ||
        brandConfig.contact.mapsHref,
    },
    hours: {
      display:
        settings.hoursDisplay ||
        settings.hours?.display ||
        brandConfig.hours.display,
      note:
        settings.hoursNote || settings.hours?.note || brandConfig.hours.note,
    },
    social: {
      instagram:
        settings.instagram ||
        settings.social?.instagram ||
        brandConfig.social.instagram,
      facebook:
        settings.facebook ||
        settings.social?.facebook ||
        brandConfig.social.facebook,
      youtube:
        settings.youtube ||
        settings.social?.youtube ||
        brandConfig.social.youtube,
    },
  };
}

export async function getSiteSettings() {
  noStore();
  const remote = await fetchBackendJson<unknown>("/site-settings");
  return normalizeSiteSettings(remote) ?? brandConfig;
}
