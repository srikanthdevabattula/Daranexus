
"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  MapPin,
  Mail,
  Globe2,
  MousePointer2,
} from "lucide-react";

// ==========================================
// LOAD THE 3D WORKSPACE
// ==========================================

const WorkspaceScene = dynamic(
  () => import("@/components/three/WorkspaceScene"),
  {
    ssr: false,

    loading: () => (
      <div
        className="
          flex h-[320px] w-full
          items-center justify-center
          md:h-[450px] lg:h-[min(480px,58vh)] xl:h-[min(600px,64vh)]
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

const ease = [0.22, 1, 0.36, 1] as const;

// ==========================================
// ENGINEERING EXCELLENCE SECTION
// ==========================================

export default function EngineeringExcellence() {
  const reducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 24,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reducedMotion ? 0 : 0.75,
        ease,
      },
    },
  };

  return (
    <section
      id="engineering-excellence"
      aria-labelledby="engineering-excellence-heading"
      className="
        relative isolate overflow-hidden
        bg-background py-20 md:py-24 xl:py-32
      "
    >
      {/* =====================================
          DECORATIVE BACKGROUND
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          engineering-grid
          pointer-events-none absolute inset-0
          opacity-50
          [mask-image:radial-gradient(ellipse_at_right,black,transparent_75%)]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-1/2
          h-[700px] w-[700px]
          -translate-y-1/2 rounded-full
          bg-primary/[0.035]
          blur-[130px]
        "
      />

      {/* =====================================
          MAIN CONTENT CONTAINER
      ====================================== */}

      <div
        className="
          relative mx-auto max-w-7xl
          px-6 lg:px-12
        "
      >
        <div
          className="
            grid items-center gap-10
            lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]
            lg:gap-6
          "
        >
          {/* =================================
              LEFT SIDE — TEXT CONTENT
          ================================== */}

          <motion.div
            variants={containerVariants}
            initial={
              reducedMotion ? false : "hidden"
            }
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="
              relative z-20 min-w-0
              overflow-visible
            "
          >
            {/* Section label */}

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <span
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-full
                  border border-primary/10
                  bg-primary/[0.05]
                  text-primary
                "
              >
                <Globe2
                  size={18}
                  strokeWidth={1.7}
                />
              </span>

              <span
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[0.2em]
                  text-primary
                "
              >
                Local Roots. Global Vision.
              </span>
            </motion.div>

            {/* Main heading */}

            <motion.h2
  id="engineering-excellence-heading"
  variants={itemVariants}
  className="
    mt-7 font-heading
    text-[clamp(28px,3vw,48px)]
    font-extrabold leading-[1.2]
    tracking-[-0.045em]
    text-foreground
  "
>
  <span className="block">
    Engineering Excellence.
  </span>

  <span
    className="
      gradient-text block
      overflow-visible
      leading-[1.2] pb-2
    "
  >
    Global Impact.
  </span>
</motion.h2>

            {/* Company description */}

            <motion.p
              variants={itemVariants}
              className="
                mt-6 max-w-xl
                text-base leading-[1.85]
                text-text-secondary
                md:text-lg
              "
            >
              We bridge the gap between ambitious
              ideas and scalable technology,
              providing end-to-end engineering
              solutions that drive real business
              growth.
            </motion.p>

            {/* Decorative divider */}

            <motion.div
              variants={itemVariants}
              className="
                my-8 h-px w-full max-w-lg
                bg-gradient-to-r
                from-primary/30
                via-border to-transparent
              "
            />

            {/* Inquiry introduction */}

            <motion.div variants={itemVariants}>
              <h3
                className="
                  font-heading text-xl
                  font-bold text-foreground
                  md:text-2xl
                "
              >
                Ready to start your Nexus?
              </h3>

              <p
                className="
                  mt-3 max-w-md text-sm
                  leading-[1.8]
                  text-text-secondary
                  md:text-base
                "
              >
                Connect with us today and
                let&apos;s build something
                extraordinary together.
              </p>
            </motion.div>

            {/* =================================
                CONTACT INFORMATION
            ================================== */}

            <motion.div
              variants={itemVariants}
              className="mt-7 space-y-4"
            >
              {/* Location */}

              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-xl
                    border border-primary/10
                    bg-primary/[0.05]
                    text-primary
                  "
                >
                  <MapPin
                    size={19}
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <p
                    className="
                      text-[10px] font-semibold
                      uppercase tracking-widest
                      text-text-secondary
                    "
                  >
                    Our Location
                  </p>

                  <p
                    className="
                      mt-1 text-sm font-semibold
                      text-foreground
                    "
                  >
                    Kukatpally, Hyderabad
                  </p>
                </div>
              </div>

              {/* Email */}

              <a
                href="mailto:info@daranexus.in"
                className="
                  group flex w-fit
                  items-center gap-3
                "
              >
                <div
                  className="
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-xl
                    border border-primary/10
                    bg-primary/[0.05]
                    text-primary
                    transition-colors duration-300
                    group-hover:bg-primary
                    group-hover:text-white
                  "
                >
                  <Mail
                    size={19}
                    strokeWidth={1.7}
                  />
                </div>

                <div>
                  <p
                    className="
                      text-[10px] font-semibold
                      uppercase tracking-widest
                      text-text-secondary
                    "
                  >
                    Email Us
                  </p>

                  <p
                    className="
                      mt-1 text-sm font-semibold
                      text-foreground
                      transition-colors
                      group-hover:text-primary
                    "
                  >
                    info@daranexus.in
                  </p>
                </div>
              </a>
            </motion.div>

            {/* =================================
                INQUIRY BUTTON
            ================================== */}

            <motion.div
              variants={itemVariants}
              className="mt-9"
            >
              <Link
                href="/contact#inquiry"
                className="
                  group inline-flex
                  items-center gap-8
                  rounded-full bg-primary
                  py-2.5 pl-7 pr-2.5
                  text-sm font-semibold
                  tracking-wide text-white
                  shadow-[0_10px_30px_rgba(0,105,200,0.18)]
                  transition-all duration-300
                  hover:bg-primary-hover
                  hover:shadow-[0_15px_40px_rgba(0,105,200,0.25)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-primary
                "
              >
                INQUIRY

                <span
                  className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full bg-white/15
                    transition-colors
                    group-hover:bg-white/25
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
            </motion.div>
          </motion.div>

          {/* =================================
              RIGHT SIDE — 3D WORKSPACE
          ================================== */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    y: 25,
                    scale: 0.97,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1,
              ease,
            }}
            className="
              relative min-w-0
              self-center
            "
          >
            {/* Visualization label */}

            <div
              className="
                absolute left-4 top-4 z-10
                flex items-center gap-2
                sm:left-6 sm:top-6
              "
            >
              <span
                className="
                  relative flex h-2 w-2
                "
              >
                <span
                  className="
                    absolute inline-flex
                    h-full w-full rounded-full
                    bg-primary opacity-50
                    motion-safe:animate-ping
                  "
                />

                <span
                  className="
                    relative inline-flex
                    h-2 w-2 rounded-full
                    bg-primary
                  "
                />
              </span>

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.2em]
                  text-primary
                "
              >
                Digital Innovation
              </span>
            </div>

            {/* Engineering workspace canvas */}

            <div className="relative w-full">
              <WorkspaceScene />
            </div>

            {/* Innovation Hub identity */}

            <div className="relative text-center">
              <div
                className="
                  mx-auto mb-5 h-px w-16
                  bg-gradient-to-r
                  from-transparent
                  via-primary/50
                  to-transparent
                "
              />

              <h3
                className="
                  font-heading text-xl
                  font-extrabold
                  tracking-[0.12em]
                  text-foreground
                  sm:text-2xl
                "
              >
                DARA NEXUS
              </h3>

              <p
                className="
                  mt-2 text-[10px]
                  font-semibold uppercase
                  tracking-[0.35em]
                  text-primary
                  sm:text-xs
                "
              >
                Innovation Hub
              </p>

              {/* Desktop interaction hint */}

              {!reducedMotion && (
                <div
                  className="
                    mt-6 hidden items-center
                    justify-center gap-2
                    text-text-secondary/70
                    lg:flex
                  "
                >
                  <MousePointer2
                    size={13}
                    strokeWidth={1.5}
                  />

                  <span
                    className="
                      text-[10px]
                      uppercase tracking-[0.15em]
                    "
                  >
                    Move cursor to explore
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
