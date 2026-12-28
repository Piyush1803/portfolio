import Link from "next/link";
import { Mark } from "@/components/ui/icons";
import { profile, sections } from "@/content/profile";
import { Battery } from "./battery";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#about", label: sections.about.title },
  { href: "/#experience", label: sections.experience.title },
  { href: "/#skills", label: sections.skills.title },
  { href: "/#projects", label: sections.projects.title },
  { href: "/#open-source", label: sections.openSource.title },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground">
      <div className="shell flex h-16 items-center gap-2">
        <Link href="/" className="mr-auto flex min-h-11 items-center gap-2 font-medium">
          <span className="text-charge-ink">
            <Mark />
          </span>
          <span className="whitespace-nowrap max-[26rem]:sr-only">{profile.name}</span>
        </Link>
        <nav aria-label="Sections" className="mr-4 hidden lg:block">
          <ul className="flex">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center px-3 text-[0.9375rem] text-muted hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Battery href="/#contact" />
        <ThemeToggle />
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
