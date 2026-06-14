import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Calendar, Clock, MapPin } from "lucide-react";
import event1 from "@/assets/event-1.jpg";
import event2 from "@/assets/event-2.jpg";
import event3 from "@/assets/event-3.jpg";
import gallery1 from "@/assets/gallery-1.jpg";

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

const events = [
  {
    img: event2,
    date: "08 — 10 NOV",
    title: "Retiro de Avivamiento «Encuentro»",
    time: "Viernes 6:00 PM — Domingo 2:00 PM",
    place: "Centro de Retiros El Refugio",
    desc: "Tres días para apartarnos, orar, restaurar y escuchar la voz de Dios en un entorno natural y reverente. Cupos limitados.",
  },
  {
    img: event3,
    date: "23 NOV",
    title: "Jornada de Servicio Comunitario",
    time: "Sábado · 9:00 AM",
    place: "Plaza central — Col. Las Palmas",
    desc: "Llevaremos despensas, atención médica y oración a las familias de nuestra colonia. Inscripción abierta para voluntarios.",
  },
  {
    img: event1,
    date: "24 DIC",
    title: "Servicio de Nochebuena «Luz en la Oscuridad»",
    time: "Miércoles · 7:00 PM",
    place: "Templo principal",
    desc: "Un servicio especial con música, lectura de las Escrituras y la tradicional ceremonia de velas. Invita a tu familia.",
  },
  {
    img: gallery1,
    date: "31 DIC",
    title: "Noche de Adoración de Fin de Año",
    time: "Domingo · 9:00 PM",
    place: "Templo principal",
    desc: "Recibamos juntos el nuevo año en alabanza, oración y gratitud por la fidelidad de Dios.",
  },
];

function Eventos() {
  return (
    <>
      <PageHero
        eyebrow="Próximos Eventos"
        title="Vive la fe en comunidad"
        description="Servicios especiales, retiros, jornadas de servicio y encuentros para toda la familia."
      />

      <section className="py-20 md:py-28">
        <div className="container-editorial space-y-10">
          {events.map((e) => (
            <article key={e.title} className="grid gap-8 md:grid-cols-12 border-b border-border pb-10 last:border-b-0">
              <div className="md:col-span-5">
                <img src={e.img} alt={e.title} width={1200} height={800} loading="lazy"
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
                  <a href="#" className="btn-primary text-xs">Más información</a>
                  <a href="#" className="btn-outline text-xs text-primary"><Calendar size={14} /> Agregar al calendario</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
