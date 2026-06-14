import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { SectionDivider } from "@/components/SectionDivider";
import pastor from "@/assets/leader-pastor.jpg";
import leader2 from "@/assets/leader-2.jpg";
import leader3 from "@/assets/leader-3.jpg";
import leader4 from "@/assets/leader-4.jpg";
import sanctuary from "@/assets/purpose-1.jpg";
import { usePageSeo, useTranslations } from "@/lib/i18n";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros — Centro de Adoración Hosanna" },
      { name: "description", content: "Conoce nuestra historia, misión, visión y al equipo pastoral de Centro de Adoración Hosanna." },
      { property: "og:title", content: "Nosotros — Hosanna" },
      { property: "og:description", content: "Historia, fe y liderazgo de nuestra iglesia." },
    ],
  }),
  component: Nosotros,
});

const teamImages = [pastor, leader2, leader3, leader4];

function Nosotros() {
  const t = useTranslations();
  usePageSeo("nosotros");

  return (
    <>
      <PageHero
        eyebrow={t.nosotros.heroEyebrow}
        title={t.nosotros.heroTitle}
        description={t.nosotros.heroDescription}
      />

      <section className="py-24 md:py-32">
        <div className="container-editorial grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src={sanctuary} alt={t.nosotros.sanctuaryAlt} width={1024} height={1280} loading="lazy"
              className="aspect-[4/5] w-full object-cover rounded-sm" />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <div className="eyebrow mb-4">{t.nosotros.historyEyebrow}</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05]">
              {t.nosotros.historyTitle}
            </h2>
            <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
              <p>{t.nosotros.historyP1}</p>
              <p>{t.nosotros.historyP2}</p>
              <p>{t.nosotros.historyP3}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream border-y border-border py-24 md:py-32">
        <div className="container-editorial grid gap-14 md:grid-cols-2">
          <div>
            <div className="eyebrow mb-4">{t.nosotros.missionEyebrow}</div>
            <h3 className="font-display text-3xl md:text-4xl text-ink leading-tight">{t.nosotros.mission}</h3>
          </div>
          <div>
            <div className="eyebrow mb-4">{t.nosotros.visionEyebrow}</div>
            <h3 className="font-display text-3xl md:text-4xl text-ink leading-tight">{t.nosotros.vision}</h3>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <SectionDivider className="mb-6" />
            <div className="eyebrow mb-3">{t.nosotros.beliefsEyebrow}</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink">{t.nosotros.beliefsTitle}</h2>
          </div>
          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3 border border-border">
            {t.nosotros.beliefs.map((b, i) => (
              <div key={b.t} className="bg-background p-8 md:p-10">
                <div className="font-display text-3xl text-primary/30">{String(i + 1).padStart(2, "0")}</div>
                <h4 className="font-display text-2xl text-ink mt-3">{b.t}</h4>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-background py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14">
            <div className="eyebrow text-gold mb-3">{t.nosotros.leadershipEyebrow}</div>
            <h2 className="font-display text-4xl md:text-5xl">{t.nosotros.leadershipTitle}</h2>
          </div>
          <div className="grid gap-10 md:grid-cols-4">
            {t.nosotros.team.map((p, i) => (
              <div key={p.name} className="text-center">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-background/10">
                  <img src={teamImages[i]} alt={p.name} width={800} height={1024} loading="lazy"
                    className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="mt-5 font-display text-xl">{p.name}</h3>
                <p className="text-xs uppercase tracking-[0.22em] text-gold mt-1">{p.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
