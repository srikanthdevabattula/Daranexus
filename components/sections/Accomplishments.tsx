
"use client";

import { useEffect, useRef, useState } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";

import {
  Users,
  Layers3,
  CalendarDays,
  Award,
  ArrowUpRight,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

// ==========================================
// COMPANY ACCOMPLISHMENTS
// ==========================================

const accomplishments = [
  {
    number: "01",
    category: "Our Clients",
    value: 50,
    suffix: "+",
    title: "Happy Clients",
    description:
      "Serving diverse enterprise clients and startups globally.",
    icon: Users,
    animateValue: true,
  },
  {
    number: "02",
    category: "Our Delivery",
    value: 100,
    suffix: "+",
    title: "Successful Projects",
    description:
      "Delivering end-to-end modern solutions on schedule.",
    icon: Layers3,
    animateValue: true,
  },
  {
    number: "03",
    category: "Our Journey",
    value: 2023,
    suffix: "",
    title: "Established",
    description:
      "Founded with a vision of global engineering excellence.",
    icon: CalendarDays,
    animateValue: false,
  },
  {
    number: "04",
    category: "Our Commitment",
    value: 98,
    suffix: "%",
    title: "Client Satisfaction",
    description:
      "Consistently rated highly for communication and output quality.",
    icon: Award,
    animateValue: true,
  },
];

// ==========================================
// ANIMATED COUNTER
// ==========================================

function AnimatedCounter({
  value,
  suffix,
  animateValue,
}: {
  value: number;
  suffix: string;
  animateValue: boolean;
}) {
  const counterRef = useRef<HTMLSpanElement>(null);

  const isInView = useInView(counterRef, {
    once: true,
    amount: 0.5,
  });

  const reducedMotion = useReducedMotion();

  const [displayValue, setDisplayValue] = useState(
    animateValue ? 0 : value
  );

  useEffect(() => {
    if (!animateValue || reducedMotion) {
      setDisplayValue(value);
      return;
    }

    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],

      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [
    value,
    isInView,
    reducedMotion,
    animateValue,
  ]);

  return (
    <span
      ref={counterRef}
      className="inline-flex items-start"
    >
      {/* Accessible final value */}
      <span className="sr-only">
        {value}
        {suffix}
      </span>

      {/* Animated visual number */}
      <span
        aria-hidden="true"
        className="
          accomplishment-number
          font-heading
          text-[clamp(48px,5.5vw,82px)]
          font-extrabold leading-[1.2]
          tracking-[-0.065em]
          tabular-nums
        "
      >
        {displayValue}
      </span>

      {suffix && (
        <span
          aria-hidden="true"
          className="
            ml-1 mt-2 font-heading
            text-3xl font-bold
            text-[#55cfff]
            lg:text-4xl
          "
        >
          {suffix}
        </span>
      )}
    </span>
  );
}

// ==========================================
// DECORATIVE DIGITAL PARTICLES
// ==========================================

function DigitalParticles() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute
        inset-0 overflow-hidden
      "
    >
      {Array.from({ length: 24 }, (_, index) => (
        <span
          key={index}
          style={{
            left: `${(index * 37 + 7) % 100}%`,
            top: `${(index * 23 + 11) % 100}%`,
            animationDelay: `${index * 0.35}s`,
            animationDuration: `${4 + (index % 5)}s`,
          }}
          className="
            accomplishment-particle
            absolute h-1 w-1
            rounded-full bg-sky-300/50
          "
        />
      ))}
    </div>
  );
}

// ==========================================
// MAIN ACCOMPLISHMENTS SECTION
// ==========================================

