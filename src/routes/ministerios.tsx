import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { ministries } from "@/lib/ministries";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/ministerios")({
  head: () => ({
    meta: [
      { title: "Ministerios — Centro de Adoración Hosanna" },
      { name: "description", content: "Conoce todos los ministerios de Centro de Adoración Hosanna: alabanza, niños, jóvenes, estudio bíblico, oración y servicio comunitario." },
      { property: "og:title", content: "Ministerios — Hosanna" },
      { property: "og:description", content: "Lugares para servir, crecer y encontrar tu llamado." },
    ],
  }),
  component: Ministerios,
});

function Ministerios() {
  return (
    <>
      <PageHero
        eyebrow="Ministerios"
        title="Sirve donde tu corazón se enciende"
        description="Cada ministerio es una invitación a usar tus dones para Dios y para los demás. Encuentra el tuyo."
      />

      <section className="py-20 md:py-28">
        <div className="container-editorial space-y-px bg-border border border-border">
          {ministries.map((m, idx) => {
            const Icon = m.icon;
            const reverse = idx % 2 === 1;
            return (
              <article key={m.num} className="bg-background">
                <div className={`grid gap-10 md:gap-16 md:grid-cols-12 items-center px-8 md:px-12 py-14 md:py-20 ${reverse ? "md:[direction:rtl]" : ""}`}>
                  <div className="md:col-span-4 [direction:ltr]">
                    <div className="flex items-center gap-5">
                      <span className="font-display text-7xl md:text-8xl text-primary/20 leading-none">{m.num}</span>
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Icon size={22} strokeWidth={1.4} />
                      </span>
                    </div>
                  </div>
                  <div className="md:col-span-8 [direction:ltr]">
                    <h2 className="font-display text-3xl md:text-4xl text-ink">{m.title}</h2>
                    <p className="mt-2 italic text-primary font-display text-lg">{m.short}</p>
                    <p className="mt-5 text-muted-foreground leading-relaxed max-w-2xl">{m.long}</p>
                    <Link to="/contacto" className="mt-6 inline-flex items-center gap-2 text-sm text-primary border-b border-primary pb-1">
                      Quiero participar <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
