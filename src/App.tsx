/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Stats } from "./components/Stats";
import { TabsSection } from "./components/TabsSection";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { GlobalScene } from "./components/GlobalScene";

export default function App() {
  return (
    <div className="min-h-screen font-sans relative">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <GlobalScene />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Stats />
        <TabsSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

