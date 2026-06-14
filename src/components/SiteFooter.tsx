import { Link } from "@tanstack/react-router";
import { Cross } from "./Cross";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { useTranslations } from "@/lib/i18n";

export function SiteFooter() {
  const t = useTranslations();

  return (
    <footer className="border-t border-border bg-ink text-background/85">
      <div className="container-editorial py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background/10 text-background">
              <Cross size={20} strokeWidth={1.5} />
            </span>
            <div className="leading-tight">
              <div className="font-display text-2xl">{t.brand.name}</div>
              <div className="text-[0.65rem] uppercase tracking-[0.28em] text-background/55">
                {t.brand.slogan}
              </div>
            </div>
          </div>
          <p className="mt-4 font-display text-lg text-background/90">{t.brand.businessDescription.title}</p>
          <p className="mt-3 max-w-md text-sm text-background/65 leading-relaxed">
            {t.brand.businessDescription.body}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 hover:bg-background/10"><Facebook size={16} /></a>
            <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 hover:bg-background/10"><Instagram size={16} /></a>
            <a href="#" aria-label="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-background/20 hover:bg-background/10"><Youtube size={16} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-background/55">{t.footer.visitUs}</h4>
          <p className="mt-4 text-sm leading-relaxed text-background/80">
            {t.footer.addressLine1}<br />{t.footer.addressLine2}
          </p>
          <p className="mt-3 text-sm text-background/80">
            {t.footer.phone}<br />{t.footer.email}
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-background/55">{t.footer.services}</h4>
          <ul className="mt-4 space-y-2 text-sm text-background/80">
            {t.footer.serviceTimes.map((time) => (
              <li key={time}>{time}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="container-editorial flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between text-xs text-background/55">
          <div>© {new Date().getFullYear()} {t.brand.name}. {t.footer.copyright}</div>
          <div className="flex gap-5">
            <Link to="/nosotros" className="hover:text-background">{t.common.nav.about}</Link>
            <Link to="/contacto" className="hover:text-background">{t.common.nav.contact}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
