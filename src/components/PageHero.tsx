import type { ReactNode } from "react";
import { Cross } from "./Cross";

type Props = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
};

export function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="border-b border-border bg-primary/5">
      <div className="container-editorial pt-24 pb-20 md:pt-32 md:pb-28 text-center">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary/8 text-primary">
          <Cross size={20} strokeWidth={1.4} />
        </div>
        <div className="eyebrow mb-5">{eyebrow}</div>
        <h1 className="text-5xl md:text-7xl text-ink max-w-3xl mx-auto italic font-light">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
