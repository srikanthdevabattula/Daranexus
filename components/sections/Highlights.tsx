
"use client";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  Globe2,
  Handshake,
  Zap,
} from "lucide-react";

// Smooth animation easing
const smoothEase = [0.22, 1, 0.36, 1] as const;

// Company core principles
const highlights = [
  {
    number: "01",
    icon: Globe2,
    title: "Market Intelligence",
    description:
      "We understand the market landscape.",
    detail:
      "Every solution begins with a deep understanding of your business, customers and industry.",
  },
  {
    number: "02",
    icon: Handshake,
    title: "True Ownership",
    description:
      "We treat your product like our own business.",
    detail:
      "Your success is our responsibility. We bring dedication, accountability and care to every project.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Beyond Boundaries",
    description:
      "We work when you work (and when you don’t).",
    detail:
      "Our commitment goes beyond working hours, time zones and conventional expectations.",
  },
];

// Staggered parent animation
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

// Scroll reveal animation
const revealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: smoothEase,
    },
  },
};

export default function Highlights() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="
        relative overflow-hidden
        bg-background-secondary
        px-6 py-20
        md:py-24 lg:px-12 lg:py-28
      "
    >
      {/* Engineering grid background */}
      <div
        aria-hidden="true"
        className="
          engineering-grid pointer-events-none
          absolute inset-0 opacity-50
        "
      />

      {/* Ambient blue glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 -top-40
          h-[500px] w-[500px]
          rounded-full bg-primary/10
          blur-[140px]
        "
      />

      {/* Ambient indigo glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -left-40
          h-[400px] w-[400px]
          rounded-full bg-accent/5
          blur-[120px]
        "
      />

      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.1,
        }}
        className="relative mx-auto max-w-7xl"
      >
        {/* Section heading */}
        <motion.div
          variants={revealVariants}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Section label */}
          <div
            className="
              inline-flex items-center gap-2
              rounded-full border border-primary/15
              bg-primary/5 px-4 py-2
            "
          >
            <span className="h-2 w-2 rounded-full bg-primary" />

            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-primary sm:text-xs
              "
            >
              The Dara Nexus Difference
            </span>
          </div>

          {/* Main heading */}
          <h2
            id="highlights-heading"
            className="
              mt-6 font-heading
              text-3xl font-bold
              leading-[1.15]
              tracking-[-0.04em]
              text-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            More Than Technology.

            <span className="gradient-text mt-2 block pb-2">
              A Partner in Your Growth.
            </span>
          </h2>

          {/* Section description */}
          <p
            className="
              mx-auto mt-4 max-w-xl
              text-base leading-relaxed
              text-text-secondary
            "
          >
            Built on understanding, ownership and
            commitment. Three principles that define
            how we engineer your success.
          </p>
        </motion.div>

        {/* Highlights cards */}
        <div
          className="
            mt-12 grid grid-cols-1 gap-6
            md:grid-cols-3
            lg:mt-16 lg:gap-8
          "
        >
          {highlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <motion.article
                key={highlight.number}
                variants={revealVariants}
                whileHover={
                  reduceMotion ? undefined : { y: -8 }
                }
                className="
                  group relative flex flex-col
                  overflow-hidden rounded-3xl
                  border border-border
                  bg-white p-7
                  shadow-sm
                  transition-shadow duration-500
                  hover:shadow-xl
                  hover:shadow-primary/10
                  lg:p-9
                "
              >
                {/* Card hover glow */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-20 -top-20
                    h-48 w-48 rounded-full
                    bg-primary/10 opacity-0
                    blur-[60px]
                    transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />

                {/* Top animated accent */}
                <div
                  aria-hidden="true"
                  className="
                    absolute left-0 top-0
                    h-[3px] w-full
                    origin-left scale-x-0
                    bg-gradient-to-r
                    from-primary to-accent
                    transition-transform duration-500
                    group-hover:scale-x-100
                  "
                />

                {/* Icon and card number */}
                <div
                  className="
                    relative flex items-center
                    justify-between
                  "
                >
                  <div
                    className="
                      flex h-16 w-16 items-center
                      justify-center rounded-2xl
                      border border-primary/10
                      bg-primary/5 text-primary
                      transition-all duration-500
                      group-hover:bg-primary
                      group-hover:text-white
                      motion-safe:group-hover:rotate-[-8deg]
                      motion-safe:group-hover:scale-110
                    "
                  >
                    <Icon
                      size={30}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="
                      font-heading text-5xl
                      font-extrabold tracking-tight
                      text-foreground/10
                      transition-colors duration-500
                      group-hover:text-primary/20
                    "
                  >
                    {highlight.number}
                  </span>
                </div>

                {/* Card heading */}
                <h3
                  className="
                    relative mt-8 font-heading
                    text-xl font-bold
                    tracking-tight text-foreground
                    lg:text-2xl
                  "
                >
                  {highlight.title}
                </h3>

                {/* Original company principle */}
                <p
                  className="
                    relative mt-4
                    text-base font-medium
                    leading-relaxed text-foreground
                  "
                >
                  {highlight.description}
                </p>

                {/* Additional description */}
                <p
                  className="
                    relative mt-3 flex-1
                    text-sm leading-[1.85]
                    text-text-secondary
                  "
                >
                  {highlight.detail}
                </p>

                {/* Animated bottom engineering line */}
                <div
                  aria-hidden="true"
                  className="
                    relative mt-8 flex
                    items-center justify-between
                    border-t border-border pt-5
                  "
                >
                  <div
                    className="
                      h-[3px] w-12 rounded-full
                      bg-gradient-to-r
                      from-primary to-accent
                      transition-all duration-700
                      group-hover:w-28
                    "
                  />

                  {/* Decorative circuit nodes */}
                  <div className="flex items-center gap-1.5">
                    <span
                      className="
                        h-1.5 w-1.5 rounded-full
                        bg-primary/20
                        transition-colors
                        group-hover:bg-primary
                      "
                    />

                    <span
                      className="
                        h-1.5 w-1.5 rounded-full
                        bg-primary/30
                        transition-colors
                        group-hover:bg-primary
                      "
                    />

                    <span
                      className="
                        h-1.5 w-1.5 rounded-full
                        bg-primary/40
                        transition-colors
                        group-hover:bg-primary
                      "
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
