import * as React from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import nvidiaLogo from "@/assets/NVIDIA_logo.svg";
import hpeLogo from "@/assets/Hewlett_Packard_Enterprise_logo_2025.svg";
import equinixLogo from "@/assets/Equinix_logo.svg";

export function About() {
  return (
    <section id="about" className="py-20 lg:py-[120px] px-6 sm:px-[6vw]">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="about-content"
        >
          <span className="font-sans uppercase tracking-[0.15em] text-xs font-semibold text-neural-teal mb-4 block">
            Our Mission
          </span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3.5rem)] leading-[1.1] mb-8 text-deep-proton">
            Decoding Nature.<br />Advancing Health
          </h2>
          <p className="text-lg leading-relaxed text-[#434d55] mb-10 lg:mb-12 max-w-[60ch]">
            Nanyang Biologics was founded on a powerful belief: AI is the key to unlock nature's vast therapeutic impact. By pairing one of the world's largest natural compound libraries with our proprietary AI platform and biomedical validation, we decode complex biological interactions to accelerate the discovery of first-in-class therapeutics and science-backed nutraceuticals.
          </p>
          <div className="mt-12 pt-10 border-t border-deep-proton/10">
            <span className="text-[0.7rem] uppercase tracking-[0.2em] font-bold text-[#4b5a66] mb-6 block">
              Supported by Industry Leaders
            </span>
            <ul className="flex flex-wrap items-center gap-x-12 gap-y-8 list-none m-0 p-0">
              <li>
                <img
                  src={equinixLogo}
                  alt="Equinix"
                  className="h-9 lg:h-[43px] w-auto opacity-75 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </li>
              <li>
                <img
                  src={nvidiaLogo}
                  alt="NVIDIA"
                  className="h-7 lg:h-8 w-auto opacity-75 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </li>
              <li>
                <img
                  src={hpeLogo}
                  alt="Hewlett Packard Enterprise"
                  className="h-[22px] lg:h-[29px] w-auto opacity-75 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.a
          href="https://youtu.be/V-JhZzkhCF4"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative block aspect-video rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.1)] group"
          aria-label="Play Nanyang Biologics introduction video (opens YouTube in new tab)"
        >
          <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
            <img
              src="https://images.unsplash.com/photo-1579154341098-e4e158cc7f55?auto=format&fit=crop&q=80&w=1600"
              alt="Scientist working in an advanced biotech laboratory"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" aria-hidden="true" />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center border border-white/60 transition-all duration-300 group-hover:bg-white/45 group-hover:scale-110"
            aria-hidden="true"
          >
            <Play className="w-8 h-8 text-white fill-white" />
          </div>
        </motion.a>
      </div>
    </section>
  );
}
