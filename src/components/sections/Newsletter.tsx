"use client";

import { useState } from "react";
import { db } from "@/lib/firebase/client";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import type { NewsletterProps } from "@/types";
import type { SectionComponentProps } from "./registry";
import { t } from "@/lib/utils";

export function Newsletter({ props, locale }: SectionComponentProps) {
  const { heading, subheading } = props as unknown as NewsletterProps;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function subscribe() {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setState("error");
    setState("busy");
    try {
      await addDoc(collection(db, "newsletter"), { email, locale, createdAt: serverTimestamp() });
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="container-store py-12">
      <div className="rounded-xl bg-secondary px-6 py-10 text-center">
        <h2 className="text-2xl font-bold">{t(heading, locale)}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{t(subheading, locale)}</p>
        {state === "done" ? (
          <p className="mt-5 font-medium text-success">
            {locale === "ar" ? "تم الاشتراك بنجاح 🎉" : "Subscribed successfully 🎉"}
          </p>
        ) : (
          <div className="mx-auto mt-5 flex max-w-md gap-2">
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
              placeholder={locale === "ar" ? "بريدك الإلكتروني" : "Your email address"}
              className="w-full rounded border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent"
            />
            <button
              onClick={subscribe}
              disabled={state === "busy"}
              className="shrink-0 rounded bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {locale === "ar" ? "اشترك" : "Subscribe"}
            </button>
          </div>
        )}
        {state === "error" && (
          <p className="mt-3 text-sm text-destructive">
            {locale === "ar" ? "برجاء إدخال بريد صحيح والمحاولة مرة أخرى" : "Enter a valid email and try again"}
          </p>
        )}
      </div>
    </section>
  );
}
