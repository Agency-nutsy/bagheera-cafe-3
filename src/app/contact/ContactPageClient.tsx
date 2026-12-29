"use client";

import { MapPin, Phone, MessageCircle, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import QuickBookingForm from "@/components/QuickBookingForm";
import BurgundyWaveSection from "@/components/BurgundyWaveSection";
import { BUSINESS_CONFIG } from "@/config/business";

export default function ContactPageClient() {
  return (
    <div className="relative pt-20 md:pt-24 bg-parchment text-[#252525] min-h-screen">
      {/* Compact Header */}
      <div className="container max-w-4xl relative z-10 pb-6 md:pb-8">
        <ScrollReveal>
          <div className="text-center">
            <p className="font-serif italic text-lg md:text-xl text-[#4A0808]/80 mb-1">
              Get in touch
            </p>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-[#252525] tracking-[-0.025em]">
              Plan Ban Raha Hai?
            </h1>
            <p className="text-[#252525]/70 mt-2 max-w-md mx-auto text-xs sm:text-sm">
              3 taps to lock your table — or call us directly at {BUSINESS_CONFIG.contact.phoneDisplay}.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Patterned #4A0808 Dark Burgundy Backdrop Behind Compact Booking Form */}
      <div className="relative bg-[#4A0808] overflow-hidden">
        {/* Diagonal Champagne Pattern Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(201,162,75,0.09) 0px, rgba(201,162,75,0.09) 2px, transparent 2px, transparent 20px)",
          }}
        />
        {/* Top wave from parchment */}
        <div className="w-full overflow-hidden leading-none bg-parchment relative z-10">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-7 md:h-11 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0,24 C320,52 640,0 960,28 C1180,46 1340,30 1440,18 L1440,48 L0,48 Z"
              fill="#4A0808"
            />
          </svg>
        </div>

        <div className="container max-w-xl relative z-10 py-6 md:py-9">
          <QuickBookingForm />
        </div>

        {/* Bottom wave back to parchment */}
        <div className="w-full overflow-hidden leading-none relative z-10">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-7 md:h-11 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0,18 C360,50 720,0 1080,30 C1260,44 1380,32 1440,22 L1440,48 L0,48 Z"
              fill="#F3EAD9"
            />
          </svg>
        </div>
      </div>

      {/* Direct Buttons + Address & Map */}
      <div className="container max-w-4xl relative z-10 py-12 md:py-16">
        <ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg mx-auto mb-10">
            <motion.a
              href={`tel:${BUSINESS_CONFIG.contact.phone}`}
              className="flex items-center justify-center gap-2.5 rounded-full bg-[#9A0500] text-white px-6 py-4 font-bold text-sm md:text-base shadow-[0_10px_24px_rgba(154,5,0,0.28)] hover:bg-[#4A0808] transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone size={18} /> Call Now
            </motion.a>
            <motion.a
              href={BUSINESS_CONFIG.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-full bg-[#252525] text-white px-6 py-4 font-bold text-sm md:text-base shadow-lg hover:bg-[#4A0808] transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle size={18} /> WhatsApp Us
            </motion.a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ScrollReveal direction="left">
            <div className="space-y-4">
              <a
                href={BUSINESS_CONFIG.maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#FAF5EB] border border-[#4A0808]/12 hover:border-[#9A0500] transition-colors shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#9A0500]/12 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-[#9A0500]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#252525] text-xs uppercase tracking-widest mb-1">
                    Location
                  </h4>
                  <p className="text-sm text-[#252525]/75 leading-relaxed">
                    {BUSINESS_CONFIG.address.full}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${BUSINESS_CONFIG.contact.phone}`}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#FAF5EB] border border-[#4A0808]/12 hover:border-[#9A0500] transition-colors shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#9A0808]/12 flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-[#9A0500]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#252525] text-xs uppercase tracking-widest mb-1">
                    Direct Line
                  </h4>
                  <p className="text-sm text-[#252525]/75 font-medium">
                    {BUSINESS_CONFIG.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#4A0808] hover:bg-[#9A0500] transition-colors shadow-md"
              >
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Instagram size={20} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#F3EAD9]/80 text-xs uppercase tracking-widest mb-0.5">
                    Instagram
                  </h4>
                  <p className="text-sm text-white font-bold">@bagheera_delhi</p>
                </div>
              </a>
            </div>
          </ScrollReveal>

          <div className="relative w-full">
            <iframe
              src={BUSINESS_CONFIG.maps.embed}
              width="400"
              height="300"
              className="w-full h-[320px] sm:h-[360px] md:h-full md:min-h-[340px] rounded-3xl border border-[#4A0808]/15 bg-[#FAF5EB] shadow-[0_16px_40px_rgba(74,8,8,0.1)] block"
              style={{ width: "100%", minWidth: "100%", minHeight: "320px", border: 0, display: "block" }}
              allowFullScreen
              loading="eager"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Bagheera Delhi Location Map"
            />
            <a
              href={BUSINESS_CONFIG.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#4A0808] hover:bg-[#9A0500] text-[#F3EAD9] text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 shadow-lg transition-colors"
            >
              <MapPin size={13} /> Open in Maps
            </a>
          </div>
        </div>
      </div>

      {/* Signature Wavy Dark Burgundy Banner */}
      <BurgundyWaveSection>
        <div className="container max-w-4xl text-center">
          <span className="inline-block -rotate-2 bg-white text-[#9A0500] font-bold text-[11px] uppercase tracking-widest px-3.5 py-1 rounded-full mb-4 shadow-md">
            Weekend Rush Warning
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.06] tracking-[-0.025em] mb-4">
            Table Nahi Milega Agar Late Aaye.
          </h2>
          <p className="text-[#F3EAD9]/80 text-sm sm:text-base max-w-xl mx-auto mb-7 leading-relaxed">
            Friday aur Saturday raat ko Hudson Lane housefull hota hai — call karo ya WhatsApp drop karo aur apna spot lock karo.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`tel:${BUSINESS_CONFIG.contact.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#252525] hover:bg-[#9A0500] hover:text-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition-all shadow-xl"
            >
              <Phone size={16} /> Call {BUSINESS_CONFIG.contact.phoneDisplay}
            </a>
            <a
              href={BUSINESS_CONFIG.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3EAD9]/40 text-white hover:bg-white/10 px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition-all"
            >
              <MessageCircle size={16} /> Book on WhatsApp
            </a>
          </div>
        </div>
      </BurgundyWaveSection>
    </div>
  );
}
