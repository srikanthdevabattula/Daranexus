
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Target,
  Eye,
  Gem,
  Workflow,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

// ==========================================
// COMPANY PRINCIPLES
// ==========================================

const principles = [
  {
    number: "01",
    title: "Mission",
    heading: "Engineering digital excellence.",
    description:
      "To engineer digital excellence that empowers businesses to scale globally without losing the local touch.",
    icon: Target,
    keywords: [
      "Digital Excellence",
      "Business Growth",
      "Global Scalability",
    ],
  },
  {
    number: "02",
    title: "Vision",
    heading: "Building trust. Creating impact.",
    description:
      "To be the most trusted technology partner for visionary startups and established enterprises alike.",
    icon: Eye,
    keywords: [
      "Long-term Partnerships",
      "Trust",
      "Future-ready Technology",
    ],
  },
  {
    number: "03",
    title: "Values",
    heading: "Innovation with integrity.",
    description:
      "Integrity, innovation, and a relentless focus on delivering business-oriented technology solutions.",
    icon: Gem,
    keywords: [
      "Integrity",
      "Innovation",
      "Business Excellence",
    ],
  },
  {
    number: "04",
    title: "Approach",
    heading: "Your product. Our responsibility.",
    description:
      "We treat your product like our own, ensuring end-to-end accountability and transparent communication.",
    icon: Workflow,
    keywords: [
      "True Ownership",
      "Transparency",
      "Accountability",
    ],
  },
];

