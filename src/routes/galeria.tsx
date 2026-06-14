import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import e1 from "@/assets/event-1.jpg";
import e2 from "@/assets/event-2.jpg";
import e3 from "@/assets/event-3.jpg";
import p1 from "@/assets/purpose-1.jpg";
import p2 from "@/assets/purpose-2.jpg";
import hero from "@/assets/hero-worship.jpg";
import type { GalleryPhotoId } from "@/lib/i18n";
import { usePageSeo, useTranslations } from "@/lib/i18n";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galería — Centro de Adoración Hosanna" },
      { name: "description", content: "Momentos de adoración, bautismos, eventos comunitarios y vida juvenil en Centro de Adoración Hosanna." },
      { property: "og:title", content: "Galería — Hosanna" },
      { property: "og:description", content: "Una mirada a nuestra vida juntos." },
    ],
  }),
  component: Galeria,
});

const galleryImages: Record<GalleryPhotoId, string> = {
  worship: hero,
  praise: g1,
  baptism: g2,
  children: g3,
  youthRetreat: e2,
  community: p2,
  christmas: e1,
  youthPrayer: g4,
  sanctuary: p1,
  communityService: e3,
};

function Galeria() {
  const t = useTranslations();
  usePageSeo("galeria");

  return (
    <>
      <PageHero
        eyebrow={t.galeria.heroEyebrow}
        title={t.galeria.heroTitle}
        description={t.galeria.heroDescription}
      />

      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[260px] gap-4">
            {t.galeria.photos.map((p) => (
              <figure key={p.id} className={`overflow-hidden rounded-sm bg-cream ${p.span ?? ""}`}>
                <img src={galleryImages[p.id]} alt={t.galeria.alts[p.id]} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
