import * as React from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";

export function Contact() {
  const [status, setStatus] = React.useState<null | "sent">(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sent");
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-[120px] px-6 sm:px-[6vw] bg-liquid-glass/30 backdrop-blur-sm"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans uppercase tracking-[0.25em] text-[0.7rem] font-bold text-[#3d5a6f] mb-4 block">
              Global Partnerships
            </span>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[1.05] mb-8 lg:mb-10 text-deep-proton"
            >
              Accelerating<br />Biomedical<br />Breakthroughs
            </h2>
            <p className="text-lg lg:text-xl text-deep-proton/80 mb-10 lg:mb-14 max-w-[55ch] leading-relaxed">
              Partner with our AI-first discovery engine to screen, prioritize, and optimize therapeutic candidates with unprecedented precision.
            </p>

            <ul className="space-y-7 list-none m-0 p-0">
              <li className="flex items-start gap-5 group">
                <div
                  className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-deep-proton/10 group-hover:bg-neural-teal group-hover:text-white transition-all duration-300"
                  aria-hidden="true"
                >
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-deep-proton mb-1">Email Us</h3>
                  <a
                    href="mailto:partnerships@nanyangbiologics.com"
                    className="text-deep-proton/75 hover:text-deep-proton transition-colors"
                  >
                    partnerships@nanyangbiologics.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-5 group">
                <div
                  className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-deep-proton/10 group-hover:bg-neural-teal group-hover:text-white transition-all duration-300"
                  aria-hidden="true"
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-deep-proton mb-1">Global Headquarters</h3>
                  <p className="text-deep-proton/75">Nanyang Technological University</p>
                  <p className="text-deep-proton/75">Singapore 639798</p>
                  <p className="text-deep-proton/60 text-sm mt-1">Biopolis Research Hub, Singapore</p>
                </div>
              </li>

              <li className="flex items-start gap-5 group">
                <div
                  className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-deep-proton/10 group-hover:bg-neural-teal group-hover:text-white transition-all duration-300"
                  aria-hidden="true"
                >
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-deep-proton mb-1">Call Us</h3>
                  <a href="tel:+6567911744" className="text-deep-proton/75 hover:text-deep-proton transition-colors">
                    +65 6791 1744
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full"
          >
            <div className="glass-panel overflow-hidden h-[320px] sm:h-[380px] lg:h-[400px] relative group rounded-2xl border border-white/40 shadow-xl">
              <iframe
                title="Map of Nanyang Technological University, Singapore"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.724726487!2d103.6806!3d1.3483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da0f8000000001%3A0x1d0f800000000000!2sNanyang%20Technological%20University!5e0!3m2!1sen!2ssg!4v1710000000000!5m2!1sen!2ssg"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) contrast(1.1) opacity(0.9) invert(0.05)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/20 rounded-2xl" aria-hidden="true"></div>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5" noValidate>
              <div>
                <label htmlFor="contact-name" className="sr-only">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-required="true"
                  placeholder="Full Name"
                  className="w-full bg-white/60 backdrop-blur-md border border-white/70 rounded-full px-7 py-3.5 text-deep-proton placeholder:text-deep-proton/55 focus:outline-none focus:ring-2 focus:ring-neural-teal/40 focus:border-neural-teal transition-all shadow-sm font-sans"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="sr-only">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                  placeholder="Email Address"
                  className="w-full bg-white/60 backdrop-blur-md border border-white/70 rounded-full px-7 py-3.5 text-deep-proton placeholder:text-deep-proton/55 focus:outline-none focus:ring-2 focus:ring-neural-teal/40 focus:border-neural-teal transition-all shadow-sm font-sans"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="contact-message" className="sr-only">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  aria-required="true"
                  placeholder="Your Message"
                  className="w-full bg-white/60 backdrop-blur-md border border-white/70 rounded-[1.5rem] px-7 py-5 text-deep-proton placeholder:text-deep-proton/55 focus:outline-none focus:ring-2 focus:ring-neural-teal/40 focus:border-neural-teal transition-all resize-none shadow-sm font-sans"
                ></textarea>
              </div>
              <button
                type="submit"
                className="md:col-span-2 bg-neural-teal text-white px-10 py-4 rounded-full font-bold flex items-center justify-center gap-3 hover:bg-[#53758b] hover:shadow-lg hover:translate-y-[-2px] transition-all group active:scale-[0.98] font-sans"
              >
                Send Inquiry
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <div className="md:col-span-2" aria-live="polite" role="status">
                {status === "sent" && (
                  <p className="text-sm text-[#0f5e3b] bg-[#d9f3e4] border border-[#10b981]/40 px-4 py-3 rounded-xl">
                    Thank you — your inquiry has been received. We'll be in touch shortly.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
