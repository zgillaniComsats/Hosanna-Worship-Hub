import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { SectionDivider } from "@/components/SectionDivider";
import pastor from "@/assets/leader-pastor.jpg";
import leader2 from "@/assets/leader-2.jpg";
import leader3 from "@/assets/leader-3.jpg";
import leader4 from "@/assets/leader-4.jpg";
import sanctuary from "@/assets/purpose-1.jpg";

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

const team = [
  { img: pastor, name: "Pastor Daniel Ramírez", title: "Pastor Principal" },
  { img: leader2, name: "Mónica Salazar", title: "Ministerio de Alabanza" },
  { img: leader3, name: "Carlos Vega", title: "Pastor de Jóvenes" },
  { img: leader4, name: "Rebeca Ortiz", title: "Ministerio Infantil" },
];

const beliefs = [
  { t: "La Biblia", d: "Creemos que las Sagradas Escrituras son la Palabra inspirada de Dios, autoridad final para la fe y la vida." },
  { t: "Dios trino", d: "Creemos en un solo Dios eternamente existente en tres personas: Padre, Hijo y Espíritu Santo." },
  { t: "Jesucristo", d: "Creemos en Jesús, plenamente Dios y plenamente hombre, en su muerte, resurrección y pronto regreso." },
  { t: "Salvación", d: "Creemos que la salvación es por gracia, mediante la fe en Jesucristo, y se evidencia en una vida transformada." },
  { t: "Espíritu Santo", d: "Creemos que el Espíritu Santo habita, guía y capacita a la iglesia para vivir y proclamar el evangelio." },
  { t: "La Iglesia", d: "Creemos en la iglesia como comunidad llamada a adorar, hacer discípulos y servir al mundo con amor." },
];

function Nosotros() {
  return (
    <>
      <PageHero
        eyebrow="Nuestra Historia"
        title="Una casa edificada sobre la fe"
        description="Desde 2007 hemos sido una comunidad creciente, comprometida con el evangelio y con nuestra ciudad."
      />

      {/* History */}
      <section className="py-24 md:py-32">
        <div className="container-editorial grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src={sanctuary} alt="Santuario" width={1024} height={1280} loading="lazy"
              className="aspect-[4/5] w-full object-cover rounded-sm" />
          </div>
          <div className="lg:col-span-7 lg:pl-8">
            <div className="eyebrow mb-4">Historia</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05]">
              De una sala llena de fe, a una familia de cientos.
            </h2>
            <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Centro de Adoración Hosanna nació en el año 2007, cuando un pequeño grupo de familias comenzó
                a reunirse en una casa para orar, estudiar la Biblia y soñar con una iglesia que abrazara a todos.
              </p>
              <p>
                Lo que comenzó alrededor de una mesa pronto creció. En 2011 abrimos nuestro primer templo y, con
                el correr de los años, levantamos ministerios para niños, jóvenes, matrimonios y servicio comunitario.
              </p>
              <p>
                Hoy seguimos siendo una iglesia en movimiento — firmes en el evangelio, generosos con la ciudad, y
                profundamente agradecidos con Dios por cada paso del camino.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-cream border-y border-border py-24 md:py-32">
        <div className="container-editorial grid gap-14 md:grid-cols-2">
          <div>
            <div className="eyebrow mb-4">Misión</div>
            <h3 className="font-display text-3xl md:text-4xl text-ink leading-tight">
              Llevar a las personas a una relación viva con Jesucristo y formarlas como discípulos que transforman su entorno.
            </h3>
          </div>
          <div>
            <div className="eyebrow mb-4">Visión</div>
            <h3 className="font-display text-3xl md:text-4xl text-ink leading-tight">
              Ser una iglesia generosa, multigeneracional y enviada — donde cada persona encuentra su hogar espiritual y su propósito.
            </h3>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <SectionDivider className="mb-6" />
            <div className="eyebrow mb-3">Lo que creemos</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink">Una fe sencilla, profunda y centrada en Cristo.</h2>
          </div>
          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3 border border-border">
            {beliefs.map((b, i) => (
              <div key={b.t} className="bg-background p-8 md:p-10">
                <div className="font-display text-3xl text-primary/30">{String(i + 1).padStart(2, "0")}</div>
                <h4 className="font-display text-2xl text-ink mt-3">{b.t}</h4>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-ink text-background py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14">
            <div className="eyebrow text-gold mb-3">Liderazgo</div>
            <h2 className="font-display text-4xl md:text-5xl">Nuestro equipo pastoral.</h2>
          </div>
          <div className="grid gap-10 md:grid-cols-4">
            {team.map((p) => (
              <div key={p.name} className="text-center">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-background/10">
                  <img src={p.img} alt={p.name} width={800} height={1024} loading="lazy"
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
