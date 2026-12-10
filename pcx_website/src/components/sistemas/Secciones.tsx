
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { consultaUrl, SECCION_SISTEMAS as S } from "@/data/sistemas";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted">
      <span className="h-px w-6 bg-muted/60" />
      {children}
    </p>
  );
}

export function HeroSistemas({ children }: { children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-6">
      {children}
      <Eyebrow>{S.etiqueta}</Eyebrow>
      <h1 className="mt-5 text-4xl font-medium leading-tight text-text md:text-5xl">
        {S.titulo[0]}
        <br />
        <span className="text-muted">{S.titulo[1]}</span>
      </h1>
      <p className="mt-5 max-w-2xl text-muted">{S.bajada}</p>
      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5 text-xs text-muted">
        {S.notas.map((n) => (
          <li key={n} className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-accent" />
            {n}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PasosSistemas() {
  return (
    <section>
      <Eyebrow>De la idea a la puesta en marcha</Eyebrow>
      <h2 className="mt-5 text-3xl font-medium text-text">
        Primero entendemos <span className="text-muted">cómo trabajás.</span>
      </h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {S.pasos.map((p, i) => (
          <div key={p.titulo} className="border-t border-border pt-5">
            <div className="flex items-baseline gap-3">
              <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-sm font-semibold text-text">{p.titulo}</h3>
            </div>
            <p className="mt-3 pl-7 text-sm text-muted">{p.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FaqSistemas({
  titulo = "Antes de elegir un sistema",
  items = S.preguntas,
}: {
  titulo?: string;
  items?: { pregunta: string; respuesta: string }[];
}) {
  if (!items.length) return null;
  return (
    <section>
      <Eyebrow>Preguntas frecuentes</Eyebrow>
      <h2 className="mt-5 text-3xl font-medium text-text">{titulo}</h2>
      <div className="mt-8 space-y-3">
        {items.map((f) => (
          <details key={f.pregunta} className="rounded-lg border border-border bg-surface px-5 py-4">
            <summary className="cursor-pointer text-sm font-medium text-text marker:text-muted">
              {f.pregunta}
            </summary>
            <p className="mt-3 text-sm text-muted">{f.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CtaSistemas({ whatsapp, titulo = S.ctaTitulo }: { whatsapp?: string; titulo?: string }) {
  const href = consultaUrl(whatsapp, "Hola! Quiero consultar por una solución a medida para mi negocio.");
  return (
    <section className="flex flex-col gap-6 rounded-lg border border-border bg-surface p-8 md:flex-row md:items-center md:justify-between">
      <div>
        <Eyebrow>¿Tu negocio necesita algo diferente?</Eyebrow>
        <h2 className="mt-4 text-2xl font-medium text-text">{titulo}</h2>
        <p className="mt-2 text-sm text-muted">{S.ctaBajada}</p>
      </div>
      <Link
        href={href}
        target={whatsapp ? "_blank" : undefined}
        rel={whatsapp ? "noopener noreferrer" : undefined}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-accent-hover"
      >
        {S.ctaBoton}
        <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}