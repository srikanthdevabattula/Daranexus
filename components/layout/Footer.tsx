
"use client";

import Image from "next/image";
import Link from "next/link";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  MapPin,
  Mail,
  Globe2,
} from "lucide-react";

import {
  FOOTER_LINKS,
  FOOTER_SERVICES,
  FOOTER_LEGAL_LINKS,
  SOCIAL_LINKS,
} from "@/constants/footer";

import { CONTACT_INFO } from "@/constants/contact";

const ease = [0.22, 1, 0.36, 1] as const;

// ==========================================
// ENGINEERING BACKGROUND
// ==========================================

function EngineeringBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        overflow-hidden
      "
    >
      <div
        className="
          footer-engineering-grid
          absolute inset-0
        "
      />

      <div
        className="
          footer-ambient
          absolute -right-40 -top-40
          h-[600px] w-[600px]
          rounded-full
          bg-primary/[0.045]
          blur-[120px]
        "
      />

      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        className="
          absolute inset-0
          h-full w-full
          opacity-50
        "
      >
        <defs>
          <linearGradient
            id="footer-line-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#0069c8"
              stopOpacity="0"
            />

            <stop
              offset="50%"
              stopColor="#0069c8"
              stopOpacity="0.3"
            />

            <stop
              offset="100%"
              stopColor="#0069c8"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        <g
          fill="none"
          stroke="url(#footer-line-gradient)"
          strokeWidth="1"
        >
          <path d="M0 480 H280 L420 340 H720 L880 180 H1440" />

          <path d="M0 520 H320 L460 380 H760 L920 220 H1440" />

          <path d="M0 560 H360 L500 420 H800 L960 260 H1440" />

          <path d="M0 440 H240 L380 300 H680 L840 140 H1440" />
        </g>

        <g
          fill="none"
          stroke="#0069c8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="12 1400"
          className="footer-data-flow"
        >
          <path d="M0 480 H280 L420 340 H720 L880 180 H1440" />

          <path d="M0 560 H360 L500 420 H800 L960 260 H1440" />
        </g>

        {[
          [280, 480],
          [420, 340],
          [720, 340],
          [880, 180],
          [500, 420],
          [960, 260],
        ].map(([x, y], index) => (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="#0069c8"
              fillOpacity="0.06"
              stroke="#0069c8"
              strokeOpacity="0.15"
            />

            <circle
              cx={x}
              cy={y}
              r="2.5"
              fill="#0069c8"
              fillOpacity="0.5"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

// ==========================================
// FOOTER NAVIGATION LINK
// ==========================================

function FooterLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="
        group inline-flex
        w-fit items-center gap-2
        text-sm leading-relaxed
        text-text-secondary
        transition-colors duration-300
        hover:text-primary
      "
    >
      <span
        className="
          transition-transform duration-300
          motion-safe:group-hover:translate-x-1
        "
      >
        {label}
      </span>

      <ArrowUpRight
        size={12}
        className="
          shrink-0 opacity-0
          transition-opacity duration-300
          group-hover:opacity-100
          group-focus-visible:opacity-100
        "
      />
    </Link>
  );
}

// ==========================================
// MAIN FOOTER
// ==========================================

export default function Footer({
  currentYear,
}: {
  currentYear: number;
}) {
  const reducedMotion = useReducedMotion();

  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1" +
    `&destination=${encodeURIComponent(
      CONTACT_INFO.fullAddress
    )}`;

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 20,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reducedMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion
        ? "instant"
        : "smooth",
    });
  }

  return (
    <footer
      className="
        footer-section
        relative isolate overflow-hidden
        border-t border-border
        text-foreground
      "
    >
      <EngineeringBackground />

      <div
        className="
          relative mx-auto
          max-w-7xl px-6
          lg:px-12
        "
      >
        {/* =====================================
            PART 1 — COMPACT CLOSING CTA
        ====================================== */}

        <motion.div
          variants={revealVariants}
          initial={
            reducedMotion ? false : "hidden"
          }
          whileInView="visible"
          viewport={{ once: true }}
          className="
            flex flex-col
            justify-between gap-5
            border-b border-border
            py-7 md:py-9
            lg:flex-row lg:items-center
          "
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />

              <span
                className="
                  text-[10px]
                  font-semibold uppercase
                  tracking-[0.22em]
                  text-primary
                "
              >
                Engineering the Future
              </span>
            </div>

            <h2
              className="
                mt-3 font-heading
                text-[clamp(26px,3vw,40px)]
                font-extrabold
                leading-[1.2]
                tracking-[-0.045em]
              "
            >
              Let&apos;s build{" "}

              <span
                className="
                  gradient-text
                  inline-block pb-1
                "
              >
                what&apos;s next.
              </span>
            </h2>

            <p
              className="
                mt-2 max-w-lg
                text-sm leading-relaxed
                text-text-secondary
              "
            >
              Your next big idea deserves
              the right engineering partner.
            </p>
          </div>

          <Link
            href="/contact"
            className="
              group inline-flex
              w-fit shrink-0
              items-center gap-4
              rounded-full
              bg-primary
              py-1.5 pl-5 pr-1.5
              text-xs font-semibold
              text-white
              shadow-[0_8px_25px_rgba(0,105,200,0.15)]
              transition-colors
              hover:bg-primary-hover
            "
          >
            Start a Conversation

            <span
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full bg-white/15
              "
            >
              <ArrowUpRight
                size={19}
                className="
                  transition-transform
                  duration-300
                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5
                "
              />
            </span>
          </Link>
        </motion.div>

        {/* =====================================
            PART 2 — FOOTER NAVIGATION
        ====================================== */}

        <motion.div
          variants={revealVariants}
          initial={
            reducedMotion ? false : "hidden"
          }
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="
            grid gap-x-8 gap-y-8
            py-8
            sm:grid-cols-2
            lg:grid-cols-[1.3fr_0.75fr_1fr_1.1fr]
            lg:py-10
          "
        >
          {/* =================================
              COMPANY LOGO AND NAME
          ================================== */}

          <div className="min-w-0">
            <Link
              href="/"
              aria-label="Dara Nexus home"
              className="
                inline-flex
                items-center gap-2.5
              "
            >
              <Image
                src="/logo.png"
                alt=""
                width={65}
                height={65}
                className="
                  h-[52px] w-[52px]
                  shrink-0 object-contain
                  xl:h-[60px] xl:w-[60px]
                "
              />

              <div className="flex flex-col">
                <span
                  className="
                    whitespace-nowrap
                    font-heading
                    text-[19px]
                    font-extrabold
                    leading-tight
                    tracking-[-0.04em]
                    text-foreground
                    xl:text-[23px]
                  "
                >
                  DARA{" "}

                  <span className="text-primary">
                    NEXUS
                  </span>
                </span>

                <span
                  className="
                    mt-1
                    text-[7px]
                    font-semibold uppercase
                    tracking-[0.14em]
                    text-text-secondary
                    xl:text-[8px]
                  "
                >
                  Engineering the Future
                </span>
              </div>
            </Link>

            <p
              className="
                mt-4 max-w-[280px]
                font-heading
                text-sm font-bold
                leading-[1.65]
                text-foreground
              "
            >
              Engineering Excellence
              that Feels Local,
              Scales Global.
            </p>

            <p
              className="
                mt-2 max-w-[280px]
                text-[13px]
                leading-[1.75]
                text-text-secondary
              "
            >
              We transform visionary ideas
              into high-performance
              digital realities.
            </p>

            <div
              className="
                mt-3 inline-flex
                items-center gap-2
                rounded-full
                border border-primary/10
                bg-primary/[0.04]
                px-3 py-1.5
              "
            >
              <Globe2
                size={13}
                className="text-primary"
              />

              <span
                className="
                  text-[10px]
                  font-semibold
                  tracking-wide
                  text-primary
                "
              >
                Hyderabad, India
              </span>
            </div>

            {/* Social media links */}

            <div className="mt-4 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Dara Nexus on ${social.label}`}
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-full border border-border
                    bg-white text-foreground/80
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:border-primary/40
                    hover:bg-primary
                    hover:text-white
                    hover:shadow-[0_6px_16px_rgba(0,105,200,0.2)]
                  "
                >
                  {social.label === "LinkedIn" && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                  )}

                  {social.label === "X" && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  )}

                  {social.label === "Instagram" && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* =================================
              QUICK LINKS
          ================================== */}

          <nav aria-label="Footer navigation">
            <h3
              className="
                font-heading
                text-sm font-extrabold
                text-foreground
              "
            >
              Quick Links
            </h3>

            <span
              className="
                mt-2 block
                h-0.5 w-6
                rounded-full bg-primary
              "
            />

            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          {/* =================================
              OUR SERVICES
          ================================== */}

          <nav aria-label="Footer services">
            <h3
              className="
                font-heading
                text-sm font-extrabold
                text-foreground
              "
            >
              Our Services
            </h3>

            <span
              className="
                mt-2 block
                h-0.5 w-6
                rounded-full bg-primary
              "
            />

            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((link) => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          {/* =================================
              CONTACT INFORMATION
          ================================== */}

          <div className="min-w-0">
            <h3
              className="
                font-heading
                text-sm font-extrabold
                text-foreground
              "
            >
              Get in Touch
            </h3>

            <span
              className="
                mt-2 block
                h-0.5 w-6
                rounded-full bg-primary
              "
            />

            <div className="mt-4 space-y-3">
              {/* Office address */}

              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  strokeWidth={1.7}
                  className="
                    mt-0.5 shrink-0
                    text-primary
                  "
                />

                <div>
                  <address
                    className="
                      text-[13px]
                      not-italic
                      leading-[1.75]
                      text-text-secondary
                    "
                  >
                    {CONTACT_INFO.address.plot}
                    <br />

                    {CONTACT_INFO.address.colony}
                    <br />

                    {CONTACT_INFO.address.area},{" "}
                    {CONTACT_INFO.address.city}
                    {" – "}
                    {CONTACT_INFO.address.postalCode}
                  </address>

                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-2 inline-flex
                      items-center gap-2
                      text-[11px] font-semibold
                      text-primary
                      hover:text-primary-hover
                    "
                  >
                    Get Directions

                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>

              {/* Email */}

              <div className="flex items-center gap-3">
                <Mail
                  size={17}
                  strokeWidth={1.7}
                  className="
                    shrink-0 text-primary
                  "
                />

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="
                    break-all text-[13px]
                    text-text-secondary
                    transition-colors
                    hover:text-primary
                  "
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              {/* Contact CTA */}

              <Link
                href="/contact"
                className="
                  group inline-flex
                  items-center gap-2
                  text-xs font-semibold
                  text-primary
                "
              >
                Contact Our Team

                <ArrowRight
                  size={14}
                  className="
                    transition-transform
                    motion-safe:group-hover:translate-x-1
                  "
                />
              </Link>
            </div>
          </div>
        </motion.div>

       
       

        {/* =====================================
            PART 4 — COPYRIGHT AND LEGAL
        ====================================== */}

        <div
          className="
            flex flex-col
            items-center justify-between
            gap-3 border-t border-border
            py-3 text-center
            lg:flex-row lg:text-left
          "
        >
          <p
            className="
              text-[11px] leading-relaxed
              text-text-secondary
            "
          >
            © {currentYear} DARA NEXUS.
            All rights reserved.
          </p>

          {/* Legal links */}

          <div
            className="
              flex flex-wrap
              items-center justify-center
              gap-x-5 gap-y-2
            "
          >
            {FOOTER_LEGAL_LINKS.map((link) =>
              link.isAvailable ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="
                    text-[11px]
                    text-text-secondary
                    hover:text-primary
                  "
                >
                  {link.label}
                </Link>
              ) : (
                <span
                  key={link.label}
                  title="Page not yet available"
                  className="
                    cursor-default
                    text-[11px]
                    text-text-secondary
                  "
                >
                  {link.label}
                </span>
              )
            )}
          </div>

          {/* Back to top */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
              group inline-flex
              items-center gap-2.5
              text-[11px] font-semibold
              text-foreground
              transition-colors
              hover:text-primary
            "
          >
            Back to Top

            <span
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-full
                border border-border
                bg-white text-primary
                transition-colors duration-300
                group-hover:border-primary
                group-hover:bg-primary
                group-hover:text-white
              "
            >
              <ArrowUp
                size={15}
                className="
                  transition-transform
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
