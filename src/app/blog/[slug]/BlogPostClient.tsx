"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Clock,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Share2,
  Check,
  Quote,
  Sparkles,
  Phone,
  Utensils,
  ChevronRight,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import type { BlogPost } from "@/types/blog";
import { BUSINESS_CONFIG } from "@/config/business";

interface BlogPostClientProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

export default function BlogPostClient({ post, relatedPosts }: BlogPostClientProps) {
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const shareText = `${post.title} — Stories from Bagheera Delhi`;
  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://${BUSINESS_CONFIG.domain}/blog/${post.slug}`;

  return (
    <div className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-parchment text-[#252525] min-h-screen">
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#9A0500] origin-left z-50"
        style={{ scaleX }}
      />

      <div className="container relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* ── BREADCRUMBS ── */}
        <div className="mb-6 md:mb-8">
          <nav className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#252525]/55">
            <Link href="/" className="hover:text-[#9A0500] transition-colors">
              Home
            </Link>
            <ChevronRight size={12} className="text-[#9A0500]" />
            <Link href="/blog" className="hover:text-[#9A0500] transition-colors">
              Blog
            </Link>
            <ChevronRight size={12} className="text-[#9A0500]" />
            <span className="text-[#252525] font-semibold truncate max-w-[200px] sm:max-w-xs md:max-w-md">
              {post.title}
            </span>
          </nav>
        </div>

        {/* ── ARTICLE HEADER ── */}
        <ScrollReveal>
          <header className="mb-8 md:mb-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-[#9A0500] text-white text-[10px] font-bold px-3.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#252525]/75 bg-[#FAF5EB] px-3 py-1 rounded-full border border-[#4A0808]/12">
                <Clock size={13} className="text-[#9A0500]" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#252525]/75 bg-[#FAF5EB] px-3 py-1 rounded-full border border-[#4A0808]/12">
                <Calendar size={13} className="text-[#9A0500]" />
                {post.date}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-[#252525] tracking-[-0.025em] leading-[1.1] mb-4">
              {post.title}
            </h1>

            <p className="text-[#4A0808]/85 text-base sm:text-lg md:text-xl font-serif italic leading-relaxed mb-6">
              {post.subtitle}
            </p>

            {/* Author & Share Bar */}
            <div className="pt-6 border-t border-[#4A0808]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#4A0808] flex items-center justify-center font-bold text-[#F3EAD9] text-sm">
                  {post.author.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#252525]">{post.author.name}</h4>
                  <p className="text-xs text-[#252525]/60">{post.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider text-[#252525]/50 mr-1 hidden sm:inline">
                  Share:
                </span>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    `${shareText} - ${shareUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#FAF5EB] border border-[#4A0808]/15 hover:border-[#9A0500] hover:bg-[#9A0500] text-[#252525] hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                >
                  WA
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    shareText
                  )}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="w-9 h-9 rounded-full bg-[#FAF5EB] border border-[#4A0808]/15 hover:border-[#9A0500] hover:bg-[#9A0500] text-[#252525] hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                >
                  𝕏
                </a>
                <button
                  onClick={handleCopyLink}
                  aria-label="Copy article link"
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#FAF5EB] border border-[#4A0808]/15 hover:border-[#9A0500] text-xs text-[#252525] hover:text-[#9A0500] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-[#9A0500]" />
                      <span className="text-[#9A0500] font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={14} />
                      <span>Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </header>
        </ScrollReveal>

        {/* ── FEATURED HERO IMAGE ── */}
        <ScrollReveal>
          <div className="relative mb-10 md:mb-14">
            <div className="relative w-full h-72 sm:h-96 md:h-[480px] rounded-3xl overflow-hidden border border-[#4A0808]/15 shadow-[0_20px_50px_rgba(74,8,8,0.12)] bg-[#FAF5EB]">
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
            {post.featuredImageAlt && (
              <p className="text-xs text-[#252525]/55 italic mt-3 text-center px-4">
                {post.featuredImageAlt}
              </p>
            )}
          </div>
        </ScrollReveal>

        {/* ── ARTICLE BODY CONTENT ── */}
        <article className="max-w-none mb-16 md:mb-20">
          {post.sections.map((section, idx) => {
            switch (section.type) {
              case "paragraph":
                return (
                  <p
                    key={idx}
                    className="text-[#252525]/85 text-base sm:text-lg leading-relaxed md:leading-loose mb-6"
                  >
                    {section.text}
                  </p>
                );

              case "heading2":
                return (
                  <div key={idx} className="mt-12 mb-6">
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#252525] tracking-[-0.02em] flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#9A0500] shrink-0" />
                      {section.text}
                    </h2>
                    <div className="w-16 h-[2px] bg-[#9A0500]/50 mt-2" />
                  </div>
                );

              case "heading3":
                return (
                  <h3
                    key={idx}
                    className="font-display text-xl sm:text-2xl font-bold text-[#4A0808] tracking-tight mt-8 mb-4"
                  >
                    {section.text}
                  </h3>
                );

              case "quote":
                return (
                  <blockquote
                    key={idx}
                    className="relative my-8 md:my-10 p-6 sm:p-8 rounded-r-2xl bg-[#FAF5EB] border-l-4 border-[#9A0500] shadow-md"
                  >
                    <Quote className="text-[#9A0500]/20 absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 -scale-x-100" />
                    <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#4A0808] italic leading-relaxed mb-3 relative z-10">
                      &ldquo;{section.text}&rdquo;
                    </p>
                    {section.author && (
                      <cite className="block text-xs uppercase tracking-widest font-bold text-[#252525]/70 not-italic relative z-10">
                        — {section.author}
                      </cite>
                    )}
                  </blockquote>
                );

              case "image":
                if (!section.image) return null;
                return (
                  <figure key={idx} className="my-10 md:my-12">
                    <div className="relative w-full h-64 sm:h-80 md:h-[420px] rounded-3xl overflow-hidden border border-[#4A0808]/15 bg-[#FAF5EB] shadow-xl group">
                      <Image
                        src={section.image}
                        alt={section.alt || post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        sizes="(max-width: 1024px) 100vw, 896px"
                      />
                    </div>
                    {section.caption && (
                      <figcaption className="text-xs text-[#252525]/60 italic mt-3 text-center px-4">
                        {section.caption}
                      </figcaption>
                    )}
                  </figure>
                );

              case "callout":
                return (
                  <aside
                    key={idx}
                    className="my-8 md:my-10 p-6 sm:p-8 rounded-2xl bg-[#FAF5EB] border border-[#9A0500]/30 shadow-md"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#9A0500] flex items-center justify-center shrink-0 mt-0.5 text-white">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        {section.calloutTitle && (
                          <h4 className="font-display font-bold text-[#252525] text-base sm:text-lg mb-2 uppercase tracking-wide">
                            {section.calloutTitle}
                          </h4>
                        )}
                        <p className="text-sm sm:text-base text-[#252525]/80 leading-relaxed">
                          {section.text}
                        </p>
                      </div>
                    </div>
                  </aside>
                );

              case "list":
                return (
                  <ul key={idx} className="my-6 space-y-3">
                    {section.items?.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-start gap-3 text-[#252525]/85 text-base leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#9A0500] shrink-0 mt-2.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );

              default:
                return null;
            }
          })}
        </article>

        {/* ── FOOTER SHARE & BACK LINK ── */}
        <div className="py-8 border-y border-[#4A0808]/15 flex flex-col sm:flex-row items-center justify-between gap-6 mb-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#252525] uppercase tracking-wider hover:text-[#9A0500] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to All Stories</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-[#252525]/55 font-medium">
              Share Article:
            </span>
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                `${shareText} - ${shareUrl}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#FAF5EB] border border-[#4A0808]/15 hover:border-[#9A0500] hover:bg-[#9A0500] hover:text-white text-xs font-bold text-[#252525] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                shareText
              )}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#FAF5EB] border border-[#4A0808]/15 hover:border-[#9A0500] hover:bg-[#9A0500] hover:text-white text-xs font-bold text-[#252525] transition-colors"
            >
              Post on 𝕏
            </a>
          </div>
        </div>

        {/* ── RELATED POSTS ── */}
        {relatedPosts.length > 0 && (
          <section className="mb-16 md:mb-20">
            <div className="text-center mb-10">
              <p className="font-serif italic text-xl text-[#4A0808]/80 mb-1">
                Keep reading
              </p>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-[#252525] tracking-[-0.02em]">
                More Hudson Lane Stories
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <article
                  key={rel.slug}
                  className="group flex flex-col justify-between overflow-hidden bg-[#FAF5EB] border border-[#4A0808]/12 hover:border-[#9A0500] rounded-2xl transition-all duration-300 shadow-sm"
                >
                  <Link href={`/blog/${rel.slug}`} className="block relative h-48 overflow-hidden">
                    <Image
                      src={rel.featuredImage}
                      alt={rel.featuredImageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#9A0500] text-white text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        {rel.category}
                      </span>
                    </div>
                  </Link>
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <h4 className="font-display font-bold text-base md:text-lg text-[#252525] group-hover:text-[#9A0500] transition-colors line-clamp-2 mb-2">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-[#252525]/65 line-clamp-2 mb-4">{rel.excerpt}</p>
                    </div>
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#252525] uppercase tracking-wider group-hover:text-[#9A0500]"
                    >
                      <span>Read Story</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ── BOTTOM CTA ── */}
        <section className="relative py-12 md:py-16 px-6 md:px-12 rounded-3xl bg-[#4A0808] overflow-hidden text-center shadow-[0_20px_50px_rgba(74,8,8,0.2)]">
          <ScrollReveal>
            <h2 className="text-2xl md:text-4xl font-display font-bold text-white mb-3 tracking-[-0.02em]">
              Plan Ban Raha Hai? Table Book Karo
            </h2>
            <p className="text-[#F3EAD9]/80 mb-8 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
              Visit us on Hudson Lane or book your table now for great food, loud vibes, and late-night scenes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <a
                href={`tel:${BUSINESS_CONFIG.contact.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F3EAD9] text-[#4A0808] px-8 py-3.5 font-bold text-sm hover:bg-[#9A0500] hover:text-white transition-colors uppercase tracking-wider"
              >
                <Phone size={16} />
                <span>Call for Reservations</span>
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3EAD9]/35 text-white px-8 py-3.5 font-bold text-sm hover:bg-white/10 transition-colors uppercase tracking-wider"
              >
                <Utensils size={16} />
                <span>Explore The Menu</span>
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
}
