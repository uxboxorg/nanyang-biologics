import * as React from "react";
import { Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-deep-proton text-white pt-20 lg:pt-[120px] pb-10 px-6 sm:px-[6vw]">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16 lg:mb-20">
          <div className="lg:col-span-2">
            <div className="font-serif text-2xl lg:text-3xl font-bold mb-6 lg:mb-8">Nanyang Biologics</div>
            <p className="text-white/75 text-base lg:text-lg leading-relaxed max-w-[45ch] mb-8 lg:mb-10">
              Decoding nature's vast therapeutic impact through AI-first drug discovery and biomedical validation.
            </p>
            <ul className="flex gap-5 list-none m-0 p-0" aria-label="Social media">
              <li>
                <a
                  href="#"
                  aria-label="Nanyang Biologics on LinkedIn"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-neural-teal hover:border-neural-teal transition-all"
                >
                  <Linkedin className="w-5 h-5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  aria-label="Nanyang Biologics on Twitter"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-neural-teal hover:border-neural-teal transition-all"
                >
                  <Twitter className="w-5 h-5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:partnerships@nanyangbiologics.com"
                  aria-label="Email Nanyang Biologics partnerships"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-neural-teal hover:border-neural-teal transition-all"
                >
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm uppercase tracking-[0.2em] mb-6 lg:mb-8 text-[#9ab9cc]">Platform</h2>
            <ul className="space-y-4 text-white/75 list-none m-0 p-0">
              <li><a href="#tabs-section" className="hover:text-white transition-colors">Atlas Library</a></li>
              <li><a href="#tabs-section" className="hover:text-white transition-colors">Discover AI</a></li>
              <li><a href="#tabs-section" className="hover:text-white transition-colors">Cure Pipeline</a></li>
              <li><a href="#tabs-section" className="hover:text-white transition-colors">Prevent Solutions</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm uppercase tracking-[0.2em] mb-6 lg:mb-8 text-[#9ab9cc]">Company</h2>
            <ul className="space-y-4 text-white/75 list-none m-0 p-0">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Newsroom</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="text-white/65 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Nanyang Biologics. All rights reserved.
          </div>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-6 md:gap-10 text-white/65 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </nav>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-neural-teal transition-all group"
          >
            <ArrowUp className="w-5 h-5 text-white group-hover:translate-y-[-2px] transition-transform" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
