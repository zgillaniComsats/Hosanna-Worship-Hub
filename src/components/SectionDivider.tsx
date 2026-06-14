import { Cross } from "./Cross";

export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`section-divider ${className}`}>
      <Cross size={14} strokeWidth={1.5} />
    </div>
  );
}
