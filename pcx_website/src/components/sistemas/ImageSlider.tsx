"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Slide } from "@/data/sistemas";

export default function ImageSlider({
  images,
  sizes,
  priority = false,
  intervalMs = 5000,
}: {
  images: Slide[];
  sizes: string;
  priority?: boolean;
  intervalMs?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = images.length;

  const goTo = useCallback(
    (n: number) => {
      const el = trackRef.current;
      if (!el) return;
      const next = (n + total) % total;
      el.scrollTo({ left: el.clientWidth * next, behavior: "smooth" });
    },
    [total],
  );

  const onScroll = () => {
    const el = trackRef.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    if (paused || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goTo(index + 1), intervalMs);
    return () => clearInterval(id);
  }, [paused, index, total, goTo, intervalMs]);

  const arrow =
    "absolute top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white opacity-0 transition hover:bg-accent hover:text-black focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100";

  return (
    <div
      className="group absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((img, i) => (
          <div key={img.src} className="relative h-full w-full flex-none snap-start">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={sizes}
              priority={priority && i === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {images[index]?.titulo && (
        <span className="pointer-events-none absolute left-3 top-3 rounded bg-black/60 px-2 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
          {images[index].titulo}
        </span>
      )}

      {total > 1 && (
        <>
          <button type="button" aria-label="Imagen anterior" onClick={() => goTo(index - 1)} className={`${arrow} left-3`}>
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" aria-label="Imagen siguiente" onClick={() => goTo(index + 1)} className={`${arrow} right-3`}>
            <ChevronRight className="size-4" />
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                aria-label={`Ir a: ${img.titulo}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-accent" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}