import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Calendar, Clock, MapPin } from "lucide-react";
import event1 from "@/assets/event-1.jpg";
import event2 from "@/assets/event-2.jpg";
import event3 from "@/assets/event-3.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import type { EventId } from "@/lib/i18n";
import { usePageSeo, useTranslations } from "@/lib/i18n";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos — Centro de Adoración Hosanna" },
      { name: "description", content: "Próximos eventos, retiros, servicios especiales y jornadas de servicio en Centro de Adoración Hosanna." },
      { property: "og:title", content: "Eventos — Hosanna" },
      { property: "og:description", content: "Únete a nuestros próximos encuentros, retiros y servicios especiales." },
    ],
  }),
  component: Eventos,
});

const eventImages: Record<EventId, string> = {
  retreat: event2,
  communityDay: event3,
  christmas: event1,
  newYear: gallery1,
};

function Eventos() {
  const t = useTranslations();
  usePageSeo("eventos");

  return (
    <>
      <PageHero
        eyebrow={t.eventos.heroEyebrow}
        title={t.eventos.heroTitle}
        description={t.eventos.heroDescription}
      />

      <section className="py-20 md:py-28">
        <div className="container-editorial space-y-10">
          {t.eventos.items.map((e) => (
            <article key={e.id} className="grid gap-8 md:grid-cols-12 border-b border-border pb-10 last:border-b-0">
              <div className="md:col-span-5">
                <img src={eventImages[e.id]} alt={e.title} width={1200} height={800} loading="lazy"
                  className="aspect-[4/3] w-full object-cover rounded-sm" />
              </div>
              <div className="md:col-span-7 md:pl-4 flex flex-col justify-center">
                <div className="font-display text-3xl text-primary tracking-wide">{e.date}</div>
                <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight">{e.title}</h2>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2"><Clock size={14} /> {e.time}</span>
                  <span className="inline-flex items-center gap-2"><MapPin size={14} /> {e.place}</span>
                </div>
                <p className="mt-5 text-muted-foreground leading-relaxed max-w-xl">{e.desc}</p>
                <div className="mt-6 flex gap-3">
                  <a href="#" className="btn-primary text-xs">{t.common.links.learnMore}</a>
                  <a href="#" className="btn-outline text-xs text-primary">
                    <Calendar size={14} /> {t.common.links.addToCalendar}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
