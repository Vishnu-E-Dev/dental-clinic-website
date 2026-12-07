/** sessionStorage key — first site visit in this browser tab/session */
export const SITE_LOADER_SEEN_KEY = "dc-site-loader-seen";

/** @deprecated alias kept for older sessions */
export const HOME_LOADER_SEEN_KEY = SITE_LOADER_SEEN_KEY;

/** Critical CSS inlined in <head> so the cover paints before navbar (no FOUC). */
export const SITE_LOADER_BOOT_STYLE = `
.dc-boot-loader{display:none;position:fixed;inset:0;z-index:99999;background:radial-gradient(circle,#d0e9fa,#f1f9ff)}
html.dc-show-site-loader .dc-boot-loader{display:block !important;pointer-events:auto}
html.dc-boot-ready .dc-boot-loader{display:none !important}
html.dc-show-site-loader,html.dc-show-site-loader body{overflow:hidden !important}
`.trim();

/**
 * Inline boot script: runs before first paint.
 * Shows a full-screen cover on the first visit to any page in this session.
 */
export const SITE_LOADER_BOOT_SCRIPT = `(function(){try{var path=location.pathname||"";if(path.indexOf("/admin")===0){document.documentElement.classList.add("dc-boot-ready");return;}var seen=sessionStorage.getItem(${JSON.stringify(SITE_LOADER_SEEN_KEY)})==="1";if(!seen){document.documentElement.classList.add("dc-show-site-loader");}else{document.documentElement.classList.add("dc-boot-ready");}}catch(e){document.documentElement.classList.add("dc-boot-ready");}})();`;

/** @deprecated */
export const HOME_LOADER_BOOT_SCRIPT = SITE_LOADER_BOOT_SCRIPT;
