
"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";

// Load Three.js scene on the client
const EngineeringScene = dynamic(
  () => import("@/components/three/EngineeringScene"),
  {
    ssr: false,
    loading: () => (
      <div
        className="
          flex h-full min-h-[280px]
          items-center justify-center
        "
      >
        <div
          className="
            h-12 w-12 rounded-full
            border-2 border-primary/10
            border-t-primary
            motion-safe:animate-spin
          "
        />
      </div>
    ),
  }
);

const smoothEase = [0.22, 1, 0.36, 1] as const;

// Four storytelling chapters
const chapters = [
  {
    number: "01",
    label: "Strategy & Vision",
    shortLabel: "Strategy",
    title: "We See Your",
    highlight: "Vision.",
    principle: "We Understand Your Vision",
    description:
      "Every great innovation begins with understanding. We align technology with your business ambitions, market opportunities and long-term goals.",
    background: "#ffffff",
  },
  {
    number: "02",
    label: "Innovation First",
    shortLabel: "Innovation",
    title: "Beyond the",
    highlight: "Expected.",
    principle: "Innovation First Approach",
    description:
      "We challenge conventional thinking, embrace emerging technologies and engineer intelligent solutions built for a constantly evolving world.",
    background: "#f4f8ff",
  },
  {
    number: "03",
    label: "Complete Engineering",
    shortLabel: "Engineering",
    title: "From Idea",
    highlight: "to Impact.",
    principle: "End-to-End Development",
    description:
      "From the first conversation to the final deployment, we take ownership of the entire development lifecycle and turn complex ideas into scalable products.",
    background: "#f5f4fc",
  },
  {
    number: "04",
    label: "Human-Centered Experience",
    shortLabel: "Experience",
    title: "Designed",
    highlight: "Around People.",
    principle: "User-Focused Design",
    description:
      "Technology should feel effortless. We create intuitive, engaging and meaningful digital experiences centered around the people who use them.",
    background: "#f4f9fd",
  },
];

