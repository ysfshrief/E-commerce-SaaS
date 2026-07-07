"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { HeroSliderProps, HeroSlide } from "@/types";
import type { SectionComponentProps } from "./registry";
import { t, cn } from "@/lib/utils";

export function HeroSlider({ props, locale }: SectionComponentProps) {
  const { slides = [], autoplayMs = 6000 } = props as unknown as HeroSliderProps;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(() => setActive((a: number) => (a + 1) % slides.length), autoplayMs);
    return () => clearInterval(id);
  }, [slides.length, autoplayMs]);

  if (!slides.length) return null;

  return (
    <section aria-label="hero" className="relative h-[52vh] min-h-[340px] w-full overflow-hidden sm:h-[68vh]">
      {slides.map((slide: HeroSlide, i: number) => (
        <div
          key={i}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            i === active ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          <Image
            src={slide.imageUrl}
            alt={t(slide.heading, locale)}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black" style={{ opacity: slide.overlay ?? 0.35 }} />
          <div className="container-store relative z-10 flex h-full flex-col items-start justify-center gap-4 text-white">
            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
              {t(slide.heading, locale)}
            </h2>
            <p className="max-w-xl text-sm text-white/85 sm:text-lg">{t(slide.subheading, locale)}</p>
            {slide.cta && (
              <Link
                href={slide.cta.href}
                className="mt-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                {t(slide.cta.label, locale)}
              </Link>
            )}
          </div>
        </div>
      ))}
      {slides.length > 1 && (
        <div className="absolute bottom-4 start-1/2 z-10 flex -translate-x-1/2 gap-2 rtl:translate-x-1/2">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={`slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={cn("h-2 rounded-full transition-all", i === active ? "w-6 bg-white" : "w-2 bg-white/50")}
            />
          ))}
        </div>
      )}
    </section>
  );
}
