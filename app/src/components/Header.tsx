import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, profile } from "../data/content";
import { useActiveSection } from "../lib/useActiveSection";
import { useTheme } from "../lib/useTheme";

const sectionIds = navigation.map((item) => item.id);
const iconButton =
  "grid size-11 place-items-center rounded-md text-muted transition-colors hover:text-text";

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" onClick={() => setOpen(false)} className="font-semibold">
          {profile.name}
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="mr-3 hidden lg:block">
            <ul className="flex gap-6">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className="block border-b-2 border-transparent py-1 text-base text-muted transition-colors hover:text-text aria-[current]:border-accent aria-[current]:text-text"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={toggle}
            className={iconButton}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`${iconButton} -mr-3 lg:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-auto bg-bg px-5 pt-3 sm:px-8 lg:hidden"
      >
        <ul>
          {navigation.map(({ id, label }) => (
            <li key={id} className="border-b border-line">
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-4 text-lg font-medium">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-accent" />
    </header>
  );
}
