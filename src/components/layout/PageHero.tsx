"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import SapiLogo from "@/components/branding/SapiLogo";

export interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
  ctaLabel?: string;
  ctaLink?: string;
  badge?: string;
  showLogo?: boolean;
  logoSize?: number;
  variant?: "default" | "centered" | "left" | "blog";
}

export default function PageHero({
  title,
  subtitle,
  image,
  ctaLabel,
  ctaLink,
  badge,
  showLogo = false,
  logoSize = 120,
  variant = "centered",
}: PageHeroProps) {
  const isLeft = variant === "left";
  const isBlog = variant === "blog";

  const words = title.split(" ");
  const first = words[0];
  const highlight = words[1];
  const rest = words.slice(2).join(" ");

  return (
    <section className="relative h-[620px] md:h-[690px] lg:h-[750px] flex items-center justify-center overflow-hidden">
      {image && (
        <Image
          src={image}
          fill
          priority
          alt=""
          className="object-cover"
        />
      )}

      {/* Overlay */}
      <div
        className={`absolute inset-0 ${
          isBlog
            ? "bg-gradient-to-br from-emerald-50 via-white to-emerald-100"
            : "bg-gradient-to-b from-emerald-950/70 via-emerald-900/60 to-emerald-900/75"
        }`}
      />

      {!isBlog && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-400/40 to-transparent" />
      )}

      <div
        className={`relative z-10 container mx-auto px-6 ${
          isBlog ? "py-20" : "py-16 md:py-20"
        } ${isLeft ? "text-left" : "text-center"}`}
      >
        <div className={isLeft ? "max-w-3xl" : "max-w-4xl mx-auto"}>

          {/* Badge */}
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`inline-flex items-center px-4 py-1.5 mb-6
                rounded-full text-sm font-medium
                ${
                  isBlog
                    ? "bg-emerald-600/10 text-emerald-700"
                    : "bg-white/10 backdrop-blur-sm border border-white/20 text-emerald-100"
                }
              `}
            >
              {badge}
            </motion.div>
          )}

          {/* LOGO */}
          {showLogo && !isBlog && (
            <div className="mb-4 md:hidden flex justify-center">
              <SapiLogo size={80} />
            </div>
          )}

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`
              font-serif font-bold leading-tight mb-5
              flex flex-col md:flex-row items-center justify-center
              gap-2 md:gap-4
              ${
                isBlog
                  ? "text-emerald-900 text-4xl md:text-5xl"
                  : "text-white text-4xl md:text-5xl lg:text-6xl"
              }
            `}
          >
            {showLogo && !isBlog && (
              <span className="hidden md:block shrink-0">
                <SapiLogo size={logoSize} />
              </span>
            )}

            <span className="text-balance">
              {first}{" "}
              <span className={isBlog ? "text-lime-500" : "text-lime-400"}>
                {highlight}
              </span>{" "}
              {rest}
            </span>
          </motion.h1>

          {/* Subtitle */}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`leading-relaxed mb-8 font-sans
                ${
                  isBlog
                    ? "text-emerald-700 text-lg max-w-2xl mx-auto"
                    : "text-emerald-100/90 text-lg md:text-xl max-w-3xl mx-auto"
                }
              `}
            >
              {subtitle}
            </motion.p>
          )}

          {/* CTA */}
          {!isBlog && ctaLabel && ctaLink && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <Link href={ctaLink}>
                <span
                  className="
                    inline-flex items-center gap-2
                    rounded-lg px-7 py-4
                    bg-lime-400 hover:bg-lime-300
                    text-emerald-950 font-semibold text-base
                    shadow-md hover:shadow-lg
                    transition-all duration-300
                    group cursor-pointer
                  "
                >
                  {ctaLabel}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}