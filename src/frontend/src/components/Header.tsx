import { LOGO_URL, navItems } from "../data/therapies";

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-peach/25 bg-background/85 backdrop-blur-md"
      data-ocid="header"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center"
          aria-label="L'Arrosoir — accueil"
          data-ocid="header.logo_link"
        >
          <img
            src={LOGO_URL}
            alt="L'Arrosoir"
            className="h-12 w-auto object-contain sm:h-14"
            loading="eager"
          />
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 sm:flex"
          data-ocid="header.nav"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-sm font-medium tracking-wide text-foreground/78 underline-offset-4 transition-colors duration-200 hover:text-peach-dark hover:underline focus-visible:outline-none focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              data-ocid={`header.nav.link.${item.label.toLowerCase()}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile nav: compact, still anchor-based */}
        <nav
          aria-label="Navigation principale"
          className="flex items-center gap-3 sm:hidden"
          data-ocid="header.nav.mobile"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-xs font-medium text-foreground/78 transition-colors hover:text-peach-dark"
              data-ocid={`header.nav.mobile.link.${item.label.toLowerCase()}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
