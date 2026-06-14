import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType, ReactNode } from "react";
import { PageHero } from "@/components/PageHero";
import { Clock, Mail, MapPin, Phone, Facebook, Instagram, Youtube } from "lucide-react";
import { usePageSeo, useTranslations } from "@/lib/i18n";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Centro de Adoración Hosanna" },
      { name: "description", content: "Encuéntranos, escríbenos o llámanos. Horarios de servicio, dirección y datos de contacto de Centro de Adoración Hosanna." },
      { property: "og:title", content: "Contacto — Hosanna" },
      { property: "og:description", content: "Estamos aquí para recibirte." },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const t = useTranslations();
  usePageSeo("contacto");

  return (
    <>
      <PageHero
        eyebrow={t.contacto.heroEyebrow}
        title={t.contacto.heroTitle}
        description={t.contacto.heroDescription}
      />

      <section className="py-20 md:py-28">
        <div className="container-editorial grid gap-14 lg:grid-cols-2">
          <div>
            <div className="eyebrow mb-4">{t.contacto.infoEyebrow}</div>
            <h2 className="font-display text-3xl md:text-4xl text-ink leading-tight">
              {t.contacto.infoTitle}
            </h2>

            <div className="mt-10 space-y-7 text-sm">
              <Info icon={Clock} title={t.contacto.serviceSchedule}>
                <span className="whitespace-pre-line">{t.contacto.serviceTimes}</span>
              </Info>
              <Info icon={MapPin} title={t.footer.visitUs}>
                <span className="whitespace-pre-line">{t.contacto.address}</span>
              </Info>
              <Info icon={Phone} title={t.common.form.phone}>{t.contacto.phone}</Info>
              <Info icon={Mail} title={t.common.form.email}>{t.contacto.email}</Info>
            </div>

            <div className="mt-10">
              <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground mb-4">{t.contacto.followUs}</div>
              <div className="flex gap-3">
                <Social Icon={Facebook} />
                <Social Icon={Instagram} />
                <Social Icon={Youtube} />
              </div>
            </div>

            <div className="mt-10 aspect-[16/10] w-full bg-cream border border-border rounded-sm flex items-center justify-center text-muted-foreground text-sm relative overflow-hidden">
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage:
                  "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }} />
              <div className="relative flex items-center gap-2">
                <MapPin size={16} className="text-primary" /> {t.contacto.mapPlaceholder}
              </div>
            </div>
          </div>

          <form className="bg-background border border-border p-8 md:p-10 rounded-sm space-y-5 h-fit">
            <h3 className="font-display text-2xl text-ink">{t.contacto.formTitle}</h3>
            <p className="text-sm text-muted-foreground">{t.contacto.formBody}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t.common.form.name} name="name" />
              <Field label={t.common.form.phone} name="phone" />
            </div>
            <Field label={t.common.form.email} name="email" type="email" />
            <Field label={t.common.form.subject} name="subject" />
            <div>
              <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{t.common.form.message}</label>
              <textarea rows={5} className="mt-2 w-full border-b border-border bg-transparent py-2 text-sm focus:border-primary outline-none resize-none" />
            </div>
            <button type="button" className="btn-primary w-full justify-center">{t.common.form.sendMessage}</button>
          </form>
        </div>
      </section>
    </>
  );
}

function Info({ icon: Icon, title, children }: { icon: ComponentType<{ size?: number; className?: string }>; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <Icon size={18} className="text-primary mt-0.5 shrink-0" />
      <div>
        <div className="font-medium text-ink uppercase tracking-wider text-xs">{title}</div>
        <div className="mt-2 text-muted-foreground leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function Social({ Icon }: { Icon: ComponentType<{ size?: number }> }) {
  return (
    <a href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
      <Icon size={16} />
    </a>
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
