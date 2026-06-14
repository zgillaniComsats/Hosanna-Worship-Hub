import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Cross } from "./Cross";
import { LanguageToggle } from "./LanguageToggle";
import { useTranslations } from "@/lib/i18n";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const t = useTranslations();

  const links = [
    { to: "/", label: t.common.nav.home },
    { to: "/nosotros", label: t.common.nav.about },
    { to: "/ministerios", label: t.common.nav.ministries },
    { to: "/eventos", label: t.common.nav.events },
    { to: "/galeria", label: t.common.nav.gallery },
    { to: "/contacto", label: t.common.nav.contact },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-editorial flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105">
            <Cross size={18} strokeWidth={1.6} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg tracking-tight text-ink">{t.brand.nameShort}</span>
            <span className="text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground">
              {t.brand.subtitle}
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm tracking-wide text-foreground/75 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <Link to="/contacto" className="hidden md:inline-flex btn-primary">
            {t.common.cta.visitUs}
          </Link>
          <button
            type="button"
            aria-label={t.common.cta.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-border"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-editorial flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm tracking-wide text-foreground/80"
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center gap-3">
              <LanguageToggle />
              <Link to="/contacto" onClick={() => setOpen(false)} className="btn-primary">
                {t.common.cta.visitUs}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
