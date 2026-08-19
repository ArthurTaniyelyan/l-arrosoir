import { Layout } from "./components/Layout";
import { TherapistSection } from "./components/TherapistSection";
import { therapists } from "./data/therapies";

export default function App() {
  return (
    <Layout>
      {/* Hero / page title — fond unifié au corail du logo L'Arrosoir */}
      <section
        className="relative overflow-hidden bg-[oklch(0.83_0.05_50)] py-20 sm:py-28"
        data-ocid="hero.section"
      >
        {/* Bulles décoratives organiques en arrière-plan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 blob-2 bg-peach-light/40 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 blob-4 bg-peach-soft/30 blur-2xl"
        />

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-peach-dark">
            L'Arrosoir · Noiraigue
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl md:text-6xl">
            Accompagnements individuels
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-display text-xl font-normal italic leading-relaxed text-foreground/75 sm:text-2xl">
            Un espace de bien-être au cœur de la vallée de Travers, où le corps
            et l'esprit trouvent leur rythme.
          </p>
        </div>
      </section>

      {/* Therapist sections */}
      {therapists.map((t) => (
        <TherapistSection key={t.id} therapist={t} />
      ))}

      {/* Bloc final — Méthode Kneipp et nutrition (après la section d'Arthur Avedis) */}
      <section className="py-16 sm:py-24" data-ocid="kneipp-nutrition.section">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
            Méthode Kneipp et nutrition
          </h2>
          <p className="mt-6 font-body text-base leading-relaxed text-foreground/80 sm:text-lg">
            La méthode Kneipp et la nutrition font partie du cadre global du
            travail et de l'approche de L'Arrosoir. Elles sont abordées dans les
            cours collectifs, les ateliers, les stages, les week-ends et les
            voyages, et peuvent également nourrir les échanges au fil des
            accompagnements.
          </p>
        </div>
      </section>
    </Layout>
  );
}
