// src/components/sistemas/SistemaCard.tsx
import Link from "next/link";
import { ArrowRight, Check, Code2, MessageCircle } from "lucide-react";
import ImageSlider from "../sistemas/ImageSlider";
import { consultaUrl, type Slide, type SistemaData } from "@/data/sistemas";

export default function SistemaCard({
  sistema,
  whatsapp,
  destacado = false,
}: {
  sistema: SistemaData;
  whatsapp?: string;
  destacado?: boolean;
}) {
  const urlDetalle = `/sistemas/${sistema.slug}`;
  const urlConsulta = consultaUrl(
    whatsapp,
    `Hola! Quiero consultar por ${sistema.nombre}. ¿Podemos conversar sobre el alcance?`,
    urlDetalle,
  );

  // Usa el slider; si no hay `imagenes`, cae a la imagen única anterior.
  const imagenes: Slide[] =
    sistema.imagenes ??
    (sistema.imagen
      ? [{ src: sistema.imagen, alt: sistema.nombre, titulo: sistema.nombre }]
      : []);

  const media = (
    <div
      className={`relative overflow-hidden bg-surface ${
        destacado ? "min-h-72" : "aspect-[16/10]"
      }`}
    >
      {imagenes.length > 0 ? (
        <ImageSlider
          images={imagenes}
          priority={destacado}
          sizes={
            destacado
              ? "(min-width: 1024px) 40vw, 100vw"
              : "(min-width: 1024px) 33vw, 100vw"
          }
        />
      ) : (
        <div className="grid h-full place-items-center">
          <Code2 className="size-20 text-muted" strokeWidth={1.25} />
        </div>
      )}
    </div>
  );

  const contenido = (
    <div className={`flex flex-1 flex-col ${destacado ? "p-8" : "p-5"}`}>
      {sistema.badge && (
        <span className="w-fit rounded bg-accent/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
          {sistema.badge}
        </span>
      )}

      <h3 className={`mt-3 font-medium text-text ${destacado ? "text-3xl" : "text-xl"}`}>
        {sistema.nombre}
      </h3>
      <p className="mt-3 text-sm text-muted">{sistema.descripcionCorta}</p>

      {sistema.puntosClave && sistema.puntosClave.length > 0 && (
        <ul className="mt-5 space-y-2">
          {sistema.puntosClave.map((p) => (
            <li key={p} className="flex items-center gap-2 text-sm text-text">
              <Check className="size-4 shrink-0 text-accent" />
              {p}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <div className={`flex gap-3 ${destacado ? "flex-row items-center" : "flex-col sm:flex-row sm:items-center"}`}>
          <Link
            href={urlDetalle}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-accent-hover"
          >
            Conocer el sistema
            <ArrowRight className="size-4" />
          </Link>
          <a
            href={urlConsulta}
            target={whatsapp ? "_blank" : undefined}
            rel={whatsapp ? "noopener noreferrer" : undefined}
            className="inline-flex items-center justify-center gap-2 px-2 py-2 text-sm text-accent transition-colors hover:text-accent-hover"
          >
            <MessageCircle className="size-4" />
            Consultar
          </a>
        </div>
        <p className="mt-4 text-xs text-muted">Propuesta de solución · asadasdsa</p>
      </div>
    </div>
  );

  return (
    <article
      className={`overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-accent/40 ${
        destacado ? "grid lg:grid-cols-[1.1fr_1fr]" : "flex flex-col"
      }`}
    >
      {destacado ? (
        <>
          {contenido}
          {media}
        </>
      ) : (
        <>
          {media}
          {contenido}
        </>
      )}
    </article>
  );
}