export default function Accomplishments() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="accomplishments"
      aria-labelledby="accomplishments-heading"
      className="
        accomplishment-section
        relative isolate overflow-hidden
        py-24 text-white md:py-32
      "
    >
      {/* Engineering grid background */}
      <div
        aria-hidden="true"
        className="
          accomplishment-grid
          pointer-events-none absolute inset-0
        "
      />

      {/* Ambient blue lighting */}
      <div
        aria-hidden="true"
        className="
          accomplishment-glow
          pointer-events-none absolute
          -right-[15%] -top-[30%]
          h-[700px] w-[700px]
          rounded-full bg-primary/30
          blur-[150px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-[30%] -left-[15%]
          h-[600px] w-[600px]
          rounded-full bg-primary/20
          blur-[140px]
        "
      />

      <DigitalParticles />

      <div
        className="
          relative z-10 mx-auto
          max-w-7xl px-6 lg:px-12
        "
      >
        {/* Section introduction */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease,
          }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* Section label */}
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-sky-300/50" />

            <span
              className="
                text-xs font-semibold uppercase
                tracking-[0.25em] text-sky-200
              "
            >
              Our Accomplishments
            </span>

            <span className="h-px w-10 bg-sky-300/50" />
          </div>

          {/* Main heading */}
          <h2
            id="accomplishments-heading"
            className="
              mt-7 font-heading
              text-[clamp(34px,4.5vw,64px)]
              font-extrabold leading-[1.2]
              tracking-[-0.045em] text-white
            "
          >
            Delivering Trusted
            <span className="block">
              IT Solutions{" "}
              <span className="accomplishment-number">
                Since 2023.
              </span>
            </span>
          </h2>

          {/* Original company description */}
          <p
            className="
              mx-auto mt-6 max-w-3xl
              text-base leading-[1.85]
              text-white/70 md:text-lg
            "
          >
            Since our establishment in 2023,
            DaraNexus has helped businesses accelerate
            digital transformation through innovative
            software development, cloud solutions,
            AI, and IT consulting services.
          </p>
        </motion.div>

        {/* Accomplishment statistics */}
        <div
          className="
            mt-16 grid grid-cols-1
            overflow-hidden rounded-[28px]
            border border-white/15
            bg-white/10 gap-px
            sm:grid-cols-2
            lg:mt-20 lg:grid-cols-4
          "
        >
          {accomplishments.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.7,
                  delay: reducedMotion
                    ? 0
                    : index * 0.12,
                  ease,
                }}
                className="
                  group relative min-w-0
                  overflow-hidden
                  bg-[#29236c]
                  p-7 transition-colors
                  duration-500
                  hover:bg-[#253c80]
                  xl:p-8
                "
              >
                {/* Hover lighting */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -right-20 -top-20
                    h-52 w-52 rounded-full
                    bg-primary/20 opacity-0
                    blur-[70px]
                    transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />

                <div className="relative z-10">
                  {/* Icon and index */}
                  <div className="flex items-center justify-between">
                    <div
                      className="
                        flex h-12 w-12
                        items-center justify-center
                        rounded-xl border
                        border-white/15
                        bg-white/[0.07]
                        text-sky-200
                      "
                    >
                      <Icon
                        size={23}
                        strokeWidth={1.6}
                      />
                    </div>

                    <span
                      className="
                        font-heading text-xs
                        font-semibold text-white/40
                      "
                    >
                      {item.number}
                    </span>
                  </div>

                  {/* Category */}
                  <p
                    className="
                      mt-8 text-[10px]
                      font-semibold uppercase
                      tracking-[0.2em]
                      text-sky-200/80
                    "
                  >
                    {item.category}
                  </p>

                  {/* Animated number */}
                  <div className="mt-2">
                    <AnimatedCounter
                      value={item.value}
                      suffix={item.suffix}
                      animateValue={item.animateValue}
                    />
                  </div>

                  {/* Metric title */}
                  <h3
                    className="
                      mt-3 font-heading
                      text-xl font-bold
                      leading-[1.3] text-white
                    "
                  >
                    {item.title}
                  </h3>

                  {/* Metric description */}
                  <p
                    className="
                      mt-3 text-sm
                      leading-[1.8] text-white/65
                    "
                  >
                    {item.description}
                  </p>

                  {/* Animated underline */}
                  <div
                    aria-hidden="true"
                    className="
                      mt-7 h-[2px] w-10
                      rounded-full bg-sky-300/50
                      transition-all duration-500
                      motion-safe:group-hover:w-20
                      group-hover:bg-sky-300
                    "
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Start Your Project CTA */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            ease,
          }}
          className="
            mt-16 flex flex-col
            items-start justify-between gap-8
            border-t border-white/15 pt-12
            md:flex-row md:items-center
            lg:mt-20
          "
        >
          <div>
            <p
              className="
                text-xs font-semibold uppercase
                tracking-[0.22em] text-sky-200
              "
            >
              Your Next Chapter
            </p>

            <h3
              className="
                mt-4 font-heading
                text-3xl font-bold
                leading-[1.25]
                tracking-[-0.035em]
                text-white md:text-4xl
              "
            >
              Ready to Build Your
              <span className="block">
                Next Digital Solution?
              </span>
            </h3>
          </div>

          <a
            href="#contact"
            className="
              group inline-flex shrink-0
              items-center gap-5
              rounded-full bg-white
              py-3 pl-7 pr-3
              text-sm font-bold text-accent
              shadow-[0_10px_40px_rgba(0,0,0,0.12)]
              transition-colors duration-300
              hover:bg-blue-50
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-sky-300
            "
          >
            Start Your Project

            <span
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full bg-primary
                text-white transition-colors
                group-hover:bg-accent
              "
            >
              <ArrowUpRight
                size={20}
                className="
                  transition-transform
                  duration-300
                  motion-safe:group-hover:rotate-12
                "
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
