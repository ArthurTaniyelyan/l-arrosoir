import type { Therapist } from "../data/therapies";
import { TherapyCard } from "./TherapyCard";

type TherapistSectionProps = {
  therapist: Therapist;
};

/* Index des formes de bulles — variété organique douce entre thérapeutes */
const blobShape = ["blob-1", "blob-2", "blob-3", "blob-4", "blob-5"] as const;

export function TherapistSection({ therapist }: TherapistSectionProps) {
  const shape = blobShape[therapist.id === "christa" ? 0 : 2];

  return (
    <section
      id={therapist.anchorId}
      className="scroll-mt-24 py-16 sm:py-24"
      data-ocid={`therapist.section.${therapist.id}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-14">
          {/* Photo en bulle irrégulière + halo rose-pêche + nom stylé */}
          <div
            className="flex flex-col items-center gap-6 lg:items-start"
            data-ocid={`therapist.photo.${therapist.id}`}
          >
            <div className="relative">
              {/* Halo rose-pêche radial derrière la photo */}
              <div
                className={`photo-halo ${shape} relative overflow-hidden bg-peach-light`}
                aria-hidden="true"
              >
                <img
                  src={therapist.photoUrl}
                  alt={therapist.photoAlt}
                  className={`aspect-[4/5] w-56 object-cover sm:w-64 ${shape}`}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Nom du thérapeute — grand, Lora, trait décoratif courbé dessous */}
            <div className="flex flex-col items-center gap-1 lg:items-start">
              <h2 className="name-underline font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                {therapist.fullName}
              </h2>
            </div>
          </div>

          {/* Texte + thérapies */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-[oklch(var(--peach-dark))]">
                {therapist.role}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {therapist.presentation.map((para) => (
                <p
                  key={para}
                  className="font-body text-base leading-relaxed text-foreground/80"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-2">
              <h3 className="name-underline-wave font-display text-xl font-semibold text-foreground">
                Accompagnements
              </h3>
              <div
                className="mt-6 grid gap-5 sm:grid-cols-2"
                data-ocid={`therapist.therapies.${therapist.id}`}
              >
                {therapist.therapies.map((therapy, i) => (
                  <TherapyCard key={therapy.id} therapy={therapy} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
