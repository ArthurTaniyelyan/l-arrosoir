import type { Therapy } from "../data/therapies";

type TherapyCardProps = {
  therapy: Therapy;
  index: number;
};

/* Formes de bulles irrégulières (blob shapes) — alternance organique douce */
const blobShape = ["blob-1", "blob-2", "blob-3", "blob-4", "blob-5"] as const;

export function TherapyCard({ therapy, index }: TherapyCardProps) {
  const shape = blobShape[index % blobShape.length];

  return (
    <a
      href={therapy.href}
      className={`surface-soft group flex h-full flex-col gap-3 ${shape} bg-peach-radial p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_oklch(var(--peach-dark)/0.4)] focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[oklch(var(--primary))] sm:p-7`}
      aria-label={`${therapy.name} — ${therapy.price}`}
      data-ocid={`therapy.card.${therapy.id}`}
    >
      <h4 className="font-display text-lg font-semibold leading-snug text-foreground">
        {therapy.name}
      </h4>
      {therapy.description && (
        <p className="font-body text-sm leading-relaxed text-foreground/70">
          {therapy.description}
        </p>
      )}
      <div className="mt-auto flex items-center justify-between gap-3 pt-3">
        <span className="font-body text-base font-semibold text-[oklch(var(--peach-dark))]">
          {therapy.price}
        </span>
        <span
          className="font-body text-xs font-medium text-foreground/60 transition-colors group-hover:text-[oklch(var(--peach-dark))]"
          aria-hidden="true"
        >
          En savoir plus →
        </span>
      </div>
      <span className="sr-only">Carte {index + 1}</span>
    </a>
  );
}
