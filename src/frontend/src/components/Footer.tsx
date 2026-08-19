import { LOGO_URL, contact } from "../data/therapies";

export function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "larrosoir.eco",
  )}`;

  return (
    <footer
      id="contact"
      className="border-t border-peach/25 bg-[oklch(0.83_0.05_50)] text-foreground"
      data-ocid="footer"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4" data-ocid="footer.brand">
            <img
              src={LOGO_URL}
              alt="L'Arrosoir"
              className="h-14 w-auto object-contain"
              loading="lazy"
            />
            <p className="font-body text-sm leading-relaxed text-foreground/75">
              Accompagnements individuels à Noiraigue, dans la vallée de
              Travers. Un espace dédié au bien-être du corps et de l'esprit.
            </p>
            <p className="font-body text-sm leading-relaxed text-foreground/70">
              À l'avenir, L'Arrosoir souhaite également ouvrir ses portes à
              d'autres thérapeutes, pour faire grandir ce lieu d'échange et de
              soins.
            </p>
          </div>

          {/* Contact — clickable coordinates, no form */}
          <div className="flex flex-col gap-3" data-ocid="footer.contact">
            <h2 className="font-display text-lg font-semibold text-ink">
              Contact
            </h2>
            <ul className="flex flex-col gap-2.5 font-body text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 text-foreground/85 underline-offset-4 transition-colors hover:text-peach-dark hover:underline focus-visible:outline-none focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  data-ocid="footer.contact.email"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 text-foreground/85 underline-offset-4 transition-colors hover:text-peach-dark hover:underline focus-visible:outline-none focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  data-ocid="footer.contact.phone"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="text-foreground/85">
                {contact.addressLine}
                <br />
                {contact.addressCity}
              </li>
            </ul>
          </div>

          {/* Navigation anchors */}
          <div className="flex flex-col gap-3" data-ocid="footer.nav">
            <h2 className="font-display text-lg font-semibold text-ink">
              Accompagnements
            </h2>
            <ul className="flex flex-col gap-2 font-body text-sm">
              <li>
                <a
                  href="#christa"
                  className="text-foreground/85 underline-offset-4 transition-colors hover:text-peach-dark hover:underline"
                  data-ocid="footer.nav.link.christa"
                >
                  Christa Weber
                </a>
              </li>
              <li>
                <a
                  href="#arthur"
                  className="text-foreground/85 underline-offset-4 transition-colors hover:text-peach-dark hover:underline"
                  data-ocid="footer.nav.link.arthur"
                >
                  Arthur Avedis
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-3 border-t border-peach/20 pt-6 sm:flex-row sm:items-center sm:justify-between"
          data-ocid="footer.bottom"
        >
          <p className="font-body text-xs text-foreground/60">
            © {year} L'Arrosoir. Tous droits réservés.
          </p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-foreground/60 underline-offset-4 transition-colors hover:text-peach-dark hover:underline"
            data-ocid="footer.attribution"
          >
            © {year}. Built with love using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
