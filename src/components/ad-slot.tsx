import Script from "next/script";
import { site } from "@/lib/site";

interface AdSlotProps {
  /** Optional AdSense ad unit slot id. Defaults to NEXT_PUBLIC_ADSENSE_SLOT. */
  slot?: string;
  className?: string;
}

/**
 * Display-ad placeholder. Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT
 * (and a slot id) are configured, so the site stays clean before approval.
 */
export function AdSlot({ slot, className = "" }: AdSlotProps) {
  const client = site.ads.client;
  const unit = slot || site.ads.slot;
  if (!client || !unit) return null;

  const id = `adsense-${unit}`;

  return (
    <aside className={`no-print my-10 ${className}`} aria-label="Advertisement">
      <p className="mb-1.5 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-ink/35">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={unit}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <Script id={id} strategy="afterInteractive">
        {`(adsbygoogle = window.adsbygoogle || []).push({});`}
      </Script>
    </aside>
  );
}
