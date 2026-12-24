import Link from "next/link";
import { BRAND, NAV_LINKS } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl">{BRAND.name}</p>
          <p className="mt-2 max-w-md text-muted">{BRAND.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
          <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="hover:text-ink">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
