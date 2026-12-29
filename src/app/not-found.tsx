"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-parchment px-4 relative">
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex justify-center"
        >
          <div className="rounded-full bg-[#4A0808]/10 border border-[#4A0808]/20 p-6">
            <Compass size={52} className="text-[#9A0500]" />
          </div>
        </motion.div>

        <motion.h1
          className="mb-2 text-7xl md:text-8xl font-display font-bold text-[#4A0808]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          404
        </motion.h1>

        <motion.h2
          className="mb-3 text-xl md:text-2xl font-serif italic text-[#252525]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          Bhai, Galat Gali Aa Gaye!
        </motion.h2>

        <motion.p
          className="mb-8 text-[#252525]/70 max-w-xs mx-auto text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          Ye page exist nahi karta. Chalo wapas Bagheera chalte hain.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#9A0500] px-8 py-4 font-bold text-white hover:bg-[#4A0808] transition-all shadow-[0_10px_25px_rgba(154,5,0,0.28)]"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
