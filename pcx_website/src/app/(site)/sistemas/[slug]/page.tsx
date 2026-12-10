import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle, X } from "lucide-react";
import SistemaCard from "@/components/sistemas/SistemaCard";
import ImageSlider from "@/components/sistemas/ImageSlider";
import { CtaSistemas, Eyebrow, FaqSistemas } from "@/components/sistemas/Secciones";
import { buscarSistema, consultaUrl, SISTEMAS, type Slide } from "@/data/sistemas";

export function generateStaticParams() {
  return SISTEMAS.map((s) => ({ slug: s.slug }));
}

export const instant = false;

// generamos los metadatos para cada sistema
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = buscarSistema(slug);
  return s ? { title: `${s.nombre} | PCX Computación`, description: s.descripcionCorta } : {};
}

function Seccion({ etiqueta, titulo, children }: { etiqueta: string; titulo: string; children: React.ReactNode }) {
  return (
    <section>
      <Eyebrow>{etiqueta}</Eyebrow>
      <h2 className="mt-5 text-3xl font-medium text-text">{titulo}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Grilla({ items }: { items: { titulo: string; descripcion: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.titulo} className="rounded-lg border border-border bg-surface p-5">
          <h3 className="text-sm font-semibold text-text">{i.titulo}</h3>
          <p className="mt-2 text-sm text-muted">{i.descripcion}</p>
        </div>
      ))}
    </div>
  );
}

export default async function SistemaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = buscarSistema(slug);
  if (!s) notFound();

  // TODO: traer el whatsapp igual que lo hace catalogo/page.tsx
  const whatsapp: string | undefined = undefined;
  const consulta = consultaUrl(whatsapp, `Hola! Quiero consultar por ${s.nombre}. ¿Podemos conversar sobre el alcance?`);
  const relacionados = (s.relacionados ?? []).map(buscarSistema).filter(Boolean);

  const imagenes: Slide[] =
    s.imagenes ??
    (s.imagen ? [{ src: s.imagen, alt: s.nombre, titulo: s.nombre }] : []);

  return (
    <main className="mx-auto max-w-6xl space-y-20 px-4 py-12">
      <div>
        <Link href="/sistemas" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-text">
          <ArrowLeft className="size-4" />
          Volver a sistemas
        </Link>

        {/* Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            {s.badge && <Eyebrow>{s.badge}</Eyebrow>}
            <h1 className="mt-5 text-4xl font-medium leading-tight text-text md:text-5xl">{s.nombre}</h1>
            {s.tagline && <p className="mt-4 text-lg text-muted">{s.tagline}</p>}
            <p className="mt-3 text-sm text-muted">{s.descripcionCorta}</p>
            {s.tags && (
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span key={t} className="rounded border border-border px-2 py-1 text-xs text-muted">{t}</span>
                ))}
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={consulta}
                target={whatsapp ? "_blank" : undefined}
                rel={whatsapp ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-accent-hover"
              >
                <MessageCircle className="size-4" />
                Consultar por WhatsApp
              </a>
              {s.demoUrl && (
                <a
                  href={s.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-border px-5 py-3 text-sm font-medium text-text hover:bg-surface"
                >
                  Ver demo
                </a>
              )}
            </div>
            {s.notaPrecio && <p className="mt-4 text-xs text-muted">{s.notaPrecio}</p>}
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-surface">
            {imagenes.length > 0 && (
              <ImageSlider
                images={imagenes}
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            )}
          </div>
        </section>
      </div>

      {s.problemas?.length ? <Seccion etiqueta="El problema" titulo="¿Te pasa esto?"><Grilla items={s.problemas} /></Seccion> : null}
      {s.beneficios?.length ? <Seccion etiqueta="Beneficios" titulo="Qué cambia en tu día a día"><Grilla items={s.beneficios} /></Seccion> : null}
      {s.funcionalidades?.length ? <Seccion etiqueta="Funcionalidades" titulo="Qué hace"><Grilla items={s.funcionalidades} /></Seccion> : null}

      {(s.paraQuien || s.rubros?.length) && (
        <Seccion etiqueta="Para quién" titulo="¿Para quién es?">
          {s.paraQuien && <p className="max-w-2xl text-muted">{s.paraQuien}</p>}
          {s.rubros && (
            <div className="mt-4 flex flex-wrap gap-2">
              {s.rubros.map((r) => (
                <span key={r} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{r}</span>
              ))}
            </div>
          )}
        </Seccion>
      )}

      {s.etapas?.length ? (
        <Seccion etiqueta="Implementación" titulo="Cómo se implementa">
          <div className="grid gap-8 md:grid-cols-3">
            {s.etapas.map((e, i) => (
              <div key={e.titulo} className="border-t border-border pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-sm font-semibold text-text">{e.titulo}</h3>
                </div>
                <p className="mt-3 pl-7 text-sm text-muted">{e.descripcion}</p>
                {e.duracion && <p className="mt-2 pl-7 text-xs text-muted">{e.duracion}</p>}
              </div>
            ))}
          </div>
        </Seccion>
      ) : null}

      {(s.incluye?.length || s.noIncluye?.length) ? (
        <Seccion etiqueta="Alcance" titulo="Qué incluye">
          <div className="grid gap-6 md:grid-cols-2">
            {s.incluye?.length ? (
              <div className="rounded-lg border border-border bg-surface p-5">
                <h3 className="text-sm font-semibold text-text">Incluye</h3>
                <ul className="mt-3 space-y-2">
                  {s.incluye.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />{i}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {s.noIncluye?.length ? (
              <div className="rounded-lg border border-border bg-surface p-5">
                <h3 className="text-sm font-semibold text-text">No incluye</h3>
                <ul className="mt-3 space-y-2">
                  {s.noIncluye.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted">
                      <X className="mt-0.5 size-4 shrink-0" />{i}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </Seccion>
      ) : null}

      {s.especificaciones?.length ? (
        <Seccion etiqueta="Detalles técnicos" titulo="Especificaciones">
          <dl className="divide-y divide-border rounded-lg border border-border bg-surface">
            {s.especificaciones.map((e) => (
              <div key={e.label} className="grid grid-cols-[1fr_2fr] gap-4 px-5 py-3 text-sm">
                <dt className="text-muted">{e.label}</dt>
                <dd className="text-text">{e.valor}</dd>
              </div>
            ))}
          </dl>
        </Seccion>
      ) : null}

      {s.soporte && (
        <Seccion etiqueta="Acompañamiento" titulo="Soporte y capacitación">
          <p className="max-w-2xl text-muted">{s.soporte}</p>
        </Seccion>
      )}

      {s.preguntas?.length ? <FaqSistemas titulo={`Preguntas sobre ${s.nombre}`} items={s.preguntas} /> : null}

      <CtaSistemas whatsapp={whatsapp} titulo={`¿Querés ${s.nombre} en tu negocio?`} />

      {relacionados.length > 0 && (
        <section>
          <Eyebrow>Seguí explorando</Eyebrow>
          <h2 className="mt-5 text-3xl font-medium text-text">Otros sistemas</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {relacionados.map((r) => r && <SistemaCard key={r.slug} sistema={r} whatsapp={whatsapp} />)}
          </div>
        </section>
      )}
    </main>
  );
}