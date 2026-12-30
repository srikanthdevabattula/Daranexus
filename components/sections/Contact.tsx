
"use client";

import { useState, type FormEvent } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  MapPin,
  Mail,
  Navigation,
  ChevronDown,
  Send,
  AlertCircle,
  CheckCircle2,
  Building2,
} from "lucide-react";

import {
  CONTACT_INFO,
  CONTACT_SUBJECTS,
  INITIAL_CONTACT_FORM,
  type ContactFormData,
} from "@/constants/contact";

import { SOCIAL_LINKS } from "@/constants/footer";

const ease = [0.22, 1, 0.36, 1] as const;

type FormErrors = Partial<
  Record<keyof ContactFormData, string>
>;

// ==========================================
// SHARED INPUT STYLES
// ==========================================


const inputStyles = `
  w-full rounded-xl
  border border-border
  bg-[#f8fafd]
  px-4 py-3.5
  text-sm text-foreground
  placeholder:text-[#8792a5]
  outline-none
  transition-all duration-300
  hover:border-primary/30
  focus:border-primary
  focus:bg-white
  focus:ring-2 focus:ring-primary/10
`;

const labelStyles = `
  mb-2 block text-xs
  font-medium text-foreground
`;


// ==========================================
// FORM VALIDATION
// ==========================================

function validateForm(
  data: ContactFormData
): FormErrors {
  const errors: FormErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName =
      "Please enter your full name.";
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      data.email.trim()
    )
  ) {
    errors.email =
      "Please enter a valid email address.";
  }

  if (
    data.phone.trim() &&
    !/^\+?[\d\s()-]{7,20}$/.test(
      data.phone.trim()
    )
  ) {
    errors.phone =
      "Please enter a valid phone number.";
  }

  if (!CONTACT_SUBJECTS.includes(data.subject)) {
    errors.subject =
      "Please select a subject.";
  }

  if (data.message.trim().length < 10) {
    errors.message =
      "Please enter at least 10 characters.";
  }

  return errors;
}

// ==========================================
// VALIDATION ERROR COMPONENT
// ==========================================

function FieldError({
  message,
  id,
}: {
  message?: string;
  id: string;
}) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className="
        mt-2 flex items-center gap-1.5
        text-xs text-red-300
      "
    >
      <AlertCircle
        size={13}
        className="shrink-0"
      />

      {message}
    </p>
  );
}

// ==========================================
// MAIN CONTACT SECTION
// ==========================================

