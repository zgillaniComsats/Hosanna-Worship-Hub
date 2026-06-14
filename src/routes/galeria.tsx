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

const photos = [
  { src: hero, alt: "Adoración", span: "md:col-span-2 md:row-span-2" },
  { src: g1, alt: "Alabanza" },
  { src: g2, alt: "Bautismo" },
  { src: g3, alt: "Niños" },
  { src: e2, alt: "Retiro de jóvenes", span: "md:col-span-2" },
  { src: p2, alt: "Comunidad" },
  { src: e1, alt: "Nochebuena" },
  { src: g4, alt: "Jóvenes en oración", span: "md:col-span-2" },
  { src: p1, alt: "Santuario" },
  { src: e3, alt: "Servicio comunitario" },
];

function Galeria() {
  return (
    <>
      <PageHero
        eyebrow="Galería"
        title="Momentos que cuentan nuestra historia"
        description="Servicios, bautismos, jornadas de servicio y vida juvenil — capturados con gratitud."
      />

      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[260px] gap-4">
            {photos.map((p, i) => (
              <figure key={i} className={`overflow-hidden rounded-sm bg-cream ${p.span ?? ""}`}>
                <img src={p.src} alt={p.alt} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
