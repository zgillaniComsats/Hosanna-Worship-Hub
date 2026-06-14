import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Mail, Phone } from "lucide-react";
import heroImg from "@/assets/hero-worship.jpg";
import purpose1 from "@/assets/purpose-1.jpg";
import purpose2 from "@/assets/purpose-2.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import pastor from "@/assets/leader-pastor.jpg";
import leader2 from "@/assets/leader-2.jpg";
import leader3 from "@/assets/leader-3.jpg";
import { Cross } from "@/components/Cross";
import { SectionDivider } from "@/components/SectionDivider";
import { ministries } from "@/lib/ministries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centro de Adoración Hosanna — Inicio" },
      { name: "description", content: "Una familia en Cristo. Bienvenidos a Centro de Adoración Hosanna — conoce nuestros servicios, ministerios y comunidad." },
      { property: "og:title", content: "Centro de Adoración Hosanna" },
      { property: "og:description", content: "Una familia en Cristo — ven y adora con nosotros." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-ink text-background">
        <img
          src={heroImg}
          alt="Congregación en adoración"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

        <div className="relative z-10 container-editorial h-full flex flex-col justify-end pb-20 md:pb-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-background/25 bg-background/5 backdrop-blur-sm px-4 py-1.5">
              <Cross size={14} className="text-gold" strokeWidth={1.6} />
              <span className="text-[0.7rem] uppercase tracking-[0.28em] text-background/90">Una familia en Cristo</span>
            </div>

            <h1 className="mt-6 font-display italic font-light text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-tight">
              Bienvenidos a<br />
              <span className="not-italic font-normal">Centro de Adoración Hosanna</span>
            </h1>

            <p className="mt-6 max-w-xl text-base md:text-lg text-background/80 leading-relaxed">
              Una comunidad de fe llamada a adorar a Dios, crecer juntos en su Palabra y servir a nuestra ciudad
              con el amor inagotable de Cristo.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/ministerios" className="btn-primary bg-background text-ink hover:bg-gold hover:text-ink">
                Conoce nuestros ministerios <ArrowRight size={16} />
              </Link>
              <a href="#horarios" className="btn-outline text-background">
                Horarios de servicio
              </a>
            </div>
          </div>
        </div>

        {/* glowing cross watermark */}
        <div className="hidden md:block absolute right-12 top-1/2 -translate-y-1/2 text-sky/40 glow-cross">
          <Cross size={140} strokeWidth={0.6} />
        </div>
      </section>

      {/* PURPOSE */}
      <section className="py-24 md:py-32">
        <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <div className="eyebrow mb-5">Nuestro Propósito</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05]">
              Existimos para <em className="text-primary">adorar, crecer y servir</em> en el nombre de Jesús.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Hosanna es una casa abierta. Aquí encontrarás un lugar donde la fe se vive en comunidad, la
              Palabra se enseña con verdad, y cada persona es recibida con el amor que Cristo nos enseñó.
              Creemos en una iglesia viva, generosa y firme en el evangelio.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Sea que vengas con preguntas, con heridas o con hambre de Dios — eres bienvenido.
            </p>
            <Link to="/nosotros" className="mt-8 inline-flex items-center gap-2 text-sm text-primary border-b border-primary pb-1 hover:gap-3 transition-all">
              Conoce nuestra historia <ArrowRight size={14} />
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-5">
            <img src={purpose1} alt="Santuario" width={1024} height={1280} loading="lazy"
              className="rounded-sm aspect-[3/4] w-full object-cover mt-12" />
            <img src={purpose2} alt="Comunidad" width={1024} height={1280} loading="lazy"
              className="rounded-sm aspect-[3/4] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* MINISTRIES */}
      <section className="bg-cream py-24 md:py-32 border-y border-border">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <div className="eyebrow mb-4">Nuestros Ministerios</div>
              <h2 className="font-display text-4xl md:text-5xl text-ink max-w-2xl leading-[1.05]">
                Lugares para servir, crecer y encontrar tu llamado.
              </h2>
            </div>
            <Link to="/ministerios" className="inline-flex items-center gap-2 text-sm text-primary border-b border-primary pb-1 self-start md:self-end">
              Ver todos <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3 border border-border">
            {ministries.map((m) => {
              const Icon = m.icon;
              return (
                <article key={m.num} className="group bg-background p-8 md:p-10 flex flex-col gap-5 transition-colors hover:bg-cream">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-3xl text-primary/30">{m.num}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon size={18} strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-ink">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.short}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14">
            <SectionDivider className="mb-6" />
            <div className="eyebrow mb-3">Vida en Comunidad</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink">Momentos que celebramos juntos.</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            <img src={gallery4} alt="Jóvenes en oración" width={1600} height={1024} loading="lazy"
              className="md:col-span-8 aspect-[16/10] w-full object-cover rounded-sm" />
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
              <img src={gallery1} alt="Alabanza" width={1024} height={1024} loading="lazy"
                className="aspect-square w-full object-cover rounded-sm" />
              <img src={gallery2} alt="Bautismo" width={1024} height={1024} loading="lazy"
                className="aspect-square w-full object-cover rounded-sm" />
            </div>
            <img src={gallery3} alt="Niños" width={1024} height={1024} loading="lazy"
              className="md:col-span-4 aspect-[4/3] w-full object-cover rounded-sm" />
            <div className="md:col-span-8 flex items-center justify-center bg-cream rounded-sm py-12 px-8 text-center">
              <div>
                <p className="font-display italic text-2xl md:text-3xl text-ink max-w-xl mx-auto leading-snug">
                  "Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía."
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">Salmo 133:1</p>
                <Link to="/galeria" className="mt-6 inline-flex items-center gap-2 text-sm text-primary border-b border-primary pb-1">
                  Ver galería completa <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-ink text-background py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14">
            <div className="eyebrow mb-4 text-gold">Liderazgo</div>
            <h2 className="font-display text-4xl md:text-5xl">Pastores y líderes al servicio de la iglesia.</h2>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              { img: pastor, name: "Pastor Daniel Ramírez", title: "Pastor Principal" },
              { img: leader2, name: "Mónica Salazar", title: "Ministerio de Alabanza" },
              { img: leader3, name: "Carlos Vega", title: "Pastor de Jóvenes" },
            ].map((p) => (
              <div key={p.name} className="text-center">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-background/10">
                  <img src={p.img} alt={p.name} width={800} height={1024} loading="lazy"
                    className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="mt-6 font-display text-2xl">{p.name}</h3>
                <p className="text-xs uppercase tracking-[0.22em] text-gold mt-1">{p.title}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/nosotros" className="btn-outline text-background">
              Conoce al equipo completo
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border">
        <div className="container-editorial grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[
            { n: "18+", l: "años sirviendo a la ciudad" },
            { n: "850", l: "miembros y familias" },
            { n: "12", l: "ministerios activos" },
            { n: "40+", l: "eventos al año" },
          ].map((s) => (
            <div key={s.l} className="py-12 md:py-16 px-6 text-center">
              <div className="font-display text-5xl md:text-6xl text-primary">{s.n}</div>
              <div className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* VISIT */}
      <section id="horarios" className="py-24 md:py-32 bg-cream">
        <div className="container-editorial grid gap-14 lg:grid-cols-2">
          <div>
            <SectionDivider className="mb-6 justify-start [&::before]:hidden" />
            <div className="eyebrow mb-4">Visítanos</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05]">
              Te esperamos este domingo.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
              No necesitas vestirte de cierta manera ni saber nada de antemano. Solo trae tu corazón —
              te recibiremos como familia.
            </p>

            <div className="mt-10 space-y-6 text-sm">
              <div className="flex gap-4">
                <Clock size={18} className="text-primary mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-ink uppercase tracking-wider text-xs">Servicios</div>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    <li>Domingo · 9:00 AM y 11:30 AM</li>
                    <li>Miércoles · 7:00 PM (Estudio Bíblico)</li>
                    <li>Viernes · 7:30 PM (Jóvenes)</li>
                  </ul>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <div className="text-muted-foreground">
                  Av. Esperanza 1248, Col. Las Palmas<br />Ciudad, Estado 00000
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={18} className="text-primary mt-0.5 shrink-0" />
                <div className="text-muted-foreground">(555) 123-4567</div>
              </div>
              <div className="flex gap-4">
                <Mail size={18} className="text-primary mt-0.5 shrink-0" />
                <div className="text-muted-foreground">hola@hosanna.iglesia</div>
              </div>
            </div>
          </div>

          <form className="bg-background border border-border p-8 md:p-10 rounded-sm space-y-5">
            <h3 className="font-display text-2xl text-ink">Escríbenos</h3>
            <p className="text-sm text-muted-foreground">¿Tienes una pregunta o quieres planear tu visita? Estamos aquí.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nombre" name="name" />
              <Field label="Teléfono" name="phone" />
            </div>
            <Field label="Correo" name="email" type="email" />
            <div>
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Mensaje</label>
              <textarea rows={4} className="mt-2 w-full border-b border-border bg-transparent py-2 text-sm focus:border-primary outline-none resize-none" />
            </div>
            <button type="button" className="btn-primary w-full justify-center">Enviar mensaje</button>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</label>
      <input id={name} name={name} type={type} className="mt-2 w-full border-b border-border bg-transparent py-2 text-sm focus:border-primary outline-none" />
    </div>
  );
}
