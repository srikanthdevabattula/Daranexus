
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowDown,
  Check,
  Cpu,
  PenTool,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
} from "lucide-react";

import {
  SERVICES,
  type Service,
} from "@/constants/services";

const ease = [0.22, 1, 0.36, 1] as const;

const serviceIcons = [
  Cpu,
  PenTool,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
];

// ==========================================
// INDIVIDUAL SERVICE SHOWCASE
// ==========================================

function ServiceShowcase({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const sectionRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  const isReversed = index % 2 !== 0;

  const Icon = serviceIcons[index] ?? Cpu;

  // Track the service while scrolling
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle image parallax
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-5%", "5%"]
  );

  return (
    <div
      ref={sectionRef}
      id={service.id}
      className="
        relative scroll-mt-28
        border-t border-border
        py-14 md:py-20 xl:py-24
      "
    >
      <div
        className="
          grid items-center gap-10
          lg:grid-cols-2 lg:gap-12 xl:gap-20
        "
      >
        {/* =================================
            CINEMATIC SERVICE IMAGE
        ================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 35,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.9,
            ease,
          }}
          className={`
            relative min-w-0
            ${
              isReversed
                ? "lg:order-2"
                : "lg:order-1"
            }
          `}
        >
          {/* Image container */}

          <div
            className="
              group relative isolate
              aspect-[16/10] max-h-[400px]
              overflow-hidden
              rounded-[24px]
              bg-background-secondary
              shadow-[0_20px_60px_rgba(41,35,108,0.08)]
              xl:aspect-[4/3] xl:max-h-none xl:rounded-[28px]
            "
          >
            {/* Parallax image layer */}

            <motion.div
              style={{
                y: reducedMotion ? 0 : imageY,
              }}
              className="
                absolute inset-x-0
                -bottom-[8%] -top-[8%]
              "
            >
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, (max-width: 1440px) 45vw, 600px"
                className="
                  object-cover
                  transition-transform
                  duration-700
                  motion-safe:group-hover:scale-105
                "
              />
            </motion.div>

            {/* Brand gradient overlay */}

            <div
              aria-hidden="true"
              className="
                absolute inset-0
                bg-gradient-to-t
                from-[#29236c]/75
                via-[#29236c]/5
                to-transparent
              "
            />

            {/* Top service number */}

            <div
              className="
                absolute left-5 top-5
                flex items-center gap-2
                rounded-full
                border border-white/25
                bg-white/15
                px-4 py-2
                text-white backdrop-blur-xl
                sm:left-7 sm:top-7
              "
            >
              <span
                className="
                  h-1.5 w-1.5
                  rounded-full bg-sky-300
                "
              />

              <span
                className="
                  text-[10px]
                  font-semibold
                  tracking-[0.15em]
                "
              >
                SERVICE {service.number}
              </span>
            </div>

            {/* Bottom image identity */}

            <div
              className="
                absolute bottom-6
                left-6 right-6
                flex items-end
                justify-between gap-4
                text-white
                sm:bottom-8 sm:left-8 sm:right-8
              "
            >
              <div>
                <p
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.2em]
                    text-white/70
                  "
                >
                  Dara Nexus Expertise
                </p>

                <p
                  className="
                    mt-2 font-heading
                    text-lg font-bold
                    sm:text-2xl
                  "
                >
                  {service.category}
                </p>
              </div>

              <div
                className="
                  flex h-12 w-12
                  shrink-0 items-center
                  justify-center rounded-2xl
                  border border-white/25
                  bg-white/15
                  backdrop-blur-xl
                  sm:h-14 sm:w-14
                "
              >
                <Icon
                  size={25}
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </div>

          {/* Decorative image footer */}

          <div
            className="
              mt-5 flex items-center
              justify-between gap-3
            "
          >
            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.18em]
                text-text-secondary
              "
            >
              Technology. Innovation. Impact.
            </span>

            <div className="flex items-center gap-1.5">
              {SERVICES.map((item, dotIndex) => (
                <span
                  key={item.id}
                  className={`
                    h-1.5 rounded-full
                    ${
                      dotIndex === index
                        ? "w-6 bg-primary"
                        : "w-1.5 bg-border"
                    }
                  `}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* =================================
            SERVICE INFORMATION
        ================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            delay: reducedMotion ? 0 : 0.12,
            ease,
          }}
          className={`
            relative min-w-0
            ${
              isReversed
                ? "lg:order-1"
                : "lg:order-2"
            }
          `}
        >
          {/* Large decorative number */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-2 -top-12
              hidden font-heading
              text-[140px] font-extrabold
              leading-none
              tracking-[-0.08em]
              text-primary/[0.035]
              sm:block
            "
          >
            {service.number}
          </span>

          <div className="relative z-10">
            {/* Category label */}

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />

              <span
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[0.18em]
                  text-primary
                "
              >
                {service.category}
              </span>
            </div>

            {/* Service title */}

            <h3
              className="
                mt-5 font-heading
                text-[clamp(26px,2.8vw,44px)]
                font-extrabold
                leading-[1.2]
                tracking-[-0.04em]
                text-foreground
              "
            >
              {service.title}
            </h3>

            {/* Main description */}

            <p
              className="
                mt-5 text-base
                font-medium leading-[1.8]
                text-foreground/85
                md:text-lg
              "
            >
              {service.description}
            </p>

            {/* Extended description */}

            <p
              className="
                mt-4 text-sm
                leading-[1.85]
                text-text-secondary
                md:text-base
              "
            >
              {service.details}
            </p>

            {/* Service capabilities */}

            <div className="mt-7">
              <p
                className="
                  text-[11px] font-bold
                  uppercase tracking-[0.18em]
                  text-foreground
                "
              >
                Our Capabilities
              </p>

              <div
                className="
                  mt-4 grid grid-cols-1
                  gap-x-5 gap-y-3
                  sm:grid-cols-2
                "
              >
                {service.capabilities.map(
                  (capability) => (
                    <div
                      key={capability}
                      className="
                        flex items-center gap-2.5
                      "
                    >
                      <span
                        className="
                          flex h-5 w-5
                          shrink-0 items-center
                          justify-center
                          rounded-full
                          bg-primary/[0.07]
                          text-primary
                        "
                      >
                        <Check
                          size={12}
                          strokeWidth={2}
                        />
                      </span>

                      <span
                        className="
                          text-sm
                          text-text-secondary
                        "
                      >
                        {capability}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Learn More button */}

            <Link
              href="/contact"
              className="
                group mt-8 inline-flex
                items-center gap-5
                rounded-full
                border border-primary/20
                bg-white
                py-2 pl-6 pr-2
                text-xs font-bold
                tracking-[0.08em]
                text-primary
                transition-all duration-300
                hover:border-primary
                hover:bg-primary
                hover:text-white
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-primary
              "
            >
              LEARN MORE

              <span
                className="
                  flex h-9 w-9
                  items-center justify-center
                  rounded-full bg-primary
                  text-white
                  transition-colors
                  group-hover:bg-white/15
                "
              >
                <ArrowUpRight
                  size={18}
                  className="
                    transition-transform
                    duration-300
                    motion-safe:group-hover:rotate-12
                  "
                />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN SERVICES SECTION
// ==========================================

export default function Services() {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  const heroImageY = useTransform(
    heroScrollProgress,
    [0, 1],
    ["-6%", "6%"]
  );

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="
        relative isolate overflow-hidden
        bg-background
        py-20 md:py-24 xl:py-32
      "
    >
      {/* Background decoration */}

      <div
        aria-hidden="true"
        className="
          engineering-grid
          pointer-events-none
          absolute inset-x-0 top-0
          h-[550px] opacity-40
          [mask-image:linear-gradient(to_bottom,black,transparent)]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-40 top-0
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
        {/* =================================
            CINEMATIC SERVICES HERO CARD
        ================================== */}

        <motion.div
          ref={heroRef}
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.75,
            ease,
          }}
          className="
            relative isolate
            min-h-[380px]
            overflow-hidden
            rounded-[28px]
            bg-accent
            sm:min-h-[420px]
            lg:min-h-[clamp(380px,56vh,480px)]
            xl:min-h-[540px]
            lg:rounded-[36px]
          "
        >
          {/* Parallax photograph */}

          <motion.div
            style={{
              y: reducedMotion ? 0 : heroImageY,
            }}
            className="
              absolute inset-x-0
              -bottom-[8%] -top-[8%]
            "
          >
            <Image
              src="/images/services/services.webp"
              alt="Indian software engineers collaborating in a modern glass office"
              fill
              preload
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover object-[78%_28%]"
            />
          </motion.div>

          {/* Cinematic gradient overlays */}

          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-gradient-to-r
              from-[#16133e]/95
              via-[#29236c]/65
              to-[#29236c]/10
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-gradient-to-t
              from-[#16133e]/50
              to-transparent
            "
          />

          {/* Hero content */}

          <div
            className="
              relative flex
              min-h-[380px]
              flex-col justify-end
              p-6 text-white
              sm:min-h-[420px]
              sm:p-9
              lg:min-h-[clamp(380px,56vh,480px)]
              lg:p-11
              xl:min-h-[540px]
              xl:p-14
            "
          >
            <div
              className="
                mb-auto flex w-fit
                items-center gap-2
                rounded-full
                border border-white/20
                bg-white/10
                px-4 py-2
                backdrop-blur-xl
              "
            >
              <Cpu size={15} />

              <span
                className="
                  text-[10px]
                  font-semibold uppercase
                  tracking-[0.18em]
                "
              >
                Our Services
              </span>
            </div>

            <div className="mt-12 max-w-xl">
              <p
                className="
                  text-[11px]
                  font-semibold uppercase
                  tracking-[0.2em]
                  text-sky-200
                "
              >
                Engineering Excellence
              </p>

              <h1
                id="services-heading"
                className="
                  mt-4 font-heading
                  text-[clamp(28px,3.5vw,52px)]
                  font-extrabold
                  leading-[1.18]
                  tracking-[-0.04em]
                "
              >
                Engineering Your
                <br />
                Next Big Idea.
              </h1>

              <p
                className="
                  mt-5 max-w-md
                  text-sm leading-[1.85]
                  text-white/80
                  md:text-base
                "
              >
                Comprehensive technology solutions
                designed to scale your business
                and dominate the market.
              </p>

              <a
                href={`#${SERVICES[0].id}`}
                className="
                  group mt-7 inline-flex
                  items-center gap-4
                  rounded-full bg-white
                  py-2 pl-5 pr-2
                  text-sm font-bold
                  text-accent
                  transition-colors
                  hover:bg-blue-50
                "
              >
                Explore Our Services

                <span
                  className="
                    flex h-9 w-9
                    items-center justify-center
                    rounded-full
                    bg-primary text-white
                  "
                >
                  <ArrowDown
                    size={18}
                    className="
                      transition-transform
                      motion-safe:group-hover:translate-y-0.5
                    "
                  />
                </span>
              </a>
            </div>
          </div>

          {/* Decorative corner label */}

          <div
            className="
              absolute bottom-12 right-12
              hidden text-right
              text-white lg:block
            "
          >
            <p
              className="
                font-heading text-lg
                font-bold tracking-wide
              "
            >
              DARA NEXUS
            </p>

            <p
              className="
                mt-1 text-[9px]
                uppercase tracking-[0.25em]
                text-white/60
              "
            >
              Engineering the Future
            </p>
          </div>
        </motion.div>

        {/* =================================
            QUICK SERVICE NAVIGATION
        ================================== */}

        <motion.nav
          aria-label="Explore core services"
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 15 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.7,
            delay: reducedMotion ? 0 : 0.22,
            ease,
          }}
          className="
            mx-auto mt-10
            flex max-w-5xl
            flex-wrap justify-center
            gap-2.5
          "
        >
          {SERVICES.map((service, index) => {
            const Icon =
              serviceIcons[index] ?? Cpu;

            return (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="
                  group inline-flex
                  items-center gap-2
                  rounded-full
                  border border-border
                  bg-white px-4 py-3
                  text-xs font-medium
                  text-foreground
                  transition-colors duration-300
                  hover:border-primary/30
                  hover:bg-primary/[0.04]
                  hover:text-primary
                "
              >
                <Icon
                  size={15}
                  strokeWidth={1.7}
                  className="text-primary"
                />

                {service.category}

                <ArrowDown
                  size={12}
                  className="
                    text-text-secondary/50
                    group-hover:text-primary
                  "
                />
              </a>
            );
          })}
        </motion.nav>

        {/* =================================
            ALL FIVE CORE SERVICES
        ================================== */}

        <div className="mt-16 md:mt-20">
          {SERVICES.map((service, index) => (
            <ServiceShowcase
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>

        {/* =================================
            FINAL SERVICE CTA
        ================================== */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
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
            duration: reducedMotion ? 0 : 0.8,
            ease,
          }}
          className="
            relative isolate
            overflow-hidden
            rounded-[32px]
            border border-primary/10
            bg-background-secondary
            p-8 md:p-14
          "
        >
          {/* Background grid */}

          <div
            aria-hidden="true"
            className="
              engineering-grid
              pointer-events-none
              absolute inset-0
              opacity-50
              [mask-image:linear-gradient(to_left,black,transparent)]
            "
          />

          {/* Ambient lighting */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-20 -top-20
              h-80 w-80 rounded-full
              bg-primary/[0.08]
              blur-[100px]
            "
          />

          <div
            className="
              relative flex flex-col
              items-start justify-between
              gap-8 md:flex-row
              md:items-center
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
                Let&apos;s Build Together
              </p>

              <h3
                className="
                  mt-4 font-heading
                  text-[clamp(28px,3.2vw,44px)]
                  font-extrabold
                  leading-[1.2]
                  tracking-[-0.04em]
                  text-foreground
                "
              >
                Your vision.
                <span className="gradient-text block pb-2">
                  Our engineering expertise.
                </span>
              </h3>

              <p
                className="
                  mt-3 max-w-lg
                  text-sm leading-[1.8]
                  text-text-secondary
                  md:text-base
                "
              >
                Let&apos;s turn your next idea
                into a scalable digital solution.
              </p>
            </div>

            <Link
              href="/contact"
              className="
                group inline-flex
                shrink-0 items-center
                gap-5 rounded-full
                bg-primary
                py-3 pl-6 pr-3
                text-sm font-semibold
                text-white
                shadow-[0_10px_30px_rgba(0,105,200,0.18)]
                transition-colors duration-300
                hover:bg-primary-hover
              "
            >
              Discuss Your Project

              <span
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full bg-white/15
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
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
