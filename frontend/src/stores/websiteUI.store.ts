"use client";

import { create } from "zustand";

type WebsiteUIState = {
  mobileNavOpen: boolean;
  galleryLightboxId: string | null;
  popupId: string | null;
  setMobileNavOpen: (open: boolean) => void;
  toggleMobileNav: () => void;
  setGalleryLightboxId: (id: string | null) => void;
  setPopupId: (id: string | null) => void;
  reset: () => void;
};

export const useWebsiteUIStore = create<WebsiteUIState>((set) => ({
  mobileNavOpen: false,
  galleryLightboxId: null,
  popupId: null,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
  setGalleryLightboxId: (id) => set({ galleryLightboxId: id }),
  setPopupId: (id) => set({ popupId: id }),
  reset: () =>
    set({
      mobileNavOpen: false,
      galleryLightboxId: null,
      popupId: null,
    }),
}));

export function useWebsiteNavUi() {
  const mobileNavOpen = useWebsiteUIStore((s) => s.mobileNavOpen);
  const setMobileNavOpen = useWebsiteUIStore((s) => s.setMobileNavOpen);
  const toggleMobileNav = useWebsiteUIStore((s) => s.toggleMobileNav);
  return { mobileNavOpen, setMobileNavOpen, toggleMobileNav };
}
