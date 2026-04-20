import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { cn } from "../lib/utils";

const tabs = [
  {
    id: "atlas",
    label: "Atlas",
    tag: "Natural Compound Library",
    title: "Nature's Molecular Map",
    description: "Vecurate™ is one of the world's largest natural compound libraries with over 10 million AI-curated natural ingredients including plants, fungi and algae.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "discover",
    label: "Discover",
    tag: "Drug Discovery Platform",
    title: "AI-First, Not AI-Enhanced",
    description: "Vecura™ AI platform powered by DTIGN identifies drug and nutraceutical candidates with higher speed and accuracy.",
    image: "https://images.pexels.com/photos/9574421/pexels-photo-9574421.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "cure",
    label: "Cure",
    tag: "Therapeutic Pipeline",
    title: "Bench-to-Bedside Breakthroughs",
    description: "Six therapeutic candidates advancing through preclinical development across oncology, cardiovascular, and mental health, including first-in-class DNA repair targeting therapeutics.",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "prevent",
    label: "Prevent",
    tag: "Longevity Solutions",
    title: "Longevity Solutions",
    description: "CareViva™ nutraceutical platform targeting cancer and metabolic disease.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=800",
  },
];

export function TabsSection() {
  const [activeTab, setActiveTab] = React.useState(tabs[0].id);
  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const handleKey = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    let nextIndex = index;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;
    const nextId = tabs[nextIndex].id;
    setActiveTab(nextId);
    tabRefs.current[nextId]?.focus();
  };

  return (
    <section id="tabs-section" className="py-20 lg:py-[120px] bg-white" aria-labelledby="tabs-heading">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-[6vw]">
        <h2 id="tabs-heading" className="sr-only">Pipeline</h2>
        <div
          role="tablist"
          aria-label="Pipeline sections"
          className="flex flex-wrap justify-center gap-6 sm:gap-10 lg:gap-20 mb-12 lg:mb-16 border-b border-[#e5e7eb]"
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[tab.id] = el; }}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleKey(e, i)}
              className={cn(
                "font-serif text-lg lg:text-2xl pb-4 relative transition-colors duration-300",
                activeTab === tab.id ? "text-deep-proton" : "text-[#667581] hover:text-deep-proton"
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-neural-teal"
                  aria-hidden="true"
                />
              )}
            </button>
          ))}
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {tabs.map((tab) => (
              activeTab === tab.id && (
                <motion.div
                  key={tab.id}
                  role="tabpanel"
                  id={`panel-${tab.id}`}
                  aria-labelledby={`tab-${tab.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center"
                >
                  <div className="tab-text">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#dfe7ed] text-[#3d5a6f] text-[0.7rem] font-bold uppercase tracking-wider mb-4">
                      {tab.tag}
                    </span>
                    <h3 className="font-serif text-[clamp(1.8rem,2.5vw,2.5rem)] leading-[1.1] mb-6 text-deep-proton">
                      {tab.title}
                    </h3>
                    <p className="text-base lg:text-lg leading-relaxed text-[#4b5563] mb-8 max-w-[60ch]">
                      {tab.description}
                    </p>
                    <button
                      type="button"
                      className="font-semibold text-[#486a85] hover:text-deep-proton inline-flex items-center gap-2 group transition-colors bg-transparent"
                      aria-label={`Learn more about ${tab.title}`}
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="h-[300px] sm:h-[360px] lg:h-[400px] rounded-xl overflow-hidden relative bg-[#c8d8e2] group">
                    <img
                      src={tab.image}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <span
                      className="absolute bottom-5 right-5 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
                      aria-hidden="true"
                    >
                      <Plus className="w-5 h-5 text-deep-proton" />
                    </span>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
