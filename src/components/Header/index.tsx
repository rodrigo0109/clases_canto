"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Clases", href: "#clases" },
  { label: "Alumnos", href: "#alumnos" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Música", href: "#musica" },
];

const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The Sanity Studio route owns its entire screen — don't render our
  // site header on top of it.
  if (pathname?.startsWith("/studio")) return null;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b-2 border-eva-text/[0.22] bg-eva-bg">
      <div className="container flex h-[60px] items-center justify-between gap-4">
        <Link
          href="#inicio"
          className={`max-w-[200px] truncate font-sequel text-lg font-bold tracking-wide text-eva-text transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          EVA <span className="text-eva-accent-700">— Estudio de canto</span>
        </Link>

        <nav className="hidden shrink-0 items-center gap-6 text-sm font-semibold md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-eva-text transition-colors hover:text-eva-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-9 w-9 shrink-0 items-center justify-center text-eva-text md:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t-2 border-eva-text/[0.22] bg-eva-bg px-4 py-4 text-sm font-semibold md:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-eva-text transition-colors hover:text-eva-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
