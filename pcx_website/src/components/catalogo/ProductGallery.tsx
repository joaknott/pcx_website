"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/sanity/lib/image";

export default function ProductGallery({
  imagenes,
  nombre,
}: {
  imagenes: SanityImageSource[];
  nombre: string;
}) {
  const [actual, setActual] = useState(0);
  const total = imagenes.length;

  if (total === 0) return null;

  const ir = (i: number) => setActual((i + total) % total);

  return (
    <div
      className="space-y-3"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") ir(actual - 1);
        if (e.key === "ArrowRight") ir(actual + 1);
      }}
    >
      <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <Image
          key={actual}
          src={urlFor(imagenes[actual]).width(1200).height(900).fit("max").auto("format").url()}
          alt={`${nombre} - imagen ${actual + 1}`}
          fill
          priority={actual === 0}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="animate-in fade-in object-contain p-4 duration-300"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => ir(actual - 1)}
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-neutral-700 shadow-md ring-1 ring-neutral-200 transition hover:bg-orange-600 hover:text-white md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => ir(actual + 1)}
              aria-label="Imagen siguiente"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-neutral-700 shadow-md ring-1 ring-neutral-200 transition hover:bg-orange-600 hover:text-white md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight className="size-5" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-neutral-900/70 px-2.5 py-1 text-xs font-medium text-white">
              {actual + 1} / {total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {imagenes.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActual(i)}
              aria-label={`Ver imagen ${i + 1}`}
              className={`relative size-20 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition ${
                i === actual
                  ? "border-orange-500 shadow-md"
                  : "border-neutral-200 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={urlFor(img).width(200).height(200).fit("max").auto("format").url()}
                alt=""
                fill
                sizes="80px"
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}