"use client";

import { useState } from "react";
import { DEVELOPER } from "@/config/developer";

/**
 * The Joe Industries credit band rendered at the bottom of the store footer
 * (and reusable in the admin dashboard footer). Falls back gracefully to
 * text-only if the logo file hasn't been copied into /public yet.
 */
export function DeveloperCredit({ locale }: { locale: "ar" | "en" }) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="flex items-center justify-center gap-2.5 py-3 text-xs text-muted-foreground">
      <span>{DEVELOPER.creditLabel[locale]}:</span>
      <span className="font-semibold text-foreground">{DEVELOPER.name}</span>
      {!logoFailed && (
        <>
          <span aria-hidden className="h-3.5 w-px bg-border" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={DEVELOPER.logoPath}
            alt={DEVELOPER.brand}
            onError={() => setLogoFailed(true)}
            draggable={false}
            className="h-4 w-auto select-none object-contain opacity-90 dark:invert"
          />
        </>
      )}
    </div>
  );
}
