
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Bot,
  Building2,
  Smartphone,
  Monitor,
  Code2,
  Network,
  CloudUpload,
  Server,
  ShieldCheck,
  ChartNoAxesCombined,
  Workflow,
  MessageCircle,
  Zap,
  Database,
  Globe,
  Check,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

// ==========================================
// TECHNOLOGY SOLUTIONS
// ==========================================

const services = [
  {
    number: "01",
    title: "AI Automation & Integration",
    description:
      "Intelligent automation, WhatsApp integrations and connected workflows that simplify business operations.",
    icon: Bot,
    type: "ai",
    size: "md:col-span-2",
    featured: true,
  },
  {
    number: "02",
    title: "Building Management Systems",
    description:
      "Connected solutions for intelligent and efficient building operations.",
    icon: Building2,
    type: "building",
    size: "",
  },
  {
    number: "03",
    title: "App Development",
    description:
      "Intuitive, high-performance mobile applications for iOS and Android.",
    icon: Smartphone,
    type: "mobile",
    size: "",
  },
  {
    number: "04",
    title: "Dynamic Web Applications",
    description:
      "Responsive, scalable and engaging web experiences built around your business.",
    icon: Monitor,
    type: "web",
    size: "",
  },
  {
    number: "05",
    title: "Custom Software Development",
    description:
      "Purpose-built software designed for your unique business requirements.",
    icon: Code2,
    type: "code",
    size: "",
  },
  {
    number: "06",
    title: "System Integrations",
    description:
      "Connect applications, platforms and business processes into one seamless ecosystem.",
    icon: Network,
    type: "integration",
    size: "",
  },
  {
    number: "07",
    title: "Cloud Migrations",
    description:
      "Move your applications and infrastructure to modern cloud environments.",
    icon: CloudUpload,
    type: "migration",
    size: "",
  },
  {
    number: "08",
    title: "Cloud Hosting & Management",
    description:
      "Scalable cloud infrastructure, monitoring and ongoing management.",
    icon: Server,
    type: "server",
    size: "",
  },
  {
    number: "09",
    title: "Threat Monitoring & Response",
    description:
      "Strengthen your digital infrastructure through proactive monitoring and response.",
    icon: ShieldCheck,
    type: "security",
    size: "",
  },
  {
    number: "10",
    title: "Data Analysis & BI",
    description:
      "Transform complex business data into meaningful insights and informed decisions.",
    icon: ChartNoAxesCombined,
    type: "analytics",
    size: "md:col-span-2",
    featured: true,
  },
  {
    number: "11",
    title: "Digital Transformation",
    description:
      "Reimagine business processes, modernize technology and build a connected digital future.",
    icon: Workflow,
    type: "transformation",
    size: "md:col-span-3",
    dark: true,
  },
];

// ==========================================
// AI AUTOMATION VISUAL
// ==========================================

function AIVisual() {
  const nodes = [
    {
      Icon: MessageCircle,
      position: "left-[8%] top-[12%]",
    },
    {
      Icon: Database,
      position: "left-[8%] bottom-[12%]",
    },
    {
      Icon: Zap,
      position: "right-[8%] top-[12%]",
    },
    {
      Icon: Globe,
      position: "right-[8%] bottom-[12%]",
    },
  ];

  return (
    <div className="relative mx-auto h-44 w-full max-w-[340px]">
      <svg
        viewBox="0 0 340 176"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {[
          "M45 40 H110 L170 88",
          "M45 136 H110 L170 88",
          "M295 40 H230 L170 88",
          "M295 136 H230 L170 88",
        ].map((path, index) => (
          <g key={index}>
            <path
              d={path}
              fill="none"
              stroke="#0069c8"
              strokeOpacity="0.15"
              strokeWidth="5"
            />

            <path
              d={path}
              fill="none"
              stroke="#0069c8"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              className="motion-safe:group-hover:animate-[dash-flow_1.5s_linear_infinite]"
            />
          </g>
        ))}
      </svg>

      {/* Central AI processor */}
      <div
        className="
          absolute left-1/2 top-1/2
          flex h-24 w-24
          -translate-x-1/2 -translate-y-1/2
          items-center justify-center
          rounded-[26px] border border-white/70
          bg-gradient-to-br from-primary to-accent
          shadow-[0_15px_40px_rgba(0,105,200,0.25)]
        "
      >
        <Bot
          size={42}
          strokeWidth={1.5}
          className="text-white"
        />
      </div>

      {nodes.map(({ Icon, position }, index) => (
        <div
          key={index}
          className={`
            absolute ${position}
            flex h-12 w-12
            items-center justify-center
            rounded-xl border border-primary/10
            bg-white text-primary
            shadow-sm transition-transform
            duration-500
            motion-safe:group-hover:-translate-y-1
          `}
        >
          <Icon size={22} strokeWidth={1.6} />
        </div>
      ))}
    </div>
  );
}

