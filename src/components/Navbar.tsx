import * as React from "react";
import { cn } from "../lib/utils";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#stats", label: "Platform" },
  { href: "#tabs-section", label: "Pipeline" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed top-0 w-full px-6 sm:px-[6vw] py-4 sm:py-6 flex justify-between items-center gap-4 z-[100] transition-all duration-300",
        scrolled && "bg-liquid-glass/85 backdrop-blur-md py-3 sm:py-4 border-b border-white/30"
      )}
    >
      <a
        href="#hero"
        className="font-serif text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight shrink min-w-0 truncate"
        aria-label="Nanyang Biologics — back to top"
      >
        Nanyang Biologics
      </a>
      <ul className="hidden md:flex gap-8 lg:gap-10 list-none m-0 p-0">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-sm font-medium opacity-80 hover:opacity-100 hover:text-neural-teal transition-all"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="bg-neural-teal text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shadow-[0_4px_20px_rgba(100,140,166,0.3)] hover:translate-y-[-2px] hover:shadow-[0_8px_30px_rgba(100,140,166,0.5)] hover:bg-[#53758b] transition-all duration-300"
      >
        <span className="hidden sm:inline">Partner With Us</span>
        <span className="sm:hidden">Partner</span>
      </a>
    </nav>
  );
}
