import Image from "next/image";
import Link from "next/link";
import type { BannerProps } from "@/types";
import type { SectionComponentProps } from "./registry";
import { t, cn } from "@/lib/utils";

export function Banner({ props, locale }: SectionComponentProps) {
  const { imageUrl, href, heading, fullWidth } = props as unknown as BannerProps;
  if (!imageUrl) return null;

  const img = (
    <div className={cn("relative overflow-hidden", fullWidth ? "aspect-[3/1]" : "aspect-[4/1] rounded-lg")}>
      <Image src={imageUrl} alt={heading ? t(heading, locale) : "banner"} fill sizes="100vw" className="object-cover" />
      {heading && (
        <div className="absolute inset-0 flex items-center bg-black/25 px-8">
          <h2 className="text-2xl font-bold text-white sm:text-4xl">{t(heading, locale)}</h2>
        </div>
      )}
    </div>
  );

  return (
    <section className={cn("py-8", !fullWidth && "container-store")}>
      {href ? <Link href={href}>{img}</Link> : img}
    </section>
  );
}
