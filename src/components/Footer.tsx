"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Phone, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import bagheeraLogo from "@/assets/bagheera-emblem.png";

const Footer = () => (
  <footer className="bg-[#4A0808] text-[#F3EAD9] relative overflow-hidden border-t border-[#C9A24B]/25">
    <div className="container py-12 md:py-16 relative z-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
        {/* Brand Section */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative w-12 h-12 shrink-0 rounded-full overflow-hidden border border-[#C9A24B]/45 shadow-md">
              <Image
                src={bagheeraLogo}
                alt="Bagheera Delhi"
                fill
                className="object-cover scale-[1.04]"
              />
            </div>
            <h3 className="font-poster font-black text-2xl tracking-[0.04em] uppercase text-white leading-none">
              Bagheera Delhi
            </h3>
          </div>
          <p className="text-[#F3EAD9]/75 text-sm leading-relaxed mb-6">
            Hudson Lane&apos;s OG hangout spot — bold food, killer vibes, and late-night party scenes for the whole squad.
          </p>
          <div className="flex gap-3">
            <a
              href={BUSINESS_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white/10 border border-[#C9A24B]/40 flex items-center justify-center text-white hover:bg-[#9A0500] hover:border-[#9A0500] transition-all duration-300"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-5 text-[11px] uppercase tracking-[0.2em] text-[#C9A24B]">
            Navigate
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              { to: "/", label: "Home" },
              { to: "/menu", label: "Menu" },
              { to: "/sheesha", label: "Sheesha" },
              { to: "/about", label: "About" },
              { to: "/gallery", label: "Gallery" },
              { to: "/blog", label: "Blog" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  href={l.to}
                  className="text-[#F3EAD9]/80 hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Items */}
        <div>
          <h4 className="font-semibold mb-5 text-[11px] uppercase tracking-[0.2em] text-[#C9A24B]">
            Crowd Favourites
          </h4>
          <ul className="space-y-3 text-sm text-[#F3EAD9]/80">
            <li className="hover:text-white transition-colors cursor-default">
              Peri Peri Tikka
            </li>
            <li className="hover:text-white transition-colors cursor-default">
              Chicken Nachos
            </li>
            <li className="hover:text-white transition-colors cursor-default">
              Moradabadi Biryani
            </li>
            <li className="hover:text-white transition-colors cursor-default">
              Tandoori Momos
            </li>
            <li className="hover:text-white transition-colors cursor-default">
              Bagheera Sangriya
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-semibold mb-5 text-[11px] uppercase tracking-[0.2em] text-[#C9A24B]">
            Visit Us
          </h4>
          <ul className="space-y-4 text-sm text-[#F3EAD9]/80">
            <li>
              <a
                href={BUSINESS_CONFIG.maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-white transition-colors"
              >
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#C9A24B]" />
                <span className="leading-relaxed">
                  {BUSINESS_CONFIG.address.full}
                </span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${BUSINESS_CONFIG.contact.phone}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <Phone size={16} className="shrink-0 text-[#C9A24B]" />
                <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#F3EAD9]/15 mt-10 md:mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[11px] text-[#F3EAD9]/60 tracking-widest uppercase">
          © {new Date().getFullYear()} Bagheera Delhi • Hudson Lane
        </p>
        <p className="text-[11px] text-[#F3EAD9]/60 tracking-widest uppercase">
          Open Daily: {BUSINESS_CONFIG.hours.open} – {BUSINESS_CONFIG.hours.close}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