export default function WhyDaraNexus() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const reducedMotion = useReducedMotion();

  // Track scrolling throughout the cinematic section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth background color transitions
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66, 1],
    chapters.map((chapter) => chapter.background)
  );

  // Synchronize content and 3D model with scrolling
  useMotionValueEvent(
    scrollYProgress,
    "change",
    (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));

      const nextIndex = Math.min(
        Math.floor(clamped * chapters.length),
        chapters.length - 1
      );

      setActiveIndex(nextIndex);

      // Limit unnecessary progress updates
      const rounded = Math.round(clamped * 250) / 250;

      setProgress(rounded);
    }
  );

  const activeChapter = chapters[activeIndex];

  // Accessible chapter navigation
  function navigateToChapter(index: number) {
    if (!sectionRef.current) return;

    const sectionTop =
      sectionRef.current.getBoundingClientRect().top +
      window.scrollY;

    const scrollDistance =
      sectionRef.current.offsetHeight -
      window.innerHeight;

    const targetProgress =
      index === 0
        ? 0
        : (index + 0.1) / chapters.length;

    window.scrollTo({
      top:
        sectionTop +
        scrollDistance * targetProgress,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <section
      id="why-dara-nexus"
      aria-label="Why Dara Nexus"
      className="relative bg-background"
    >
      {/* Accessible layout for mobile and reduced motion */}
      <div
        className={
          reducedMotion
            ? "block"
            : "block lg:hidden"
        }
      >
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p
            className="
              text-xs font-semibold uppercase
              tracking-[0.25em] text-primary
            "
          >
            Why Dara Nexus
          </p>

          <h2
            className="
              mt-5 font-heading text-4xl
              font-bold leading-tight
              tracking-[-0.05em]
              text-foreground sm:text-5xl
            "
          >
            Your Vision.
            <span className="gradient-text block">
              Our Engineering.
            </span>
          </h2>

          <p
            className="
              mt-5 max-w-xl text-base
              leading-relaxed text-text-secondary
            "
          >
            Your strategic technology partner,
            bridging ambitious ideas and scalable
            digital solutions.
          </p>

          {/* Mobile storytelling chapters */}
          <div className="mt-12">
            {chapters.map((chapter) => (
              <article
                key={chapter.number}
                className="
                  border-t border-border py-9
                "
              >
                <div className="flex items-center gap-4">
                  <span
                    className="
                      font-heading text-4xl
                      font-extrabold text-primary/20
                    "
                  >
                    {chapter.number}
                  </span>

                  <span
                    className="
                      text-xs font-semibold uppercase
                      tracking-widest text-primary
                    "
                  >
                    {chapter.label}
                  </span>
                </div>

                <h3
                  className="
                    mt-5 font-heading text-4xl
                    font-bold leading-tight
                    tracking-[-0.04em]
                    text-foreground
                  "
                >
                  {chapter.title}

                  <span className="gradient-text block">
                    {chapter.highlight}
                  </span>
                </h3>

                <p
                  className="
                    mt-4 text-sm font-semibold
                    text-foreground
                  "
                >
                  {chapter.principle}
                </p>

                <p
                  className="
                    mt-3 max-w-xl leading-[1.85]
                    text-text-secondary
                  "
                >
                  {chapter.description}
                </p>
              </article>
            ))}
          </div>

          <Link
            href="/about"
            className="
              mt-5 inline-flex items-center
              gap-3 rounded-full bg-primary
              px-7 py-4 text-sm font-semibold
              text-white transition-colors
              hover:bg-primary-hover
            "
          >
            Discover Our Approach
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      {/* Desktop cinematic scrolling experience */}
      {!reducedMotion && (
        <div className="hidden lg:block">
          {/* Scroll distance for four chapters */}
          <div
ref={sectionRef}
            className="relative h-[340vh]"
          >
            {/* Sticky cinematic viewport */}
            <motion.div
              style={{ backgroundColor }}
              className="
                sticky top-0
                flex h-screen min-h-[650px]
                flex-col overflow-hidden
              "
            >
              {/* Ambient background glow */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -right-[15%] top-[5%]
                  h-[800px] w-[800px]
                  rounded-full bg-primary/[0.04]
                  blur-[160px]
                "
              />

              {/* Main section container */}
              <div
                className="
                  relative z-10 mx-auto
                  flex h-full w-full max-w-7xl
                  flex-col px-12 pb-8 pt-28
                  xl:px-16
                "
              >
                {/* Section header */}
                <div
                  className="
                    flex items-center
                    justify-between
                  "
                >
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary" />

                    <span
                      className="
                        text-xs font-semibold uppercase
                        tracking-[0.25em] text-primary
                      "
                    >
                      Why Dara Nexus
                    </span>
                  </div>

                  {/* Chapter counter */}
                  <div
                    className="
                      flex items-center gap-3
                      font-heading text-sm font-semibold
                    "
                  >
                    <span className="text-primary">
                      {activeChapter.number}
                    </span>

                    <span className="h-px w-10 bg-border" />

                    <span className="text-text-secondary">
                      04
                    </span>
                  </div>
                </div>

                {/* Main cinematic content */}
                <div
                  className="
                    grid min-h-0 flex-1
                    grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]
                    items-center gap-4
                  "
                >
                  {/* LEFT: Animated storytelling */}
<div className="relative z-20 min-w-0 overflow-visible">
                    {/* Large decorative chapter number */}
                    <div
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        -left-5 -top-20 select-none
                      "
                    >
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={activeChapter.number}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{
                            duration: 0.4,
                            ease: smoothEase,
                          }}
                          className="
                            block font-heading
                            text-[140px] font-extrabold
                            leading-none
                            tracking-[-0.08em]
                            text-primary/[0.045]
                            xl:text-[180px]
                          "
                        >
                          {activeChapter.number}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    {/* Animated chapter content */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeIndex}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={{
                          hidden: {},
                          visible: {
                            transition: {
                              staggerChildren: 0.09,
                            },
                          },
                          exit: {
                            opacity: 0,
                            y: -20,
                            transition: {
                              duration: 0.22,
                            },
                          },
                        }}
                        className="relative"
                      >
                        {/* Chapter label */}
                        <motion.p
                          variants={{
                            hidden: { opacity: 0, y: 15 },
                            visible: {
                              opacity: 1,
                              y: 0,
                            },
                          }}
                          transition={{
                            duration: 0.5,
                            ease: smoothEase,
                          }}
                          className="
                            mb-5 text-xs font-semibold
                            uppercase tracking-[0.22em]
                            text-primary
                          "
                        >
                          {activeChapter.label}
                        </motion.p>

                        {/* Cinematic heading */}
                       {/* Cinematic heading */}
<h2
  className="
    font-heading
    text-[clamp(36px,4vw,68px)]
    font-extrabold
    leading-[1.2]
    tracking-[-0.045em]
    text-foreground
    break-words
  "
>
  {/* First line */}
  <motion.span
    variants={{
      hidden: { opacity: 0, y: 25 },
      visible: { opacity: 1, y: 0 },
    }}
    transition={{
      duration: 0.7,
      ease: smoothEase,
    }}
    className="block overflow-visible pb-[0.08em]"
  >
    {activeChapter.title}
  </motion.span>

  {/* Gradient heading line */}
  <motion.span
    variants={{
      hidden: { opacity: 0, y: 25 },
      visible: { opacity: 1, y: 0 },
    }}
    transition={{
      duration: 0.7,
      delay: 0.08,
      ease: smoothEase,
    }}
    className="
      gradient-text block
      overflow-visible
      leading-[1.2]
      pb-[0.12em]
    "
  >
    {activeChapter.highlight}
  </motion.span>
</h2>

                        {/* Company principle */}
                        <motion.p
                          variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                              opacity: 1,
                              y: 0,
                            },
                          }}
                          transition={{
                            duration: 0.6,
                            ease: smoothEase,
                          }}
                          className="
                            mt-5 text-base font-semibold
                            text-foreground
                          "
                        >
                          {activeChapter.principle}
                        </motion.p>

                        {/* Chapter description */}
                        <motion.p
                          variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                              opacity: 1,
                              y: 0,
                            },
                          }}
                          transition={{
                            duration: 0.65,
                            ease: smoothEase,
                          }}
                          className="
                            mt-4 max-w-lg text-base
                            leading-[1.85]
                            text-text-secondary
                            xl:text-lg
                          "
                        >
                          {activeChapter.description}
                        </motion.p>

                        {/* Final chapter CTA */}
                        {activeIndex === 3 && (
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="mt-7 inline-block"
                          >
                            <Link
                              href="/about"
                              className="
                                inline-flex
                                items-center gap-3
                                rounded-full bg-primary
                                px-7 py-4
                                text-sm font-semibold
                                text-white
                                transition-colors
                                hover:bg-primary-hover
                              "
                            >
                              Discover Our Approach
                              <ArrowUpRight size={18} />
                            </Link>
                          </motion.div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* RIGHT: Cinematic 3D sculpture */}
                  <div
  className="
    relative
    flex h-full min-h-0
    items-center justify-center
  "
>
                    {/* Decorative orbital outlines */}
                    <div
                      aria-hidden="true"
                      className="
                        absolute left-1/2 top-1/2
                        aspect-square w-[85%]
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        border border-primary/[0.06]
                      "
                    />

                    <div
                      aria-hidden="true"
                      className="
                        absolute left-1/2 top-1/2
                        aspect-square w-[70%]
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        border border-primary/[0.05]
                      "
                    />

                    {/* Real Three.js sculpture */}
                    <div className="relative w-full">
                      <EngineeringScene
                        progress={progress}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom chapter navigation */}
                <div className="relative z-20">
                  <div className="grid grid-cols-4 gap-6">
                    {chapters.map((chapter, index) => {
                      const isActive =
                        activeIndex === index;

                      const chapterProgress =
                        Math.max(
                          0,
                          Math.min(
                            1,
                            progress * 4 - index
                          )
                        );

                      return (
                        <button
                          key={chapter.number}
                          type="button"
                          onClick={() =>
                            navigateToChapter(index)
                          }
                          aria-current={
                            isActive ? "step" : undefined
                          }
                          className="group text-left"
                        >
                          {/* Progress track */}
                          <div
                            className="
                              h-[3px] w-full
                              overflow-hidden
                              rounded-full bg-border
                            "
                          >
                            <motion.div
                              animate={{
                                scaleX: chapterProgress,
                              }}
                              transition={{
                                duration: 0.15,
                                ease: "linear",
                              }}
                              className="
                                h-full w-full
                                origin-left rounded-full
                                bg-primary
                              "
                            />
                          </div>

                          {/* Chapter name */}
                          <div
                            className="
                              mt-4 flex items-center
                              gap-3
                            "
                          >
                            <span
                              className={`
                                font-heading text-xs
                                font-bold
                                ${
                                  isActive
                                    ? "text-primary"
                                    : "text-text-secondary/60"
                                }
                              `}
                            >
                              {chapter.number}
                            </span>

                            <span
                              className={`
                                text-sm font-semibold
                                transition-colors
                                group-hover:text-primary
                                ${
                                  isActive
                                    ? "text-primary"
                                    : "text-text-secondary"
                                }
                              `}
                            >
                              {chapter.shortLabel}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Scroll indicator */}
                  <div
                    className="
                      mt-7 flex items-center
                      justify-center gap-2
                      text-text-secondary
                    "
                  >
                    <motion.div
                      animate={{ y: [0, 4, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                      }}
                    >
                      <ArrowDown
                        size={15}
                        className="text-primary"
                      />
                    </motion.div>

                    <span
                      className="
                        text-[10px] font-medium
                        uppercase tracking-[0.2em]
                      "
                    >
                      {activeIndex === 3
                        ? "Continue exploring"
                        : "Scroll to explore"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Internal philosophy — themed compact banner */}
      <div
        className="
          relative overflow-hidden
          border-y border-border
          bg-background-secondary
          px-6 py-12 md:py-16 lg:px-12
        "
      >
        {/* Subtle outer grid continuity */}
        <div
          aria-hidden="true"
          className="
            engineering-grid pointer-events-none
            absolute inset-0 opacity-60
          "
        />

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reducedMotion ? 0 : 0.75,
            ease: smoothEase,
          }}
          className="
            relative mx-auto max-w-7xl
            overflow-hidden rounded-[28px]
            border border-primary/20
            bg-gradient-to-br from-[#29236c] via-[#173f8c] to-[#0069c8]
            px-7 py-10 shadow-[0_24px_70px_rgba(41,35,108,0.18)]
            sm:px-10 md:px-14 md:py-12
          "
        >
          {/* Inner architectural grid overlay */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              opacity-20
              [background-image:linear-gradient(rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.22)_1px,transparent_1px)]
              [background-size:42px_42px]
              [mask-image:radial-gradient(ellipse_at_right,black_20%,transparent_78%)]
            "
          />

          {/* Ambient glow accents */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-24 h-72 w-72
              rounded-full bg-[#60b2ff]/25
              blur-[90px]
            "
          />
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-28 -left-20 h-64 w-64
              rounded-full bg-[#29236c]/50
              blur-[80px]
            "
          />

          {/* Orbital rings echoing the hero motif */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-16 top-1/2 hidden
              h-80 w-80 -translate-y-1/2
              rounded-full border border-dashed border-white/15
              lg:block
            "
          />
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-2 top-1/2 hidden
              h-52 w-52 -translate-y-1/2
              rounded-full border border-white/10
              lg:block
            "
          />

          {/* Content layout */}
          <div
            className="
              relative flex flex-col gap-6
              lg:flex-row lg:items-center lg:justify-between lg:gap-12
            "
          >
            {/* Left — Quote and supporting copy */}
            <div className="max-w-3xl">
              <div
                className="
                  inline-flex items-center gap-2.5
                  rounded-full border border-white/20
                  bg-white/10 px-4 py-1.5
                  backdrop-blur-md
                "
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#9fd0ff]" />
                <span
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.22em]
                    text-white/90 sm:text-[11px]
                  "
                >
                  Our Internal Philosophy
                </span>
              </div>

              <blockquote
                className="
                  mt-5 font-heading text-3xl
                  font-bold leading-[1.2]
                  tracking-[-0.03em] text-white
                  sm:text-4xl lg:text-[2.75rem]
                "
              >
                Quality is not an act,{" "}
                <span className="text-[#a8d4ff] sm:block">
                  it is a habit.
                </span>
              </blockquote>

              <div
                className="
                  mt-5 flex items-center gap-4
                  border-l-2 border-[#7cc0ff] pl-4
                "
              >
                <p
                  className="
                    text-sm leading-relaxed
                    text-white/80 sm:text-base
                  "
                >
                  At Dara Nexus, we live by this
                  every single day.
                </p>
              </div>
            </div>

            {/* Right — Signature decorative quote emblem */}
            <div
              aria-hidden="true"
              className="
                hidden shrink-0 items-center justify-center
                lg:flex
              "
            >
              <div
                className="
                  relative flex h-28 w-28
                  items-center justify-center
                  rounded-3xl border border-white/20
                  bg-white/10 shadow-inner
                  backdrop-blur-xl
                "
              >
                <span
                  className="
                    translate-y-4 font-heading
                    text-[6.5rem] font-bold leading-none
                    text-white/80
                  "
                >
                  &ldquo;
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
