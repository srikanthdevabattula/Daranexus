"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Cpu,
  Cloud,
  Code2,
  ShieldCheck,
  MousePointer2,
} from "lucide-react";

// Load the 3D scene on the client
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  ),
});

// Premium smooth easing
const smoothEase = [0.22, 1, 0.36, 1] as const;

// Parent animation
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.15,
      staggerChildren: 0.14,
    },
  },
};

// Fade, slide and blur animation
const revealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.95,
      ease: smoothEase,
    },
  },
};

// Heading container animation
const headingVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

// Masked heading reveal
const lineVariants: Variants = {
  hidden: {
    y: "115%",
    opacity: 0,
    rotate: 3,
  },
  visible: {
    y: "0%",
    opacity: 1,
    rotate: 0,
    transition: {
      duration: 1.15,
      ease: smoothEase,
    },
  },
};

// CTA button container
const buttonVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

// Floating technology cards
const technologies = [
  {
    label: "AI & Innovation",
    icon: Cpu,
    position: "left-0 top-[18%]",
  },
  {
    label: "Cloud & Scale",
    icon: Cloud,
    position: "right-0 bottom-[22%]",
  },
  {
    label: "Engineering",
    icon: Code2,
    position: "right-0 top-[12%]",
  },
  {
    label: "Secure by Design",
    icon: ShieldCheck,
    position: "left-0 bottom-[15%]",
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  // Prevent browser scroll restoration or late layout shifts from offsetting initial load
  useEffect(() => {
    if (!window.location.hash || window.location.hash === "#home") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }

      if (window.scrollY !== 0) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  }, []);

  return (
    <section
      id="home"
      className="
        engineering-grid relative
        flex min-h-screen flex-col
        overflow-hidden bg-background
        px-6 pt-[104px] pb-6
        md:pt-[112px]
        lg:px-12 lg:pt-[108px] xl:pt-[120px]
      "
    >
      {/* Animated ambient glow */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 2,
          ease: smoothEase,
        }}
        className="
          pointer-events-none absolute
          -right-40 top-0
          h-[700px] w-[700px]
          rounded-full bg-primary/10
          blur-[140px]
        "
      />

      {/* Secondary ambient glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 bottom-0
          h-[350px] w-[350px]
          rounded-full bg-foreground/[0.06]
          blur-[100px]
        "
      />

      {/* Main hero layout */}
      <div
        className="
          relative mx-auto grid w-full
          max-w-7xl flex-1 items-center
          gap-8
          lg:grid-cols-2 lg:gap-8
        "
      >
        {/* LEFT SIDE — Staggered content */}
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="relative z-10"
        >
          {/* Engineering label */}
          <motion.div
            variants={revealVariants}
            className="
              inline-flex items-center gap-3
              rounded-full border border-primary/20
              bg-primary/5 px-4 py-2
            "
          >
            <span className="relative flex h-2 w-2">
              <span
                className="
                  absolute inline-flex h-full w-full
                  motion-safe:animate-ping
                  rounded-full bg-primary opacity-60
                "
              />

              <span
                className="
                  relative inline-flex h-2 w-2
                  rounded-full bg-primary
                "
              />
            </span>

            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-primary sm:text-xs
              "
            >
              Engineering the Future
            </span>
          </motion.div>

          {/* Cinematic masked heading */}
          <motion.h1
            variants={headingVariants}
            className="
              mt-6 font-heading
              text-[clamp(2.4rem,4.3vw,4.75rem)]
              leading-[1.06] font-bold
              tracking-[-0.03em]
            "
          >
            {/* First heading line */}
            <span className="block overflow-hidden pb-2 -mb-1">
              <motion.span
                variants={lineVariants}
                className="block origin-bottom-left"
              >
                We Engineer
              </motion.span>
            </span>

            {/* Second heading line */}
            <span className="block overflow-hidden pb-2 -mb-1">
              <motion.span
                variants={lineVariants}
                className="block origin-bottom-left"
              >
                The Future.
              </motion.span>
            </span>

            {/* Gradient heading line */}
            <span className="block overflow-hidden -mb-4">
              <motion.span
                variants={lineVariants}
                className="
                  gradient-text block pb-4
                  origin-bottom-left
                "
              >
                Together.
              </motion.span>
            </span>
          </motion.h1>

          {/* Description reveal */}
          <motion.p
            variants={revealVariants}
            className="
              mt-5 max-w-xl
              text-base leading-relaxed
              text-text-secondary md:text-lg
            "
          >
            Transforming ambitious ideas into intelligent, secure and scalable
            digital experiences. Your vision, powered by our engineering
            excellence.
          </motion.p>

          {/* Staggered CTA buttons */}
          <motion.div
            variants={buttonVariants}
            className="mt-7 flex flex-wrap gap-4"
          >
            {/* Primary CTA */}
            <motion.div
              variants={revealVariants}
              whileHover={reduceMotion ? {} : { y: -5, scale: 1.03 }}
              whileTap={reduceMotion ? {} : { scale: 0.96 }}
            >
              <Link
                href="/services"
                className="
                  group relative inline-flex
                  items-center gap-3 overflow-hidden
                  rounded-full bg-primary
                  px-7 py-4 text-sm font-semibold
                  text-white shadow-lg shadow-primary/25
                  transition-colors hover:bg-primary-hover
                "
              >
                {/* Animated button shine */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0
                    -translate-x-full
                    bg-gradient-to-r
                    from-transparent via-white/25
                    to-transparent
                    transition-transform duration-700
                    motion-safe:group-hover:translate-x-full
                  "
                />

                <span className="relative">Explore Services</span>

                <ArrowUpRight
                  size={18}
                  className="
                    relative transition-transform
                    duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />
              </Link>
            </motion.div>

            {/* Secondary CTA */}
            <motion.div
              variants={revealVariants}
              whileHover={reduceMotion ? {} : { y: -5, scale: 1.03 }}
              whileTap={reduceMotion ? {} : { scale: 0.96 }}
            >
              <Link
                href="/about"
                className="
                  group inline-flex items-center gap-3
                  rounded-full border border-border
                  bg-white/80 px-7 py-4
                  text-sm font-semibold
                  text-foreground backdrop-blur-lg
                  transition-colors hover:border-primary
                  hover:text-primary
                "
              >
                About Us
                <ArrowRight
                  size={18}
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Brand statement */}
          <motion.div
            variants={revealVariants}
            className="
              mt-7 flex items-center gap-4
              border-l-2 border-primary pl-4
            "
          >
            <div>
              <p className="text-sm font-semibold">Built for tomorrow.</p>

              <p className="mt-1 text-xs text-text-secondary">
                Engineered for the real world.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE — Interactive 3D */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                }
          }
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.1,
            delay: reduceMotion ? 0 : 0.25,
            ease: smoothEase,
          }}
          className="
            relative flex h-[340px]
            items-center justify-center
            sm:h-[420px] lg:h-[clamp(380px,58vh,540px)] xl:h-[clamp(460px,64vh,600px)]
          "
        >
          {/* Outer animated orbital ring */}
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? {} : { rotate: 360 }}
            transition={{
              duration: 45,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "linear",
            }}
            className="
              pointer-events-none absolute
              aspect-square w-[85%]
              rounded-full border border-dashed
              border-primary/25
            "
          />

          {/* Middle orbital ring */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              aspect-square w-[73%]
              rounded-full border border-foreground/15
            "
          />

          {/* Inner animated orbital ring */}
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? {} : { rotate: -360 }}
            transition={{
              duration: 35,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "linear",
            }}
            className="
              pointer-events-none absolute
              aspect-square w-[60%]
              rounded-full border border-dashed
              border-primary/20
            "
          />

          {/* Existing interactive 3D model */}
          <div
            className="
              absolute inset-0 z-10
              cursor-grab active:cursor-grabbing
            "
          >
            <HeroScene />
          </div>

          {/* Floating technology cards */}
          {technologies.map((technology, index) => {
            const Icon = technology.icon;

            return (
              <motion.div
                key={technology.label}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.8,
                        y: 20,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.9,
                  delay: reduceMotion ? 0 : 1 + index * 0.18,
                  ease: smoothEase,
                }}
                className={`
                  pointer-events-none absolute z-20
                  hidden md:block
                  ${technology.position}
                `}
              >
                <motion.div
                  animate={reduceMotion ? {} : { y: [0, -8, 0] }}
                  transition={{
                    duration: 4 + index,
                    delay: index * 0.3,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  className="
                    flex items-center gap-2
                    rounded-xl border border-white
                    bg-white/80 px-4 py-3
                    shadow-lg shadow-slate-200/40
                    backdrop-blur-xl
                  "
                >
                  {/* Technology icon */}
                  <div
                    className="
                      flex h-8 w-8 items-center
                      justify-center rounded-lg
                      bg-primary/10 text-primary
                    "
                  >
                    <Icon size={17} />
                  </div>

                  {/* Technology label */}
                  <span
                    className="
                      text-xs font-semibold
                      text-foreground
                    "
                  >
                    {technology.label}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Interaction hint */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 1.8,
            }}
            className="
              pointer-events-none absolute
              bottom-2 left-1/2 z-20
              flex -translate-x-1/2
              items-center gap-2 whitespace-nowrap
              text-xs text-text-secondary
            "
          >
            <MousePointer2 size={14} />

            <span>Drag to explore the Nexus</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom information bar */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 1,
          delay: reduceMotion ? 0 : 1.5,
          ease: smoothEase,
        }}
        className="
          relative mx-auto mt-6
          flex w-full max-w-7xl
          items-center justify-between
          gap-4 border-t border-border
          pt-4 text-xs text-text-secondary
          lg:mt-8
        "
      >
        {/* Availability status */}
        <div className="flex items-center gap-2">
          <span
            className="
              h-2 w-2 rounded-full bg-green-500
            "
          />

          <span>Available for new projects</span>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#highlights"
          animate={reduceMotion ? {} : { y: [0, 5, 0] }}
          transition={{
            duration: 2,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="
            hidden items-center gap-2
            transition-colors hover:text-primary
            md:flex
          "
        >
          <ArrowDown size={15} />
          Scroll to discover
        </motion.a>

        {/* Company location */}
        <span>Hyderabad, India</span>
      </motion.div>
    </section>
  );
}
