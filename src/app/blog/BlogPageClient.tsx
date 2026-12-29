"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import BurgundyWaveSection from "@/components/BurgundyWaveSection";
import { getAllPosts, getAllCategories } from "@/data/blogPosts";
import type { BlogCategory } from "@/types/blog";
import { BUSINESS_CONFIG } from "@/config/business";

export default function BlogPageClient() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-parchment text-[#252525] min-h-screen">
      <div className="container relative z-10">
        {/* ── HERO / HEADER SECTION ── */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-14">
            <p className="font-serif italic text-xl md:text-2xl text-[#4A0808]/80 mb-2">
              Hudson Lane chronicles
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-[#252525] tracking-[-0.025em]">
              Stories, Food &amp; Party Vibes
            </h1>
            <p className="text-[#252525]/70 mt-3 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
              Kitchen specials, campus hangout guides, aur Hudson Lane ki late-night stories.
            </p>
            <div className="section-divider max-w-xs mx-auto mt-6" />
          </div>
        </ScrollReveal>

        {/* ── CATEGORY FILTER PILLS ── */}
        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-14">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 border ${
                  selectedCategory === cat
                    ? "bg-[#9A0500] text-white border-[#9A0500] shadow-[0_6px_16px_rgba(154,5,0,0.28)]"
                    : "bg-[#FAF5EB] text-[#252525]/75 hover:text-[#9A0500] border-[#4A0808]/12 hover:border-[#9A0500]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* ── BLOG CARDS GRID ── */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, i) => (
              <motion.article
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="group flex flex-col justify-between overflow-hidden bg-[#FAF5EB] border border-[#4A0808]/12 hover:border-[#9A0500] rounded-3xl transition-all duration-300 shadow-[0_12px_30px_rgba(74,8,8,0.06)] hover:shadow-[0_18px_38px_rgba(74,8,8,0.12)]"
              >
                <Link href={`/blog/${post.slug}`} className="block overflow-hidden relative">
                  <div className="relative h-56 sm:h-64 md:h-72 w-full overflow-hidden bg-[#E8DCC7]">
                    <Image
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="inline-block bg-[#9A0500] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                        {post.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 z-10">
                      <span className="inline-flex items-center gap-1.5 bg-[#FAF5EB]/95 backdrop-blur-md text-[#252525] text-xs font-semibold px-3 py-1 rounded-full border border-[#4A0808]/15">
                        <Clock size={12} className="text-[#9A0500]" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="p-6 md:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#252525]/55 mb-3 uppercase tracking-wider font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar size={13} className="text-[#9A0500]" />
                        {post.date}
                      </span>
                      <span>•</span>
                      <span>{post.author.name}</span>
                    </div>

                    <Link href={`/blog/${post.slug}`} className="block">
                      <h2 className="font-display font-bold text-xl md:text-2xl text-[#252525] group-hover:text-[#9A0500] transition-colors leading-snug mb-3 line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-[#252525]/70 line-clamp-2 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#4A0808]/10 flex items-center justify-between">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#252525] uppercase tracking-wider group-hover:text-[#9A0500] transition-colors"
                    >
                      <span>Read Story</span>
                      <span className="w-7 h-7 rounded-full bg-[#9A0500] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                        <ArrowRight size={13} />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ── CTA BANNER IN BLOG (WAVY BURGUNDY SECTION) ── */}
      </div>
      <div className="mt-16 md:mt-20">
        <BurgundyWaveSection>
          <div className="container max-w-4xl text-center">
            <BookOpen size={34} className="text-[#C9A24B] mx-auto mb-4" />
            <h3 className="font-display text-3xl md:text-5xl font-bold text-white mb-4 tracking-[-0.025em]">
              Sirf Padho Mat, Vibe Feel Karo
            </h3>
            <p className="text-sm md:text-base text-[#F3EAD9]/80 max-w-lg mx-auto mb-7 leading-relaxed">
              Every dish, shake, and late-night vibe is waiting for you on the 3rd floor at 2529 Hudson Lane.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${BUSINESS_CONFIG.contact.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F3EAD9] text-[#4A0808] px-8 py-3.5 font-bold text-sm hover:bg-[#9A0500] hover:text-white transition-colors uppercase tracking-wider"
              >
                Reserve Your Table
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3EAD9]/35 text-white px-8 py-3.5 font-bold text-sm hover:bg-white/10 transition-colors uppercase tracking-wider"
              >
                Explore The Menu
              </Link>
            </div>
          </div>
        </BurgundyWaveSection>
      </div>
    </div>
  );
}