// ==========================================
// MOBILE APPLICATION VISUAL
// ==========================================

function MobileVisual() {
  return (
    <div className="relative flex h-40 items-center justify-center">
      <div
        className="
          absolute h-28 w-20
          -translate-x-9 -rotate-12
          rounded-[18px] border border-primary/15
          bg-primary/10 transition-transform
          duration-500
          motion-safe:group-hover:-translate-x-12
        "
      />

      <div
        className="
          relative z-10 h-36 w-[78px]
          rotate-6 rounded-[19px]
          border-[4px] border-accent
          bg-white p-2
          shadow-xl transition-transform
          duration-500
          motion-safe:group-hover:rotate-0
        "
      >
        <div className="mx-auto h-1 w-6 rounded-full bg-accent" />

        <div className="mt-3 h-10 rounded-lg bg-gradient-to-br from-primary to-accent" />

        <div className="mt-2 grid grid-cols-2 gap-1">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="h-5 rounded bg-primary/10"
            />
          ))}
        </div>

        <div className="mx-auto mt-3 h-1 w-7 rounded-full bg-border" />
      </div>
    </div>
  );
}

// ==========================================
// WEB APPLICATION VISUAL
// ==========================================

function WebVisual() {
  return (
    <div className="flex h-40 items-center justify-center">
      <div
        className="
          w-[85%] max-w-[230px]
          overflow-hidden rounded-xl
          border border-primary/15
          bg-white shadow-lg
          transition-transform duration-500
          motion-safe:group-hover:-translate-y-2
        "
      >
        <div className="flex items-center gap-1 border-b border-border bg-background-secondary px-3 py-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-primary/30"
            />
          ))}

          <div className="ml-3 h-2 flex-1 rounded bg-primary/5" />
        </div>

        <div className="flex gap-2 p-3">
          <div className="w-1/4 space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-2 rounded bg-primary/10"
              />
            ))}
          </div>

          <div className="flex-1">
            <div className="h-12 rounded-lg bg-gradient-to-r from-primary to-accent" />

            <div className="mt-2 grid grid-cols-3 gap-1">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-7 rounded bg-primary/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// BUILDING MANAGEMENT VISUAL
// ==========================================