// ==========================================
// MAIN ABOUT SECTION
// ==========================================

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reducedMotion = useReducedMotion();

  const tabRefs =
    useRef<(HTMLButtonElement | null)[]>([]);

  const activePrinciple = principles[activeIndex];

  const ActiveIcon = activePrinciple.icon;

  function navigatePrinciple(direction: number) {
    setActiveIndex(
      (previous) =>
        (previous + direction + principles.length) %
        principles.length
    );
  }

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 30,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reducedMotion ? 0 : 0.8,
        ease,
      },
    },
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="
        relative isolate overflow-hidden
        bg-background-secondary
        py-20 md:py-24 xl:py-32
      "
    >
      {/* Subtle background lighting */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-0
          h-[600px] w-[600px]
          rounded-full bg-primary/[0.035]
          blur-[130px]
        "
      />

      <div
        className="
          relative mx-auto max-w-7xl
          px-6 lg:px-12
        "
      >
        {/* =====================================
            PART 1 — COMPANY INTRODUCTION
        ====================================== */}

        <div
          className="
            grid items-center gap-14
            lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
            lg:gap-20
          "
        >
          {/* LEFT SIDE — EDITORIAL IMAGES */}

          <motion.div
            variants={revealVariants}
            initial={
              reducedMotion ? false : "hidden"
            }
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="
              relative min-w-0
              pb-12 pr-8
              sm:pb-16 sm:pr-12
            "
          >
            {/* Main team photograph */}

            <div
              className="
                group relative
                aspect-[4/3.6]
                max-h-[440px]
                overflow-hidden
                rounded-[24px]
                bg-white
                shadow-[0_20px_60px_rgba(41,35,108,0.08)]
                xl:aspect-[4/4.3] xl:max-h-none
              "
            >
              <Image
                src="/images/about/team.jpg"
                alt="Software engineers collaborating in a modern workspace"
                fill
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 520px"
                className="
                  object-cover
                  transition-transform
                  duration-700
                  motion-safe:group-hover:scale-105
                "
              />

              {/* Image overlay */}

              <div
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-[#29236c]/65
                  via-transparent
                  to-transparent
                "
              />

              {/* Image caption */}

              <div
                className="
                  absolute bottom-7
                  left-7 right-7
                  text-white
                "
              >
                <p
                  className="
                    text-[10px]
                    font-semibold uppercase
                    tracking-[0.2em]
                    text-white/75
                  "
                >
                  The Power of Collaboration
                </p>

                <p
                  className="
                    mt-2 font-heading
                    text-xl font-bold
                    sm:text-2xl
                  "
                >
                  Built by people.
                  <br />
                  Driven by purpose.
                </p>
              </div>
            </div>

            {/* Overlapping innovation image */}

            <div
              className="
                group absolute
                bottom-0 right-0
                aspect-[4/3] w-[43%]
                overflow-hidden
                rounded-[20px]
                border-[6px]
                border-background-secondary
                bg-white
                shadow-[0_15px_40px_rgba(41,35,108,0.12)]
              "
            >
              <Image
                src="/images/about/innovation.jpg"
                alt="Technology and software engineering workspace"
                fill
                sizes="(max-width: 768px) 40vw, 250px"
                className="
                  object-cover
                  transition-transform
                  duration-700
                  motion-safe:group-hover:scale-110
                "
              />
            </div>

            {/* Established badge */}

            <div
              className="
                absolute -left-2 top-6
                rounded-r-2xl
                bg-white px-5 py-4
                shadow-[0_10px_40px_rgba(41,35,108,0.1)]
                sm:-left-4 sm:px-6
              "
            >
              <p
                className="
                  font-heading text-3xl
                  font-extrabold
                  tracking-tight text-primary
                "
              >
                2023
              </p>

              <p
                className="
                  mt-1 text-[9px]
                  font-semibold uppercase
                  tracking-[0.2em]
                  text-text-secondary
                "
              >
                Our Journey Began
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE — COMPANY INFORMATION */}

          <motion.div
            variants={revealVariants}
            initial={
              reducedMotion ? false : "hidden"
            }
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="min-w-0"
          >
            {/* Section label */}

            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />

              <span
                className="
                  text-[11px]
                  font-semibold uppercase
                  tracking-[0.2em]
                  text-primary
                "
              >
                Get to Know Us
              </span>
            </div>

            {/* Main heading */}

            <h2
              id="about-heading"
              className="
                mt-6 font-heading
                text-[clamp(32px,3.8vw,64px)]
                font-extrabold
                leading-[1.2]
                tracking-[-0.045em]
                text-foreground
              "
            >
              <span className="block">
                Who is
              </span>

              <span
                className="
                  gradient-text block
                  overflow-visible pb-2
                  leading-[1.2]
                "
              >
                Dara Nexus?
              </span>
            </h2>

            {/* Company introduction */}

            <p
              className="
                mt-6 text-lg
                font-medium leading-[1.8]
                text-foreground
                md:text-xl
              "
            >
              DARA NEXUS is a premier technology
              consulting and engineering firm
              based in Hyderabad.
            </p>

            <p
              className="
                mt-5 text-base
                leading-[1.85]
                text-text-secondary
              "
            >
              We specialize in transforming
              visionary ideas into high-performance
              digital realities.
            </p>

            <p
              className="
                mt-4 text-base
                leading-[1.85]
                text-text-secondary
              "
            >
              Our team of expert engineers and
              designers work as an extension of
              your business, ensuring that every
              line of code we write contributes
              directly to your market success.
            </p>

            {/* Editorial statement */}

            <div
              className="
                mt-8 border-l-2
                border-primary pl-5
              "
            >
              <p
                className="
                  font-heading text-lg
                  font-bold leading-relaxed
                  text-foreground
                "
              >
                More than a technology provider.
                <br />
                Your engineering partner.
              </p>
            </div>

            {/* Services link */}

            <Link
              href="/services"
              className="
                group mt-8 inline-flex
                items-center gap-3
                text-sm font-bold
                text-primary
                transition-colors
                hover:text-primary-hover
              "
            >
              Discover Our Expertise

              <span
                className="
                  flex h-9 w-9
                  items-center justify-center
                  rounded-full
                  border border-primary/20
                  transition-colors
                  group-hover:bg-primary
                  group-hover:text-white
                "
              >
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* =====================================
            PART 2 — COMPANY PRINCIPLES
        ====================================== */}

        <div className="mt-24 lg:mt-32">
          {/* Principles heading */}

          <motion.div
            variants={revealVariants}
            initial={
              reducedMotion ? false : "hidden"
            }
            whileInView="visible"
            viewport={{ once: true }}
            className="
              flex flex-col justify-between
              gap-5 md:flex-row
              md:items-end
            "
          >
            <div>
              <p
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[0.2em]
                  text-primary
                "
              >
                What Drives Us
              </p>

              <h3
                className="
                  mt-4 font-heading
                  text-[clamp(30px,3.5vw,48px)]
                  font-extrabold leading-[1.2]
                  tracking-[-0.04em]
                  text-foreground
                "
              >
                The foundation of
                <span
                  className="
                    gradient-text block
                    pb-2
                  "
                >
                  everything we build.
                </span>
              </h3>
            </div>

            <p
              className="
                max-w-sm text-sm
                leading-[1.8]
                text-text-secondary
                md:text-base
              "
            >
              Four core principles guide how we
              think, innovate and deliver technology.
            </p>
          </motion.div>

          {/* Interactive tab navigation */}

          <div
            role="tablist"
            aria-label="Company principles"
            className="
              mt-10 grid grid-cols-2
              gap-3 md:grid-cols-4
            "
          >
            {principles.map((item, index) => {
              const Icon = item.icon;

              const isActive =
                activeIndex === index;

              return (
                <button
                  key={item.title}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`principle-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`principle-panel-${index}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => {
                    let nextIndex = index;

                    if (event.key === "ArrowRight") {
                      nextIndex =
                        (index + 1) %
                        principles.length;
                    } else if (
                      event.key === "ArrowLeft"
                    ) {
                      nextIndex =
                        (index - 1 +
                          principles.length) %
                        principles.length;
                    } else if (event.key === "Home") {
                      nextIndex = 0;
                    } else if (event.key === "End") {
                      nextIndex =
                        principles.length - 1;
                    } else {
                      return;
                    }

                    event.preventDefault();

                    setActiveIndex(nextIndex);

                    tabRefs.current[nextIndex]?.focus();
                  }}
                  className={`
                    group relative flex
                    min-w-0 items-center
                    gap-3 overflow-hidden
                    rounded-2xl border
                    px-4 py-5 text-left
                    transition-all duration-300
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-primary
                    sm:px-6

                    ${
                      isActive
                        ? "border-accent text-white"
                        : "border-border bg-white text-foreground hover:border-primary/30"
                    }
                  `}
                >
                  {/* Animated active background */}

                  {isActive && (
                    <motion.div
                      layoutId="about-active-tab"
                      className="
                        absolute inset-0
                        bg-accent
                      "
                      transition={{
                        duration:
                          reducedMotion ? 0 : 0.4,
                        ease,
                      }}
                    />
                  )}

                  <Icon
                    size={23}
                    strokeWidth={1.7}
                    className={`
                      relative z-10 shrink-0
                      ${
                        isActive
                          ? "text-sky-200"
                          : "text-primary"
                      }
                    `}
                  />

                  <span
                    className="
                      relative z-10
                      font-heading
                      text-sm font-bold
                      sm:text-base
                    "
                  >
                    {item.title}
                  </span>

                  <span
                    className={`
                      relative z-10 ml-auto
                      hidden text-xs
                      font-semibold lg:block
                      ${
                        isActive
                          ? "text-white/50"
                          : "text-text-secondary/50"
                      }
                    `}
                  >
                    {item.number}
                  </span>
                </button>
              );
            })}
          </div>

          {/* =================================
              ANIMATED PRINCIPLE CONTENT
          ================================== */}

          <div
            className="
              relative mt-4
              overflow-hidden
              rounded-[28px]
              border border-border
              bg-white
              shadow-[0_15px_50px_rgba(41,35,108,0.04)]
            "
          >
            {/* Decorative engineering grid */}

            <div
              aria-hidden="true"
              className="
                engineering-grid
                pointer-events-none
                absolute inset-0
                opacity-40
                [mask-image:linear-gradient(to_left,black,transparent_65%)]
              "
            />

            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.div
                key={activePrinciple.title}
                id={`principle-panel-${activeIndex}`}
                role="tabpanel"
                aria-labelledby={`principle-tab-${activeIndex}`}
                tabIndex={0}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 15 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -10,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.3,
                  ease,
                }}
                className="
                  relative grid min-h-[340px]
                  items-center gap-8
                  p-7 sm:p-10
                  lg:grid-cols-[1.3fr_0.7fr]
                  lg:p-14
                "
              >
                {/* Principle information */}

                <div className="relative z-10 min-w-0">
                  <p
                    className="
                      text-[11px] font-bold
                      uppercase tracking-[0.2em]
                      text-primary
                    "
                  >
                    Our {activePrinciple.title}
                  </p>

                  <h4
                    className="
                      mt-5 max-w-xl
                      font-heading
                      text-[clamp(28px,3.5vw,46px)]
                      font-extrabold
                      leading-[1.2]
                      tracking-[-0.04em]
                      text-foreground
                    "
                  >
                    {activePrinciple.heading}
                  </h4>

                  <p
                    className="
                      mt-5 max-w-xl
                      text-base leading-[1.85]
                      text-text-secondary
                      md:text-lg
                    "
                  >
                    {activePrinciple.description}
                  </p>

                  {/* Principle keywords */}

                  <div
                    className="
                      mt-7 flex flex-wrap gap-2
                    "
                  >
                    {activePrinciple.keywords.map(
                      (keyword) => (
                        <span
                          key={keyword}
                          className="
                            rounded-full
                            border border-primary/10
                            bg-primary/[0.04]
                            px-4 py-2
                            text-xs font-medium
                            text-primary
                          "
                        >
                          {keyword}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Animated architectural icon */}

                <div
                  aria-hidden="true"
                  className="
                    relative hidden
                    h-[260px]
                    items-center justify-center
                    lg:flex
                  "
                >
                  {/* Large background number */}

                  <span
                    className="
                      absolute right-0 top-0
                      font-heading text-[160px]
                      font-extrabold leading-none
                      tracking-[-0.08em]
                      text-primary/[0.035]
                    "
                  >
                    {activePrinciple.number}
                  </span>

                  {/* Outer orbit */}

                  <div
                    className="
                      absolute h-[230px]
                      w-[230px] rounded-full
                      border border-dashed
                      border-primary/15
                    "
                  />

                  {/* Inner orbit */}

                  <div
                    className="
                      absolute h-[180px]
                      w-[180px] rounded-full
                      border border-primary/10
                      bg-primary/[0.025]
                    "
                  />

                  {/* Rotating connection point */}

                  <motion.div
                    animate={
                      reducedMotion
                        ? { rotate: 0 }
                        : { rotate: 360 }
                    }
                    transition={{
                      duration: 18,
                      repeat: reducedMotion
                        ? 0
                        : Infinity,
                      ease: "linear",
                    }}
                    className="
                      absolute h-[230px]
                      w-[230px]
                    "
                  >
                    <span
                      className="
                        absolute left-1/2
                        top-0 h-2.5 w-2.5
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full bg-primary
                        shadow-[0_0_12px_rgba(0,105,200,0.5)]
                      "
                    />
                  </motion.div>

                  {/* Main glass icon */}

                  <motion.div
                    initial={
                      reducedMotion
                        ? false
                        : {
                            scale: 0.85,
                            rotate: -10,
                          }
                    }
                    animate={{
                      scale: 1,
                      rotate: 0,
                    }}
                    transition={{
                      duration: reducedMotion
                        ? 0
                        : 0.6,
                      ease,
                    }}
                    className="
                      relative flex h-[125px]
                      w-[125px]
                      items-center justify-center
                      rounded-[32px]
                      border border-primary/15
                      bg-gradient-to-br
                      from-white to-blue-50
                      text-primary
                      shadow-[0_20px_50px_rgba(0,105,200,0.12)]
                    "
                  >
                    <ActiveIcon
                      size={58}
                      strokeWidth={1.3}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom navigation */}

            <div
              className="
                relative flex
                items-center justify-between
                gap-4 border-t border-border
                px-7 py-5 sm:px-10
                lg:px-14
              "
            >
              <div className="flex items-center gap-3">
                <span
                  className="
                    font-heading text-sm
                    font-bold text-primary
                  "
                >
                  {activePrinciple.number}
                </span>

                <div
                  className="
                    h-[3px] w-20
                    overflow-hidden
                    rounded-full bg-border
                    sm:w-32
                  "
                >
                  <motion.div
                    animate={{
                      width: `${
                        ((activeIndex + 1) /
                          principles.length) *
                        100
                      }%`,
                    }}
                    transition={{
                      duration:
                        reducedMotion ? 0 : 0.4,
                    }}
                    className="
                      h-full rounded-full
                      bg-primary
                    "
                  />
                </div>

                <span
                  className="
                    text-xs font-semibold
                    text-text-secondary
                  "
                >
                  04
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous principle"
                  onClick={() =>
                    navigatePrinciple(-1)
                  }
                  className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full
                    border border-border
                    text-foreground
                    transition-colors
                    hover:border-primary
                    hover:text-primary
                  "
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  type="button"
                  aria-label="Next principle"
                  onClick={() =>
                    navigatePrinciple(1)
                  }
                  className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full bg-primary
                    text-white
                    transition-colors
                    hover:bg-primary-hover
                  "
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
