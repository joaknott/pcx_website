import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, ShieldCheck } from "lucide-react";
import { PortableText } from "@portabletext/react";
import { getProducto } from "@/sanity/lib/catalogo";
import { CATEGORIAS, SUBCATEGORIAS } from "@/sanity/lib/categorias";
import { getWhatsAppUrl } from "@/sanity/lib/sitio";
import ProductGallery from "@/components/catalogo/ProductGallery";

const formatoPrecio = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });

export default function ProductoPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/catalogo"
          className="group mb-6 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-orange-700"
        >
          <ArrowLeft className="size-4 transition group-hover:-translate-x-0.5" />
          Volver al catálogo
        </Link>
        <Suspense fallback={<div className="min-h-[50vh]" />}>
          <Contenido params={params} />
        </Suspense>
      </div>
    </div>
  );
}

async function Contenido({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [producto, base] = await Promise.all([getProducto(slug), getWhatsAppUrl()]);
  if (!producto) notFound();

  const categoria = CATEGORIAS.find((c) => c.value === producto.categoria)?.label;
  const sub = SUBCATEGORIAS[producto.categoria]?.find(
    (s) => s.value === producto.subcategoria
  )?.label;
  const etiqueta = sub ? `${categoria} · ${sub}` : categoria;

  const mensaje = `Hola! Quiero consultar por: ${producto.nombre}. ¿Me pasan precio y disponibilidad?`;
  const url = `${base}${base.includes("?") ? "&" : "?"}text=${encodeURIComponent(mensaje)}`;

  const descripcion = producto.descripcion ?? producto.descripcionCorta;
  const imagenes = producto.imagenes?.length
    ? producto.imagenes
    : producto.imagen
      ? [producto.imagen]
      : [];

  const hayDetalle = !!producto.descripcionDetallada?.length;
  const haySpecs = !!producto.especificaciones?.length;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <ProductGallery imagenes={imagenes} nombre={producto.nombre} />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
            <div className="h-1 bg-orange-600" />
            <div className="p-6 sm:p-7">
              <p className="text-sm font-medium text-orange-700">{etiqueta}</p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight">
                {producto.nombre}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                {producto.estado && (
                  <span className="rounded-md bg-neutral-100 px-2.5 py-1 font-medium capitalize text-neutral-700">
                    {producto.estado}
                  </span>
                )}
                {producto.disponible === true ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    Disponible
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-neutral-100 px-2.5 py-1 font-medium text-neutral-500">
                    <span className="size-1.5 rounded-full bg-neutral-400" />
                    Disponibilidad a confirmar
                  </span>
                )}
              </div>

              {descripcion && (
                <p className="mt-5 whitespace-pre-line text-[15px] leading-relaxed text-neutral-600">
                  {descripcion}
                </p>
              )}

              {producto.precio != null && (
                <div className="mt-6 border-l-4 border-orange-600 bg-neutral-50 px-4 py-3">
                  <span className="text-xs font-medium text-neutral-500">Precio</span>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="text-2xl font-semibold text-neutral-900">$</span>
                    <span className="text-4xl font-bold tracking-tight text-neutral-900">
                      {formatoPrecio.format(producto.precio)}
                    </span>
                  </div>
                </div>
              )}

              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-700"
              >
                <MessageCircle className="size-5" />
                {producto.precio != null ? "Consultar producto" : "Consultar precio"}
              </a>

              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
                <ShieldCheck className="size-4 text-orange-600" />
                Atención personalizada por WhatsApp, sin carrito
              </p>
            </div>
          </div>
        </div>
      </div>

      {(hayDetalle || haySpecs) && (
        <div className={`grid gap-6 ${hayDetalle && haySpecs ? "lg:grid-cols-2" : ""}`}>
          {hayDetalle && (
            <section className="rounded-lg border border-neutral-200 bg-white p-6 sm:p-7">
              <h2 className="border-b border-neutral-200 pb-3 text-lg font-semibold">
                Descripción
              </h2>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-neutral-600">
                <PortableText value={producto.descripcionDetallada!} />
              </div>
            </section>
          )}

          {haySpecs && (
            <section className="rounded-lg border border-neutral-200 bg-white p-6 sm:p-7">
              <h2 className="border-b border-neutral-200 pb-3 text-lg font-semibold">
                Especificaciones
              </h2>
              <dl className="mt-2 divide-y divide-neutral-200 text-sm">
                {producto.especificaciones!.map((e, i) => (
                  <div key={i} className="grid grid-cols-2 gap-4 py-3">
                    <dt className="text-neutral-500">{e.label}</dt>
                    <dd className="font-medium text-neutral-900">{e.valor}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      )}
    </div>
  );
}