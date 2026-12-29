import type { KeakProduct, ProductSwitcherItem } from "@nexusai/ui-kit/keak-brand";

/** Destinations for the kit ProductSwitcher (spec §3.7). Owned by NexusAI, not the kit. */
export const KEAK_PRODUCT_LINKS: ProductSwitcherItem[] = [
  { product: "optimize", href: "https://www.keak.ai" },
  { product: "inference", href: "https://kumarsumit68439-code.com" },
  { product: "nexusai", href: "https://nexusai.online" },
];

export const KEAK_ACTIVE_PRODUCT: KeakProduct = "nexusai";