export default function Contact() {
  const reducedMotion = useReducedMotion();

  const [formData, setFormData] =
    useState<ContactFormData>({
      ...INITIAL_CONTACT_FORM,
    });

  const [errors, setErrors] =
    useState<FormErrors>({});

  const [emailPrepared, setEmailPrepared] =
    useState(false);

  const [showMap, setShowMap] =
    useState(false);

  // ========================================
  // GOOGLE MAPS
  // ========================================

  const mapQuery = encodeURIComponent(
    CONTACT_INFO.fullAddress
  );

  const mapEmbedUrl =
    `https://maps.google.com/maps?q=${mapQuery}` +
    `&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1` +
    `&destination=${mapQuery}`;

  // ========================================
  // FORM HANDLING
  // ========================================

  function updateField(
    field: keyof ContactFormData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));

    setEmailPrepared(false);
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const validationErrors =
      validateForm(formData);

    setErrors(validationErrors);

    if (
      Object.keys(validationErrors).length > 0
    ) {
      const firstInvalidField =
        Object.keys(validationErrors)[0];

      document
        .getElementById(
          `contact-${firstInvalidField}`
        )
        ?.focus();

      return;
    }

    // Temporary email-based submission.
    // Replace with backend API integration later.

    const subject = encodeURIComponent(
      `Dara Nexus - ${formData.subject}`
    );

    const body = encodeURIComponent(
      `Hello Dara Nexus Team,\n\n` +
        `I would like to discuss the following inquiry.\n\n` +
        `Full Name: ${formData.fullName.trim()}\n` +
        `Email: ${formData.email.trim()}\n` +
        `Phone: ${formData.phone.trim() || "Not provided"}\n` +
        `Company: ${formData.company.trim() || "Not provided"}\n` +
        `Subject: ${formData.subject}\n\n` +
        `Message:\n${formData.message.trim()}\n\n` +
        `Thank you.`
    );

    window.location.href =
      `mailto:${CONTACT_INFO.email}` +
      `?subject=${subject}&body=${body}`;

    setEmailPrepared(true);
  }

  // ========================================
  // ANIMATION VARIANTS
  // ========================================

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 30,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reducedMotion ? 0 : 0.85,
        ease,
      },
    },
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="
        contact-section
        relative isolate overflow-hidden
        py-20 md:py-24 xl:py-32
        text-white
      "
    >
      {/* =====================================
          BACKGROUND EFFECTS
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          contact-grid
          pointer-events-none
          absolute inset-0
        "
      />

      <div
        aria-hidden="true"
        className="
          contact-ambient
          pointer-events-none
          absolute -left-48 -top-48
          h-[650px] w-[650px]
          rounded-full
          bg-[#0069c8]/30
          blur-[150px]
        "
      />

      <div
        aria-hidden="true"
        className="
          contact-ambient-secondary
          pointer-events-none
          absolute -bottom-48 -right-48
          h-[700px] w-[700px]
          rounded-full
          bg-[#168dff]/15
          blur-[150px]
        "
      />

      {/* Decorative architectural rings */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-48 -top-48
          hidden h-[700px] w-[700px]
          rounded-full
          border border-white/[0.04]
          lg:block
        "
      >
        <div
          className="
            absolute inset-16 rounded-full
            border border-white/[0.04]
          "
        />

        <div
          className="
            absolute inset-32 rounded-full
            border border-white/[0.04]
          "
        />
      </div>

      <div
        className="
          relative mx-auto max-w-7xl
          px-6 lg:px-12
        "
      >
        {/* =====================================
            MAIN CONTACT GRID (Heading + Info | Form)
        ====================================== */}

        <div
          className="
            grid items-start
            gap-y-10
            lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
            lg:grid-rows-[auto_1fr]
            lg:gap-x-14 lg:gap-y-0
          "
        >
          {/* ===================================
              1 — HEADER (Top on mobile & desktop left)
          ==================================== */}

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
            className="order-1 min-w-0 lg:col-start-1 lg:row-start-1"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-sky-300" />

              <span
                className="
                  text-[11px] font-semibold
                  uppercase tracking-[0.25em]
                  text-sky-200
                "
              >
                Let&apos;s Connect
              </span>
            </div>

            <h2
              id="contact-heading"
              className="
                mt-4 font-heading
                text-[clamp(30px,3.2vw,44px)]
                font-extrabold
                leading-[1.16]
                tracking-[-0.035em]
                text-white
              "
            >
              <span className="block">
                Your vision.
              </span>

              <span
                className="
                  contact-gradient-text
                  block overflow-visible
                  pb-1 leading-[1.18]
                "
              >
                Our next innovation.
              </span>
            </h2>

            <p
              className="
                mt-3 max-w-md
                text-sm leading-[1.75]
                text-white/70 md:text-base
              "
            >
              Ready to scale your vision?
              Our team is here to help you
              engineer excellence.
            </p>
          </motion.div>

          {/* ===================================
              3 — COMPANY INFORMATION & MAP
              (Below form on mobile/tablet, below header on desktop)
          ==================================== */}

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
              order-3 min-w-0
              lg:col-start-1 lg:row-start-2 lg:mt-8
            "
          >
            {/* Company information */}

            <div
              className="
                divide-y
                divide-white/10
                border-y border-white/10
              "
            >
              {/* Location */}

              <div className="flex gap-4 py-6">
                <div
                  className="
                    flex h-12 w-12
                    shrink-0 items-center
                    justify-center
                    rounded-2xl
                    border border-white/10
                    bg-white/[0.07]
                    text-sky-200
                  "
                >
                  <MapPin
                    size={23}
                    strokeWidth={1.6}
                  />
                </div>

                <div>
                  <h4
                    className="
                      font-heading
                      text-base font-bold
                    "
                  >
                    Our Location
                  </h4>

                  <address
                    className="
                      mt-2 text-sm
                      not-italic
                      leading-[1.85]
                      text-white/65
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
                      mt-3 inline-flex
                      items-center gap-2
                      text-xs font-semibold
                      text-sky-200
                      hover:text-white
                    "
                  >
                    Get Directions
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              {/* Email */}

              <div className="flex gap-4 py-6">
                <div
                  className="
                    flex h-12 w-12
                    shrink-0 items-center
                    justify-center
                    rounded-2xl
                    border border-white/10
                    bg-white/[0.07]
                    text-sky-200
                  "
                >
                  <Mail
                    size={23}
                    strokeWidth={1.6}
                  />
                </div>

                <div>
                  <h4
                    className="
                      font-heading
                      text-base font-bold
                    "
                  >
                    Email Us
                  </h4>

                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="
                      mt-2 inline-flex
                      items-center gap-2
                      break-all text-sm
                      text-white/70
                      transition-colors
                      hover:text-sky-200
                    "
                  >
                    {CONTACT_INFO.email}

                    <ArrowUpRight
                      size={14}
                      className="shrink-0"
                    />
                  </a>
                </div>
              </div>

              {/* Social media links */}

              <div className="flex items-center justify-between gap-4 py-5">
                <span className="font-heading text-sm font-bold text-foreground">
                  Follow Us
                </span>

                <div className="flex items-center gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Dara Nexus on ${social.label}`}
                      className="
                        flex h-10 w-10 items-center justify-center
                        rounded-xl border border-border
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
            </div>

            {/* =================================
                ARCHITECTURAL LOCATION MAP
            ================================== */}

            <div
              className="
                mt-8 overflow-hidden
                rounded-[24px]
                border border-white/15
                bg-white/[0.05]
              "
            >
              <div
                className="
                  relative h-[260px]
                  overflow-hidden
                  bg-[#1b2753]
                "
              >
                {showMap ? (
                  <iframe
                    title="Dara Nexus office location"
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="
                      absolute inset-0
                      h-full w-full border-0
                    "
                  />
                ) : (
                  <div
                    className="
                      relative flex h-full
                      items-center
                      justify-center
                      overflow-hidden
                    "
                  >
                    {/* Decorative map illustration */}

                    <svg
                      aria-hidden="true"
                      viewBox="0 0 500 280"
                      preserveAspectRatio="xMidYMid slice"
                      className="
                        absolute inset-0
                        h-full w-full
                      "
                    >
                      <defs>
                        <pattern
                          id="contact-map-grid"
                          width="32"
                          height="32"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 32 0 L 0 0 0 32"
                            fill="none"
                            stroke="#ffffff"
                            strokeOpacity="0.05"
                          />
                        </pattern>
                      </defs>

                      <rect
                        width="500"
                        height="280"
                        fill="url(#contact-map-grid)"
                      />

                      {/* Abstract roads */}

                      <g
                        fill="none"
                        stroke="#6e9bc9"
                        strokeOpacity="0.2"
                        strokeWidth="5"
                      >
                        <path d="M-20 70 L150 70 L220 140 L520 140" />

                        <path d="M80 -20 L80 110 L180 210 L180 300" />

                        <path d="M310 -20 L310 80 L420 190 L420 300" />

                        <path d="M-20 230 L120 230 L250 100 L520 100" />

                        <path d="M220 -20 L220 300" />

                        <path d="M-20 180 L520 180" />
                      </g>

                      {/* Architectural blocks */}

                      <g fill="#427ab3" fillOpacity="0.12">
                        <rect x="95" y="15" width="90" height="40" rx="5" />

                        <rect x="235" y="15" width="60" height="55" rx="5" />

                        <rect x="330" y="15" width="130" height="65" rx="5" />

                        <rect x="15" y="85" width="50" height="75" rx="5" />

                        <rect x="235" y="195" width="90" height="65" rx="5" />

                        <rect x="435" y="195" width="50" height="65" rx="5" />

                        <rect x="20" y="245" width="120" height="30" rx="5" />
                      </g>

                      <circle
                        cx="250"
                        cy="140"
                        r="65"
                        fill="#38bdf8"
                        fillOpacity="0.04"
                        stroke="#38bdf8"
                        strokeOpacity="0.2"
                      />

                      <circle
                        cx="250"
                        cy="140"
                        r="95"
                        fill="none"
                        stroke="#38bdf8"
                        strokeOpacity="0.1"
                      />
                    </svg>

                    {/* Animated location marker */}

                    <div
                      className="
                        relative flex flex-col
                        items-center
                      "
                    >
                      <div className="relative">
                        <span
                          className="
                            contact-map-pulse
                            absolute inset-0
                            rounded-full
                            bg-sky-400/20
                          "
                        />

                        <div
                          className="
                            relative flex
                            h-16 w-16
                            items-center
                            justify-center
                            rounded-full
                            border border-sky-300/40
                            bg-[#0069c8]
                            shadow-[0_0_40px_rgba(56,189,248,0.35)]
                          "
                        >
                          <MapPin
                            size={30}
                            strokeWidth={1.7}
                          />
                        </div>
                      </div>

                      <p
                        className="
                          mt-4 font-heading
                          text-sm font-bold
                        "
                      >
                        Hyderabad, India
                      </p>

                      <p
                        className="
                          mt-1 text-[10px]
                          text-white/60
                        "
                      >
                        Illustrative location preview
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setShowMap(true)
                        }
                        className="
                          mt-4 inline-flex
                          items-center gap-2
                          rounded-full
                          border border-white/20
                          bg-white/10
                          px-4 py-2
                          text-xs font-medium
                          backdrop-blur-md
                          transition-colors
                          hover:bg-white/20
                        "
                      >
                        Load Interactive Map

                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Map footer */}

              <div
                className="
                  flex items-center
                  justify-between gap-3
                  p-4
                "
              >
                <div className="flex items-center gap-3">
                  <Building2
                    size={20}
                    className="
                      shrink-0 text-sky-200
                    "
                  />

                  <div>
                    <p className="text-xs font-semibold">
                      Dara Nexus
                    </p>

                    <p
                      className="
                        mt-1 text-[10px]
                        text-white/50
                      "
                    >
                      Kukatpally, Hyderabad
                    </p>
                  </div>
                </div>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get directions to Dara Nexus"
                  className="
                    flex h-10 w-10
                    shrink-0 items-center
                    justify-center
                    rounded-xl
                    border border-white/15
                    bg-white/[0.06]
                    text-sky-200
                    transition-colors
                    hover:bg-white/15
                  "
                >
                  <Navigation size={17} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* ===================================
              2 — INQUIRY FORM
              (Below title on mobile/tablet, right column on desktop)
          ==================================== */}

          <motion.div
            id="inquiry"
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
              contact-glass-panel
              order-2 relative min-w-0
              overflow-hidden
              rounded-[30px]
              p-6 sm:p-8 lg:col-start-2
              lg:row-span-2 lg:row-start-1 lg:p-10
            "
          >
            {/* Form ambient lighting */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute -right-24 -top-24
                h-64 w-64 rounded-full
                bg-sky-400/10
                blur-[80px]
              "
            />

            <div className="relative">
              <div className="flex items-center gap-4">
                <div
                  className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-2xl
                    border border-white/15
                    bg-white/[0.08]
                    text-sky-200
                  "
                >
                  <Send
                    size={22}
                    strokeWidth={1.6}
                  />
                </div>

                <h3
                  className="
                    font-heading
                    text-[clamp(24px,2.6vw,34px)]
                    font-extrabold
                    leading-[1.18]
                    tracking-[-0.03em]
                    text-white
                  "
                >
                  Tell us about
                  <br />
                  your project.
                </h3>
              </div>

              <p
                className="
                  mt-4 text-sm
                  leading-[1.8]
                  text-white/60
                "
              >
                Share your requirements
                and let&apos;s explore what
                we can build together.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-9 space-y-6"
              >
                {/* Name and Email */}

                <div
                  className="
                    grid gap-5
                    sm:grid-cols-2
                  "
                >
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className={labelStyles}
                    >
                      Full Name
                      <span className="ml-1 text-sky-300">
                        *
                      </span>
                    </label>

                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={formData.fullName}
                      onChange={(event) =>
                        updateField(
                          "fullName",
                          event.target.value
                        )
                      }
                      aria-invalid={!!errors.fullName}
                      aria-describedby={
                        errors.fullName
                          ? "contact-name-error"
                          : undefined
                      }
                      placeholder="Your full name"
                      className={inputStyles}
                    />

                    <FieldError
                      id="contact-name-error"
                      message={errors.fullName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className={labelStyles}
                    >
                      Email Address
                      <span className="ml-1 text-sky-300">
                        *
                      </span>
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={formData.email}
                      onChange={(event) =>
                        updateField(
                          "email",
                          event.target.value
                        )
                      }
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email
                          ? "contact-email-error"
                          : undefined
                      }
                      placeholder="you@company.com"
                      className={inputStyles}
                    />

                    <FieldError
                      id="contact-email-error"
                      message={errors.email}
                    />
                  </div>
                </div>

                {/* Phone and Company */}

                <div
                  className="
                    grid gap-5
                    sm:grid-cols-2
                  "
                >
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className={labelStyles}
                    >
                      Phone Number

                      <span
                        className="
                          ml-2 text-[10px]
                          text-white/40
                        "
                      >
                        Optional
                      </span>
                    </label>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={20}
                      value={formData.phone}
                      onChange={(event) =>
                        updateField(
                          "phone",
                          event.target.value
                        )
                      }
                      aria-invalid={!!errors.phone}
                      aria-describedby={
                        errors.phone
                          ? "contact-phone-error"
                          : undefined
                      }
                      placeholder="+91"
                      className={inputStyles}
                    />

                    <FieldError
                      id="contact-phone-error"
                      message={errors.phone}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className={labelStyles}
                    >
                      Company Name

                      <span
                        className="
                          ml-2 text-[10px]
                          text-white/40
                        "
                      >
                        Optional
                      </span>
                    </label>

                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      maxLength={150}
                      value={formData.company}
                      onChange={(event) =>
                        updateField(
                          "company",
                          event.target.value
                        )
                      }
                      placeholder="Your company"
                      className={inputStyles}
                    />
                  </div>
                </div>

                {/* Subject */}

                <div>
                  <label
                    htmlFor="contact-subject"
                    className={labelStyles}
                  >
                    Subject
                    <span className="ml-1 text-sky-300">
                      *
                    </span>
                  </label>

                  <div className="relative">
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={(event) =>
                        updateField(
                          "subject",
                          event.target.value
                        )
                      }
                      aria-invalid={!!errors.subject}
                      aria-describedby={
                        errors.subject
                          ? "contact-subject-error"
                          : undefined
                      }
                      className={`
                        ${inputStyles}
                        appearance-none
                        cursor-pointer pr-10
                      `}
                    >
                      {CONTACT_SUBJECTS.map(
                        (subject) => (
                          <option
                            key={subject}
                            value={subject}
                            className="
                              bg-[#29236c]
                              text-white
                            "
                          >
                            {subject}
                          </option>
                        )
                      )}
                    </select>

                    <ChevronDown
                      size={17}
                      className="
                        pointer-events-none
                        absolute right-4
                        top-1/2
                        -translate-y-1/2
                        text-white/60
                      "
                    />
                  </div>

                  <FieldError
                    id="contact-subject-error"
                    message={errors.subject}
                  />
                </div>

                {/* Message */}

                <div>
                  <label
                    htmlFor="contact-message"
                    className={labelStyles}
                  >
                    Message
                    <span className="ml-1 text-sky-300">
                      *
                    </span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    maxLength={2000}
                    value={formData.message}
                    onChange={(event) =>
                      updateField(
                        "message",
                        event.target.value
                      )
                    }
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message
                        ? "contact-message-error"
                        : undefined
                    }
                    placeholder="Tell us about your vision..."
                    className={`
                      ${inputStyles}
                      min-h-[150px]
                      resize-y
                      leading-[1.8]
                    `}
                  />

                  <div
                    className="
                      mt-1 flex
                      items-start
                      justify-between
                      gap-3
                    "
                  >
                    <FieldError
                      id="contact-message-error"
                      message={errors.message}
                    />

                    <span
                      className="
                        ml-auto shrink-0
                        text-[10px]
                        text-white/40
                      "
                    >
                      {formData.message.length}/2000
                    </span>
                  </div>
                </div>

                {/* Submit button */}

                <button
                  type="submit"
                  className="
                    contact-submit-button
                    group flex w-full
                    items-center
                    justify-between gap-4
                    rounded-xl
                    px-5 py-3
                    text-sm font-bold
                    text-white
                    transition-all
                    duration-300
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-sky-300
                  "
                >
                  <span>Send Message</span>

                  <span
                    className="
                      flex h-10 w-10
                      items-center
                      justify-center
                      rounded-lg
                      bg-white/15
                    "
                  >
                    <ArrowUpRight
                      size={21}
                      className="
                        transition-transform
                        duration-300
                        motion-safe:group-hover:translate-x-0.5
                        motion-safe:group-hover:-translate-y-0.5
                      "
                    />
                  </span>
                </button>

                <p
                  className="
                    text-center
                    text-[11px]
                    leading-[1.7]
                    text-white/50
                  "
                >
                  Your inquiry will open
                  in your email application
                  for you to review and send.
                </p>

                {/* Email draft status */}

                <AnimatePresence>
                  {emailPrepared && (
                    <motion.div
                      role="status"
                      initial={
                        reducedMotion
                          ? false
                          : {
                              opacity: 0,
                              y: 8,
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{ opacity: 0 }}
                      className="
                        flex items-start gap-3
                        rounded-xl
                        border border-sky-300/20
                        bg-sky-300/[0.07]
                        p-4
                      "
                    >
                      <CheckCircle2
                        size={19}
                        className="
                          shrink-0
                          text-sky-200
                        "
                      />

                      <div>
                        <p
                          className="
                            text-sm
                            font-semibold
                            text-sky-100
                          "
                        >
                          Your inquiry is prepared.
                        </p>

                        <p
                          className="
                            mt-1 text-xs
                            leading-[1.8]
                            text-white/65
                          "
                        >
                          If your email application
                          opened, review and send
                          the message there.
                          Otherwise, contact us at{" "}
                          {CONTACT_INFO.email}.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>

        {/* =====================================
            PART 3 — CLOSING BRAND STATEMENT
        ====================================== */}

        <motion.div
          variants={revealVariants}
          initial={
            reducedMotion ? false : "hidden"
          }
          whileInView="visible"
          viewport={{ once: true }}
          className="
            mt-16 flex flex-col
            items-center justify-between
            gap-5 border-t
            border-white/10 pt-8
            text-center md:mt-20
            md:flex-row md:text-left
          "
        >
          <div className="flex items-center gap-3">
            <span
              className="
                h-2 w-2 rounded-full
                bg-sky-300
                shadow-[0_0_12px_#7dd3fc]
              "
            />

            <p
              className="
                text-[10px]
                font-semibold
                uppercase tracking-[0.2em]
                text-white/65
              "
            >
              Open to new possibilities
            </p>
          </div>

          <p
            className="
              font-heading text-sm
              font-semibold
              tracking-wide
              text-white/70
            "
          >
            Engineering the Future. Together.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
