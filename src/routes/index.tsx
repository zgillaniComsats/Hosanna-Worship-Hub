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
import { ministryIcons, usePageSeo, useTranslations } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centro de Adoración Hosanna — Inicio" },
      {
        name: "description",
        content:
          "Necesito una Cruz — Una iglesia centrada en la Cruz. Bienvenidos a Centro de Adoración Hosanna — conoce nuestros servicios, ministerios y comunidad.",
      },
      { property: "og:title", content: "Centro de Adoración Hosanna" },
      { property: "og:description", content: "Una familia en Cristo — ven y adora con nosotros." },
    ],
  }),
  component: Home,
});

const teamImages = [pastor, leader2, leader3];

function Home() {
  const t = useTranslations();
  usePageSeo("home");

  return (
    <>
      <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-ink text-background">
        <img
          src={heroImg}
          alt={t.home.heroAlt}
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
              <span className="text-[0.7rem] uppercase tracking-[0.28em] text-background/90">
                {t.brand.slogan}
              </span>
            </div>

            <h1 className="mt-6 font-display italic font-light text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-tight">
              {t.home.welcomeTo}<br />
              <span className="not-italic font-normal">{t.brand.name}</span>
            </h1>

            <p className="mt-6 font-display text-xl md:text-2xl text-background/95">
              {t.brand.businessDescription.title}
            </p>
            <p className="mt-3 max-w-xl text-base md:text-lg text-background/80 leading-relaxed">
              {t.brand.businessDescription.body}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/ministerios" className="btn-primary bg-background text-ink hover:bg-gold hover:text-ink">
                {t.common.links.seeOurMinistries} <ArrowRight size={16} />
              </Link>
              <a href="#horarios" className="btn-outline text-background">
                {t.common.links.serviceSchedule}
              </a>
            </div>
          </div>
        </div>

        <div className="hidden md:block absolute right-12 top-1/2 -translate-y-1/2 text-sky/40 glow-cross">
          <Cross size={140} strokeWidth={0.6} />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-editorial grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <div className="eyebrow mb-5">{t.home.purposeEyebrow}</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05]">
              {t.home.purposeTitleBefore}
              <em className="text-primary">{t.home.purposeTitleEmphasis}</em>
              {t.home.purposeTitleAfter}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{t.home.purposeP1}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t.home.purposeP2}</p>
            <Link to="/nosotros" className="mt-8 inline-flex items-center gap-2 text-sm text-primary border-b border-primary pb-1 hover:gap-3 transition-all">
              {t.common.links.learnOurStory} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-5">
            <img src={purpose1} alt={t.home.purposeImgSanctuary} width={1024} height={1280} loading="lazy"
              className="rounded-sm aspect-[3/4] w-full object-cover mt-12" />
            <img src={purpose2} alt={t.home.purposeImgCommunity} width={1024} height={1280} loading="lazy"
              className="rounded-sm aspect-[3/4] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 md:py-32 border-y border-border">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <div className="eyebrow mb-4">{t.home.ministriesEyebrow}</div>
              <h2 className="font-display text-4xl md:text-5xl text-ink max-w-2xl leading-[1.05]">
                {t.home.ministriesTitle}
              </h2>
            </div>
            <Link to="/ministerios" className="inline-flex items-center gap-2 text-sm text-primary border-b border-primary pb-1 self-start md:self-end">
              {t.common.links.seeAll} <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3 border border-border">
            {t.ministerios.items.map((m) => {
              const Icon = ministryIcons[m.id];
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

      <section className="py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14">
            <SectionDivider className="mb-6" />
            <div className="eyebrow mb-3">{t.home.galleryEyebrow}</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink">{t.home.galleryTitle}</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            <img src={gallery4} alt={t.home.galleryAlts.youthPrayer} width={1600} height={1024} loading="lazy"
              className="md:col-span-8 aspect-[16/10] w-full object-cover rounded-sm" />
            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
              <img src={gallery1} alt={t.home.galleryAlts.praise} width={1024} height={1024} loading="lazy"
                className="aspect-square w-full object-cover rounded-sm" />
              <img src={gallery2} alt={t.home.galleryAlts.baptism} width={1024} height={1024} loading="lazy"
                className="aspect-square w-full object-cover rounded-sm" />
            </div>
            <img src={gallery3} alt={t.home.galleryAlts.children} width={1024} height={1024} loading="lazy"
              className="md:col-span-4 aspect-[4/3] w-full object-cover rounded-sm" />
            <div className="md:col-span-8 flex items-center justify-center bg-cream rounded-sm py-12 px-8 text-center">
              <div>
                <p className="font-display italic text-2xl md:text-3xl text-ink max-w-xl mx-auto leading-snug">
                  &ldquo;{t.home.scriptureQuote}&rdquo;
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">{t.home.scriptureRef}</p>
                <Link to="/galeria" className="mt-6 inline-flex items-center gap-2 text-sm text-primary border-b border-primary pb-1">
                  {t.common.links.seeFullGallery} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-background py-24 md:py-32">
        <div className="container-editorial">
          <div className="text-center mb-14">
            <div className="eyebrow mb-4 text-gold">{t.home.leadershipEyebrow}</div>
            <h2 className="font-display text-4xl md:text-5xl">{t.home.leadershipTitle}</h2>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {t.home.team.map((p, i) => (
              <div key={p.name} className="text-center">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-background/10">
                  <img src={teamImages[i]} alt={p.name} width={800} height={1024} loading="lazy"
                    className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="mt-6 font-display text-2xl">{p.name}</h3>
                <p className="text-xs uppercase tracking-[0.22em] text-gold mt-1">{p.title}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/nosotros" className="btn-outline text-background">
              {t.common.links.seeFullTeam}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="container-editorial grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {t.home.stats.map((s) => (
            <div key={s.l} className="py-12 md:py-16 px-6 text-center">
              <div className="font-display text-5xl md:text-6xl text-primary">{s.n}</div>
              <div className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="horarios" className="py-24 md:py-32 bg-cream">
        <div className="container-editorial grid gap-14 lg:grid-cols-2">
          <div>
            <SectionDivider className="mb-6 justify-start [&::before]:hidden" />
            <div className="eyebrow mb-4">{t.home.visitEyebrow}</div>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-[1.05]">
              {t.home.visitTitle}
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">{t.home.visitBody}</p>

            <div className="mt-10 space-y-6 text-sm">
              <div className="flex gap-4">
                <Clock size={18} className="text-primary mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-ink uppercase tracking-wider text-xs">{t.home.visitServices}</div>
                  <ul className="mt-2 space-y-1 text-muted-foreground">
                    {t.home.visitServiceTimes.map((time) => (
                      <li key={time}>{time}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <div className="text-muted-foreground whitespace-pre-line">{t.contacto.address}</div>
              </div>
              <div className="flex gap-4">
                <Phone size={18} className="text-primary mt-0.5 shrink-0" />
                <div className="text-muted-foreground">{t.contacto.phone}</div>
              </div>
              <div className="flex gap-4">
                <Mail size={18} className="text-primary mt-0.5 shrink-0" />
                <div className="text-muted-foreground">{t.contacto.email}</div>
              </div>
            </div>
          </div>

          <form className="bg-background border border-border p-8 md:p-10 rounded-sm space-y-5">
            <h3 className="font-display text-2xl text-ink">{t.home.writeUs}</h3>
            <p className="text-sm text-muted-foreground">{t.home.writeUsBody}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t.common.form.name} name="name" />
              <Field label={t.common.form.phone} name="phone" />
            </div>
            <Field label={t.common.form.email} name="email" type="email" />
            <div>
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{t.common.form.message}</label>
              <textarea rows={4} className="mt-2 w-full border-b border-border bg-transparent py-2 text-sm focus:border-primary outline-none resize-none" />
            </div>
            <button type="button" className="btn-primary w-full justify-center">{t.common.form.sendMessage}</button>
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
