import { siteConfig } from "@/lib/site-config"

/** Shared contact deep links, so the floating launcher and page buttons can't drift apart. */
export const VIBER_URL = `viber://chat?number=${encodeURIComponent(siteConfig.phone)}`
