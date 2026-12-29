"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_CONFIG } from "@/config/business";
import { useAppLoaded } from "@/components/AppShell";
import QuickBookingForm from "@/components/QuickBookingForm";
import bagheeraLogo from "@/assets/bagheera-emblem-burgundy.png";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/sheesha", label: "Sheesha" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { isLoaded } = useAppLoaded();

  useEffect(() => {
    if (!bookingOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBookingOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [bookingOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const showSolid = scrolled || !isHome;

  return (
    <motion.nav
      initial={{ y: -90, opacity: 0 }}
      animate={isLoaded ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
      transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        showSolid
          ? "bg-[#F3EAD9]/95 backdrop-blur-md border-b border-[#4A0808]/12 shadow-[0_6px_24px_rgba(74,8,8,0.08)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Stylish Editorial Brand Lockup: Burgundy Lion Emblem + Bodoni Moda BAGHEERA DELHI */}
        <Link href="/" className="group flex items-center gap-3 relative">
          <div className="relative w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-full overflow-hidden shadow-[0_4px_14px_rgba(74,8,8,0.28)] border border-[#4A0808]/30">
            <Image
              src={bagheeraLogo}
              alt="Bagheera Delhi"
              fill
              className="object-cover scale-[1.04]"
              priority
            />
          </div>
          <span className="font-poster font-black text-2xl md:text-[1.85rem] tracking-[0.03em] uppercase text-[#4A0808] group-hover:text-[#9A0500] transition-colors leading-none">
            Bagheera Delhi
          </span>
        </Link>

        {/* Desktop Navigation (Clean English) */}
        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => {
            const isActive =
              pathname === l.to || (l.to !== "/" && pathname.startsWith(l.to));
            return (
              <li key={l.to}>
                <Link
                  href={l.to}
                  className={`text-xs font-bold uppercase tracking-[0.16em] transition-colors relative py-1.5 ${
                    isActive
                      ? "text-[#252525]"
                      : "text-[#252525]/65 hover:text-[#9A0500]"
                  }`}
                >
                  {l.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2.5px] rounded-full bg-[#9A0500]"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <button
          type="button"
          onClick={() => setBookingOpen(true)}
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#9A0500] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#4A0808] transition-all duration-300 shadow-[0_6px_18px_rgba(154,5,0,0.28)]"
        >
          <Phone size={14} />
          Book Table
        </button>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg text-[#252525] hover:bg-[#4A0808]/10 transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.2 }}
          className="lg:hidden border-t border-[#4A0808]/12 bg-[#FAF5EB] overflow-hidden shadow-xl"
        >
          <ul className="flex flex-col p-4 gap-1.5">
            {navLinks.map((l, i) => {
              const isActive =
                pathname === l.to || (l.to !== "/" && pathname.startsWith(l.to));
              return (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Link
                    href={l.to}
                    onClick={() => setOpen(false)}
                    className={`block py-3 px-4 rounded-xl text-xs font-bold transition-colors uppercase tracking-widest ${
                      isActive
                        ? "bg-[#9A0500] text-white"
                        : "text-[#252525]/80 hover:bg-[#4A0808]/8 hover:text-[#252525]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              );
            })}
            <motion.li
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setBookingOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#4A0808] text-white text-xs font-bold text-center mt-3 uppercase tracking-widest hover:bg-[#9A0500] transition-colors"
              >
                <Phone size={15} />
                Book Your Table
              </button>
            </motion.li>
          </ul>
        </motion.div>
      )}

      {/* Global Quick Booking Modal (Portaled to document.body above all stacking contexts) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {bookingOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setBookingOpen(false)}
                className="fixed inset-0 z-[9999] bg-[#140303]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 16 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-xl my-auto"
                >
                  <button
                    type="button"
                    onClick={() => setBookingOpen(false)}
                    aria-label="Close booking form"
                    className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full bg-[#FAF5EB] text-[#252525] border-2 border-[#252525] shadow-[3px_3px_0px_#252525] flex items-center justify-center hover:bg-[#9A0500] hover:text-white transition-colors"
                  >
                    <X size={16} />
                  </button>
                  <QuickBookingForm />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </motion.nav>
  );
};

export default Navbar;
