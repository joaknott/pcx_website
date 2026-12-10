
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SistemaCard from "@/components/sistemas/SistemaCard";
import { Eyebrow } from "@/components/sistemas/Secciones";
import { listarSistemas } from "@/data/sistemas";

export default function HomeSistemas({ whatsapp }: { whatsapp?: string }) {
  const [principal, ...resto] = listarSistemas();
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Software para negocios</Eyebrow>
          <h2 className="mt-5 text-3xl font-medium text-text">
            Soluciones para tu negocio, <span className="text-muted">a tu medida.</span>
          </h2>
        </div>
        <Link href="/sistemas" className="inline-flex items-center gap-2 text-xs text-accent hover:text-accent-hover">
          Ver todos los sistemas <ArrowRight className="size-3.5" />
        </Link>
      </div>
      <div className="mt-10 space-y-6">
        {principal && <SistemaCard sistema={principal} whatsapp={whatsapp} destacado />}
        {resto.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2">
            {resto.map((s) => <SistemaCard key={s.slug} sistema={s} whatsapp={whatsapp} />)}
          </div>
        )}
      </div>
    </section>
  );
}