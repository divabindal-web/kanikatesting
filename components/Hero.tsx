"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative grid min-h-[100svh] grid-cols-1 md:grid-cols-2">
      <div className="order-2 flex items-center bg-parchment px-6 pb-16 pt-8 md:order-1 md:px-12 md:pt-24 lg:px-20">
        <div className="w-full max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-gold"
          >
            Co-Founder &amp; Chief Operating Officer
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-1.5 font-sans text-[0.7rem] uppercase tracking-[0.32em] text-ink-soft"
          >
            Square Yards
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease }}
            className="mt-7 font-serif text-[3.1rem] font-medium leading-[0.94] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.4rem]"
          >
            Kanika
            <br />
            Gupta
            <br />
            <span className="italic font-normal text-gold">Shori</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26 }}
            className="mt-8 max-w-sm font-sans text-base leading-relaxed text-ink-soft"
          >
            Reshaping real estate through technology, transparency, and
            women-led leadership.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4"
          >
            <Link
              href="/#connect"
              className="group inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.16em] text-ink"
            >
              Connect
              <span className="text-gold transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-ink"
            >
              Read her story
              <span className="text-gold transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease }}
        className="relative order-1 min-h-[48vh] md:order-2 md:min-h-full"
      >
        <Image
          src="/images/hero-portrait.jpg"
          alt="Kanika Gupta Shori"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-[62%_center]"
        />
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-parchment to-transparent md:block"
        />
      </motion.div>
    </section>
  );
}
