"use client";

import { WealthAssessment } from "@/lib/wealth-assessment/wealth-assessment";

/**
 * The live V34 host mounts the accepted anonymous Wealth Compass surface.
 * The surrounding V34 frame owns navigation, layout and the host boundary.
 */
export function WealthLiveAssessment({ locale }: { locale: "zh" | "en" }) {
  return <WealthAssessment locale={locale} />;
}
