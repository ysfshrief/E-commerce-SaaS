import "server-only";
import { unstable_cache, revalidateTag } from "next/cache";
import { adminDb } from "@/lib/firebase/admin";
import { DEFAULT_SETTINGS } from "./defaults";
import type { SiteSettings, SettingsDocId } from "@/types";

const SETTINGS_TAG = "site-settings";

/**
 * Reads the whole settings bundle from Firestore with a deep-merge over
 * defaults, cached across requests. The dashboard calls
 * `revalidateSettings()` after any save, so changes go live instantly
 * WITHOUT a redeploy — this is what makes colors/fonts/name editable
 * from the admin with zero rebuilds.
 */
export const getSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const snap = await adminDb.collection("settings").get();
    const fromDb: Partial<Record<SettingsDocId, unknown>> = {};
    snap.forEach((doc) => {
      fromDb[doc.id as SettingsDocId] = doc.data();
    });
    return deepMerge(DEFAULT_SETTINGS, fromDb as Partial<SiteSettings>);
  },
  ["site-settings"],
  { tags: [SETTINGS_TAG], revalidate: 300 }
);

export async function revalidateSettings() {
  revalidateTag(SETTINGS_TAG);
}

function deepMerge<T>(base: T, patch: Partial<T>): T {
  if (patch === undefined || patch === null) return base;
  if (Array.isArray(base) || Array.isArray(patch)) return (patch as T) ?? base;
  if (typeof base === "object" && base && typeof patch === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(patch as Record<string, unknown>)) {
      const bv = (base as Record<string, unknown>)[k];
      out[k] =
        bv && typeof bv === "object" && !Array.isArray(bv) &&
        v && typeof v === "object" && !Array.isArray(v)
          ? deepMerge(bv, v)
          : v;
    }
    return out as T;
  }
  return (patch as T) ?? base;
}