function BuildingVisual() {
  return (
    <div className="flex h-40 items-end justify-center gap-2 pb-5">
      {[65, 110, 85].map((height, index) => (
        <div
          key={index}
          style={{ height }}
          className="
            relative w-12 rounded-t-lg
            border border-primary/15
            bg-gradient-to-br from-white to-primary/20
            p-2 shadow-md
            transition-transform duration-500
            motion-safe:group-hover:-translate-y-2
          "
        >
          <div className="grid grid-cols-2 gap-1.5">
            {Array.from(
              { length: Math.floor(height / 13) * 2 - 2 },
              (_, i) => (
                <div
                  key={i}
                  className={`
                    h-2 rounded-sm
                    ${i % 3 === 0
                      ? "bg-primary/60"
                      : "bg-primary/15"
                    }
                  `}
                />
              )
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ==========================================
// SOFTWARE DEVELOPMENT VISUAL
// ==========================================

function CodeVisual() {
  return (
    <div className="flex h-40 items-center justify-center">
      <div
        className="
          w-[85%] max-w-[230px]
          -rotate-3 rounded-xl
          bg-accent p-4 shadow-xl
          transition-transform duration-500
          motion-safe:group-hover:rotate-0
        "
      >
        <div className="mb-4 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-white/40"
            />
          ))}
        </div>

        <div className="space-y-2">
          {[65, 85, 45, 75, 55].map((width, i) => (
            <div
              key={i}
              className="flex items-center gap-2"
            >
              <span className="h-1.5 w-4 rounded bg-white/20" />

              <span
                style={{ width: `${width}%` }}
                className={`
                  h-1.5 rounded-full
                  ${i % 2
                    ? "bg-sky-300"
                    : "bg-blue-400"
                  }
                `}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CLOUD SERVER VISUAL
// ==========================================

function ServerVisual() {
  return (
    <div className="flex h-40 items-center justify-center">
      <div className="w-36 space-y-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="
              flex h-9 items-center gap-2
              rounded-lg border border-primary/15
              bg-white px-3 shadow-md
              transition-transform duration-500
              motion-safe:group-hover:translate-x-2
            "
          >
            <span className="h-2 w-2 rounded-full bg-primary" />

            <div className="h-1.5 flex-1 rounded bg-primary/10" />

            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 motion-safe:group-hover:animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// ANALYTICS VISUAL
// ==========================================

function AnalyticsVisual() {
  return (
    <div
      className="
        mx-auto flex h-44 w-full max-w-[340px]
        items-end gap-3 rounded-2xl
        border border-primary/10 bg-white/80
        px-5 pb-5 pt-8 shadow-sm
      "
    >
      {[35, 55, 42, 72, 62, 85, 75, 100].map(
        (height, index) => (
          <div
            key={index}
            className="flex h-full flex-1 items-end"
          >
            <div
              style={{
                height: `${height}%`,
                transitionDelay: `${index * 35}ms`,
              }}
              className={`
                w-full origin-bottom rounded-t-md
                transition-transform duration-500
                motion-safe:group-hover:scale-y-110
                ${index % 2
                  ? "bg-gradient-to-t from-primary to-sky-300"
                  : "bg-primary/20"
                }
              `}
            />
          </div>
        )
      )}
    </div>
  );
}

// ==========================================
// REUSABLE TECHNOLOGY VISUAL
// ==========================================

function TechnologyVisual({
  type,
}: {
  type: string;
}) {
  if (type === "ai") return <AIVisual />;
  if (type === "mobile") return <MobileVisual />;
  if (type === "web") return <WebVisual />;
  if (type === "building") return <BuildingVisual />;
  if (type === "code") return <CodeVisual />;
  if (type === "server") return <ServerVisual />;
  if (type === "analytics") return <AnalyticsVisual />;

  const Icon =
    type === "security"
      ? ShieldCheck
      : type === "migration"
        ? CloudUpload
        : Network;

  return (
    <div className="relative flex h-40 items-center justify-center">
      {/* Decorative technology rings */}
      <div className="absolute h-36 w-36 rounded-full border border-primary/10" />

      <div className="absolute h-28 w-28 rounded-full border border-dashed border-primary/20" />

      <div
        className="
          relative flex h-20 w-20
          items-center justify-center
          rounded-2xl border border-primary/15
          bg-gradient-to-br from-white to-primary/10
          text-primary shadow-lg
          transition-transform duration-500
          motion-safe:group-hover:-translate-y-2
          motion-safe:group-hover:rotate-6
        "
      >
        <Icon size={38} strokeWidth={1.5} />
      </div>

      <div className="absolute bottom-6 right-[22%] flex h-8 w-8 items-center justify-center rounded-full border border-primary/10 bg-white text-primary shadow-sm">
        <Check size={16} />
      </div>
    </div>
  );
}

// ==========================================
// MAIN BENTO GRID SECTION
// ==========================================

export default function WhatWeOffer() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="what-we-offer"
      className="relative overflow-hidden bg-background-secondary py-24 md:py-32"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 top-0 h-[600px] w-[600px]
          rounded-full bg-primary/[0.04]
          blur-[120px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">

        {/* Section heading */}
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
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-primary/40" />

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              What We Offer
            </span>

            <span className="h-px w-8 bg-primary/40" />
          </div>

          <h2
            className="
              mt-6 font-heading
              text-[clamp(36px,4.5vw,64px)]
              font-extrabold leading-[1.2]
              tracking-[-0.045em] text-foreground
            "
          >
            Technology that
            <span className="gradient-text block pb-2">
              moves you forward.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
            From intelligent automation to complete
            digital transformation, we deliver technology
            solutions designed around your business.
          </p>
        </motion.div>

        {/* Responsive bento grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.12,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.65,
                  delay: reducedMotion
                    ? 0
                    : (index % 3) * 0.08,
                  ease,
                }}
                className={`
                  group relative min-w-0
                  overflow-hidden rounded-[26px]
                  border p-6 md:p-7
                  transition-[border-color,box-shadow]
                  duration-500
                  hover:shadow-[0_15px_50px_rgba(0,105,200,0.08)]
                  ${service.size}
                  ${
                    service.dark
                      ? "border-accent bg-accent text-white"
                      : service.featured
                        ? "border-primary/10 bg-gradient-to-br from-white to-[#e8f2ff]"
                        : "border-border bg-white hover:border-primary/30"
                  }
                `}
              >
                {service.dark ? (

                  /* Full-width transformation card */
                  <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center md:p-4">

                    <div className="max-w-2xl">
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                        <Icon size={24} />
                      </div>

                      <h3 className="font-heading text-3xl font-bold leading-tight text-white md:text-4xl">
                        {service.title}
                      </h3>

                      <p className="mt-4 max-w-xl leading-relaxed text-white/70">
                        {service.description}
                      </p>
                    </div>

                    <a
                      href="#contact"
                      className="
                        inline-flex w-fit shrink-0
                        items-center gap-3
                        rounded-full bg-white
                        px-6 py-4 text-sm font-semibold
                        text-accent transition-colors
                        hover:bg-blue-50
                      "
                    >
                      Transform Your Business
                      <ArrowUpRight size={18} />
                    </a>
                  </div>

                ) : (

                  /* Standard and featured cards */
                  <div className="flex h-full flex-col">

                    {/* Card header */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/10 bg-primary/[0.05] text-primary">
                        <Icon
                          size={21}
                          strokeWidth={1.7}
                        />
                      </div>

                      <span className="font-heading text-xs font-semibold tracking-widest text-text-secondary/60">
                        {service.number}
                      </span>
                    </div>

                    {/* Animated technology illustration */}
                    <div
                      aria-hidden="true"
                      className="my-4 flex flex-1 items-center justify-center"
                    >
                      <div className="w-full">
                        <TechnologyVisual
                          type={service.type}
                        />
                      </div>
                    </div>

                    {/* Card information */}
                    <div>
                      <h3
                        className={`
                          font-heading font-bold
                          leading-[1.3] tracking-tight
                          text-foreground
                          ${service.featured
                            ? "text-2xl"
                            : "text-xl"
                          }
                        `}
                      >
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.8] text-text-secondary">
                        {service.description}
                      </p>

                      <a
                        href="#contact"
                        aria-label={`Enquire about ${service.title}`}
                        className="
                          mt-5 inline-flex items-center
                          gap-2 text-sm font-semibold
                          text-primary transition-colors
                          hover:text-primary-hover
                        "
                      >
                        Explore Solution

                        <ArrowUpRight
                          size={16}
                          className="
                            transition-transform duration-300
                            motion-safe:group-hover:-translate-y-1
                            motion-safe:group-hover:translate-x-1
                          "
                        />
                      </a>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Closing section CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-text-secondary md:text-base">
            Looking for a solution tailored to your business?
          </p>

          <a
            href="#contact"
            className="
              mt-4 inline-flex items-center gap-3
              rounded-full bg-primary px-7 py-4
              text-sm font-semibold text-white
              transition-colors hover:bg-primary-hover
            "
          >
            Let&apos;s Discuss Your Project
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
