// src/app/(site)/sistemas/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import SistemaCard from "@/components/sistemas/SistemaCard";
import { CtaSistemas, FaqSistemas, HeroSistemas, PasosSistemas } from "@/components/sistemas/Secciones";
import { listarSistemas } from "@/data/sistemas";

export const metadata: Metadata = {
  title: "Software y sistemas | PCX Computación",
  description: "Sistemas para organizar ventas, turnos y operaciones de tu negocio.",
};

export default function SistemasPage() {
  const whatsapp: string | undefined = undefined;
  const [principal, ...resto] = listarSistemas();

  return (
    <main className="mx-auto max-w-6xl space-y-20 px-4 py-12">
      <div>
        <nav className="mb-8 text-xs text-muted">
          <Link href="/" className="hover:text-text">Inicio</Link> / <span className="text-text">Sistemas</span>
        </nav>
        <HeroSistemas />
      </div>

      <section className="space-y-6">
        {principal && <SistemaCard sistema={principal} whatsapp={whatsapp} destacado />}
        {resto.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2">
            {resto.map((s) => (
              <SistemaCard key={s.slug} sistema={s} whatsapp={whatsapp} />
            ))}
          </div>
        )}
      </section>

      <PasosSistemas />
      <FaqSistemas />
      <CtaSistemas whatsapp={whatsapp} />
    </main>
  );
}