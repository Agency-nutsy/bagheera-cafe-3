"use client";

import { motion } from "framer-motion";
import { BUSINESS_CONFIG } from "@/config/business";
import { useAppLoaded } from "@/components/AppShell";

const WhatsAppButton = () => {
  const { isLoaded } = useAppLoaded();
  const directionsUrl = BUSINESS_CONFIG.maps.link;
  const whatsappUrl = BUSINESS_CONFIG.contact.whatsapp;

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[9990] flex flex-col gap-3">
      {/* Google Maps Pin Button */}
      <motion.a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Google Maps Directions"
        title="Directions on Google Maps"
        className="flex items-center justify-center bg-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.22)] w-12 h-12 sm:w-14 sm:h-14 border border-black/10"
        initial={{ scale: 0, opacity: 0 }}
        animate={isLoaded ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.55, type: "spring", stiffness: 220 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Official Google Maps Pin Mark */}
        <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8" aria-hidden="true">
          <path
            fill="#1A73E8"
            d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84.95 1.54 2.2 2.86 3.16 4.4.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.96-1.53 2.21-2.85 3.16-4.4C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7z"
          />
          <path
            fill="#EA4335"
            d="M12 2C8.13 2 5 5.13 5 9c0 1.22.31 2.37.86 3.38L12 5.5V2z"
          />
          <path
            fill="#FBBC04"
            d="M5.86 12.38c.18.33.36.66.55.98L12 9V5.5L5.86 12.38z"
          />
          <path
            fill="#34A853"
            d="M12 9l-5.59 4.36c.93 1.5 2.16 2.82 3.16 4.4.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5V9z"
          />
          <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
        </svg>
      </motion.a>

      {/* Official WhatsApp Green Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex items-center justify-center bg-[#25D366] text-white rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:bg-[#1ebe57] w-12 h-12 sm:w-14 sm:h-14 border border-white/20 transition-colors"
        initial={{ scale: 0, opacity: 0 }}
        animate={isLoaded ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.45, type: "spring", stiffness: 220 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Official WhatsApp Phone-in-Bubble Icon */}
        <svg viewBox="0 0 32 32" className="w-7 h-7 sm:w-8 sm:h-8 fill-current" aria-hidden="true">
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.77-1.78a12.76 12.76 0 0 0 6.14 1.57h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm7.46 18.23c-.31.88-1.83 1.68-2.53 1.79-.64.1-1.45.14-2.34-.15-.54-.17-1.24-.4-2.13-.79-3.74-1.61-6.19-5.38-6.38-5.63-.19-.25-1.52-2.02-1.52-3.86 0-1.84.96-2.74 1.3-3.12.34-.37.75-.47 1-.47.25 0 .5 0 .72.01.23.01.54-.09.84.64.31.75 1.06 2.59 1.15 2.78.09.19.16.41.03.66-.12.25-.19.41-.37.62-.19.22-.39.49-.56.66-.19.19-.38.39-.16.77.22.37.98 1.62 2.1 2.62 1.44 1.29 2.66 1.69 3.03 1.88.37.19.59.16.81-.09.22-.25.94-1.1 1.19-1.47.25-.37.5-.31.84-.19.34.12 2.18 1.03 2.55 1.22.37.19.62.28.72.44.09.16.09.91-.22 1.79z" />
        </svg>
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
