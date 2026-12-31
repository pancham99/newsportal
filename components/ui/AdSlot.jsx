import AdBanner from "../AdBanner";
import { ADSENSE_SLOT } from "../../config/site";

/** Labelled AdSense unit. The space is reserved up front so ads don't shift content. */
export default function AdSlot({ format = "auto", className = "" }) {
  return (
    <aside aria-label="विज्ञापन" className={`card min-w-0 overflow-hidden p-2 ${className}`}>
      <p className="mb-1 text-center text-[11px] uppercase tracking-wider text-gray-400">विज्ञापन</p>
      <AdBanner adSlot={ADSENSE_SLOT} adFormat={format} />
    </aside>
  );
}
