
"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ArrowDown,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Clock3,
  Mail,
  Check,
  Search,
  ChevronDown,
  Users,
  Sparkles,
} from "lucide-react";

import {
  CAREER_PATHWAYS,
  CAREERS_EMAIL,
  JOB_OPENINGS,
  type CareerType,
  type JobOpening,
} from "@/constants/careers";

const ease = [0.22, 1, 0.36, 1] as const;

type CareerFilter = "All" | CareerType;

// ==========================================
// JOB OPENING CARD
// ==========================================

function JobCard({
  job,
}: {
  job: JobOpening;
}) {
  const reducedMotion = useReducedMotion();

  const applicationSubject = encodeURIComponent(
    `Application for ${job.title}`
  );

  const applicationBody = encodeURIComponent(
    `Hello Dara Nexus Team,\n\n` +
      `I am interested in applying for the ${job.title} position.\n\n` +
      `Name:\n` +
      `Experience:\n` +
      `Contact Number:\n\n` +
      `Please find my resume attached.\n\n` +
      `Thank you.`
  );

  return (
    <motion.article
      layout={!reducedMotion}
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 12 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reducedMotion ? 0 : 0.3,
        ease,
      }}
      className="
        group rounded-2xl
        border border-border
        bg-white p-6
        transition-shadow duration-300
        hover:shadow-[0_12px_40px_rgba(41,35,108,0.06)]
        md:p-8
      "
    >
      <div
        className="
          flex flex-col justify-between
          gap-6 md:flex-row
          md:items-center
        "
      >
        <div className="min-w-0 flex-1">
          <div
            className="
              flex flex-wrap items-center gap-2
            "
          >
            <span
              className="
                rounded-full
                bg-primary/[0.06]
                px-3 py-1.5
                text-[11px] font-semibold
                text-primary
              "
            >
              {job.department}
            </span>

            <span
              className="
                rounded-full
                border border-border
                px-3 py-1.5
                text-[11px]
                text-text-secondary
              "
            >
              {job.type}
            </span>
          </div>

          <h4
            className="
              mt-4 font-heading
              text-xl font-bold
              text-foreground
              md:text-2xl
            "
          >
            {job.title}
          </h4>

          <p
            className="
              mt-3 text-sm
              leading-[1.8]
              text-text-secondary
            "
          >
            {job.description}
          </p>

          <div
            className="
              mt-5 flex flex-wrap
              gap-x-5 gap-y-3
              text-xs text-text-secondary
            "
          >
            <span className="flex items-center gap-2">
              <MapPin
                size={15}
                className="text-primary"
              />
              {job.location}
            </span>

            <span className="flex items-center gap-2">
              <Clock3
                size={15}
                className="text-primary"
              />
              {job.employmentType}
            </span>

            <span className="flex items-center gap-2">
              <BriefcaseBusiness
                size={15}
                className="text-primary"
              />
              {job.experience}
            </span>
          </div>
        </div>

        <a
          href={`mailto:${CAREERS_EMAIL}?subject=${applicationSubject}&body=${applicationBody}`}
          className="
            group/button inline-flex
            w-fit shrink-0
            items-center gap-4
            rounded-full bg-primary
            py-2 pl-5 pr-2
            text-sm font-semibold
            text-white
            transition-colors
            hover:bg-primary-hover
          "
        >
          Apply Now

          <span
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-full bg-white/15
            "
          >
            <ArrowUpRight
              size={17}
              className="
                transition-transform
                motion-safe:group-hover/button:rotate-12
              "
            />
          </span>
        </a>
      </div>
    </motion.article>
  );
}

// ==========================================
// MAIN CAREERS SECTION
// ==========================================

export default function Careers() {
  const heroRef = useRef<HTMLDivElement>(null);

  const openingsRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  const [careerFilter, setCareerFilter] =
    useState<CareerFilter>("All");

  const [department, setDepartment] =
    useState("All");

  const [search, setSearch] = useState("");

  // ========================================
  // HERO PARALLAX
  // ========================================

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-5%", "5%"]
  );

  // ========================================
  // JOB FILTERING
  // ========================================

  const activeJobs = JOB_OPENINGS.filter(
    (job) => job.isActive
  );

  const departments = [
    "All",
    ...new Set(
      activeJobs.map((job) => job.department)
    ),
  ];

  const filteredJobs = activeJobs.filter(
    (job) => {
      const matchesCareer =
        careerFilter === "All" ||
        job.type === careerFilter;

      const matchesDepartment =
        department === "All" ||
        job.department === department;

      const searchText = search
        .trim()
        .toLowerCase();

      const matchesSearch = [
        job.title,
        job.department,
        job.description,
        job.location,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchText);

      return (
        matchesCareer &&
        matchesDepartment &&
        matchesSearch
      );
    }
  );

  function exploreCareers(type: CareerFilter) {
    setCareerFilter(type);
    setDepartment("All");
    setSearch("");

    openingsRef.current?.scrollIntoView({
      behavior: reducedMotion
        ? "instant"
        : "smooth",
      block: "start",
    });
  }

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 25,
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
      id="careers"
      aria-label="Careers"
      className="
        relative isolate overflow-hidden
        bg-background-secondary
        py-20 md:py-24 xl:py-32
      "
    >
      {/* Background decoration */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-40 top-0
          h-[600px] w-[600px]
          rounded-full
          bg-primary/[0.04]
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
            PART 1 — CINEMATIC WORKPLACE
        ====================================== */}

        <motion.div
          ref={heroRef}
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
              y: reducedMotion ? 0 : imageY,
            }}
            className="
              absolute inset-x-0
              -bottom-[8%] -top-[8%]
            "
          >
            <Image
              src="/images/careers/workplace.jpg"
              alt="Modern collaborative technology workplace"
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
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
              <Users size={15} />

              <span
                className="
                  text-[10px]
                  font-semibold uppercase
                  tracking-[0.18em]
                "
              >
                People Behind Innovation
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
                Your Next Chapter
              </p>

              <h3
                className="
                  mt-4 font-heading
                  text-[clamp(28px,3.5vw,52px)]
                  font-extrabold
                  leading-[1.2]
                  tracking-[-0.04em]
                "
              >
                Great minds.
                <br />
                Greater possibilities.
              </h3>

              <p
                className="
                  mt-5 max-w-md
                  text-sm leading-[1.85]
                  text-white/80
                  md:text-base
                "
              >
                Be part of a journey where
                curiosity meets engineering,
                ideas become solutions, and
                technology creates meaningful
                impact.
              </p>

              <button
                type="button"
                onClick={() =>
                  exploreCareers("All")
                }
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
                Explore Opportunities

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
              </button>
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

        {/* =====================================
            PART 3 — CAREER PATHWAYS
        ====================================== */}

        <div className="mt-24 lg:mt-32">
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
                Find Your Path
              </p>

              <h3
                className="
                  mt-4 font-heading
                  text-[clamp(30px,3.5vw,48px)]
                  font-extrabold
                  leading-[1.2]
                  tracking-[-0.04em]
                  text-foreground
                "
              >
                Every journey.
                <span
                  className="
                    gradient-text block pb-2
                  "
                >
                  A new possibility.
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
              Whether you are an experienced
              professional or beginning your
              career, explore your next step
              with Dara Nexus.
            </p>
          </motion.div>

          {/* Career pathway cards */}

          <div
            className="
              mt-10 grid gap-6
              md:grid-cols-2
            "
          >
            {CAREER_PATHWAYS.map(
              (pathway, index) => {
                const Icon =
                  index === 0
                    ? BriefcaseBusiness
                    : GraduationCap;

                const openingCount =
                  activeJobs.filter(
                    (job) =>
                      job.type === pathway.type
                  ).length;

                return (
                  <motion.article
                    key={pathway.id}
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
                      duration:
                        reducedMotion ? 0 : 0.8,
                      delay:
                        reducedMotion
                          ? 0
                          : index * 0.12,
                      ease,
                    }}
                    className="
                      group flex flex-col
                      overflow-hidden
                      rounded-[28px]
                      border border-border
                      bg-white
                      transition-shadow
                      duration-500
                      hover:shadow-[0_20px_60px_rgba(41,35,108,0.08)]
                    "
                  >
                    {/* Pathway photograph */}

                    <div
                      className="
                        relative
                        aspect-[16/10]
                        overflow-hidden
                        bg-accent
                      "
                    >
                      <Image
                        src={pathway.image}
                        alt={pathway.imageAlt}
                        fill
                        sizes="(max-width: 768px) 90vw, 50vw"
                        className="
                          object-cover
                          transition-transform
                          duration-700
                          motion-safe:group-hover:scale-105
                        "
                      />

                      <div
                        aria-hidden="true"
                        className="
                          absolute inset-0
                          bg-gradient-to-t
                          from-[#29236c]/80
                          via-transparent
                          to-[#29236c]/10
                        "
                      />

                      <div
                        className="
                          absolute left-5 top-5
                          rounded-full
                          border border-white/25
                          bg-white/15
                          px-4 py-2
                          backdrop-blur-xl
                        "
                      >
                        <span
                          className="
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.15em]
                            text-white
                          "
                        >
                          {pathway.label}
                        </span>
                      </div>

                      <div
                        className="
                          absolute bottom-6
                          left-6 right-6
                          flex items-end
                          justify-between
                          text-white
                        "
                      >
                        <span
                          className="
                            font-heading
                            text-4xl
                            font-extrabold
                            tracking-tight
                          "
                        >
                          {pathway.number}
                        </span>

                        <div
                          className="
                            flex h-14 w-14
                            items-center
                            justify-center
                            rounded-2xl
                            border border-white/25
                            bg-white/15
                            backdrop-blur-xl
                          "
                        >
                          <Icon
                            size={28}
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Pathway information */}

                    <div
                      className="
                        flex flex-1 flex-col
                        p-7 lg:p-9
                      "
                    >
                      <div
                        className="
                          flex flex-wrap
                          items-center
                          justify-between
                          gap-3
                        "
                      >
                        <p
                          className="
                            text-[11px]
                            font-semibold
                            uppercase
                            tracking-[0.18em]
                            text-primary
                          "
                        >
                          {pathway.title}
                        </p>

                        <span
                          className="
                            rounded-full
                            bg-background-secondary
                            px-3 py-1.5
                            text-[10px]
                            font-semibold
                            text-text-secondary
                          "
                        >
                          {openingCount}{" "}
                          {openingCount === 1
                            ? "Opening"
                            : "Openings"}
                        </span>
                      </div>

                      <h4
                        className="
                          mt-5 font-heading
                          text-[clamp(25px,2.5vw,36px)]
                          font-extrabold
                          leading-[1.2]
                          tracking-[-0.035em]
                          text-foreground
                        "
                      >
                        {pathway.heading}
                      </h4>

                      <p
                        className="
                          mt-4 text-base
                          font-medium
                          leading-[1.8]
                          text-foreground/85
                        "
                      >
                        {pathway.description}
                      </p>

                      <p
                        className="
                          mt-3 text-sm
                          leading-[1.85]
                          text-text-secondary
                        "
                      >
                        {pathway.details}
                      </p>

                      {/* Pathway highlights */}

                      <div
                        className="
                          mt-6 flex flex-col
                          gap-3
                        "
                      >
                        {pathway.highlights.map(
                          (highlight) => (
                            <div
                              key={highlight}
                              className="
                                flex items-center
                                gap-2.5
                              "
                            >
                              <span
                                className="
                                  flex h-5 w-5
                                  shrink-0
                                  items-center
                                  justify-center
                                  rounded-full
                                  bg-primary/[0.07]
                                  text-primary
                                "
                              >
                                <Check size={12} />
                              </span>

                              <span
                                className="
                                  text-sm
                                  text-text-secondary
                                "
                              >
                                {highlight}
                              </span>
                            </div>
                          )
                        )}
                      </div>

                      {/* Pathway action */}

                      <div className="mt-auto pt-8">
                        <button
                          type="button"
                          onClick={() =>
                            exploreCareers(
                              pathway.type
                            )
                          }
                          className="
                            group/button
                            inline-flex
                            items-center gap-4
                            rounded-full
                            border
                            border-primary/20
                            py-2 pl-5 pr-2
                            text-sm font-semibold
                            text-primary
                            transition-colors
                            hover:bg-primary
                            hover:text-white
                          "
                        >
                          {pathway.type ===
                          "Experienced"
                            ? "Explore Roles"
                            : "Explore Internships"}

                          <span
                            className="
                              flex h-9 w-9
                              items-center
                              justify-center
                              rounded-full
                              bg-primary
                              text-white
                              group-hover/button:bg-white/15
                            "
                          >
                            <ArrowUpRight
                              size={18}
                            />
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              }
            )}
          </div>
        </div>

        {/* =====================================
            PART 4 — CURRENT OPENINGS
        ====================================== */}

        <div
          ref={openingsRef}
          id="career-openings"
          className="mt-24 lg:mt-32"
        >
          <motion.div
            variants={revealVariants}
            initial={
              reducedMotion ? false : "hidden"
            }
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div
              className="
                flex flex-wrap
                items-end justify-between
                gap-5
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
                  Career Opportunities
                </p>

                <h3
                  className="
                    mt-4 font-heading
                    text-[clamp(30px,3.5vw,48px)]
                    font-extrabold
                    leading-[1.2]
                    tracking-[-0.04em]
                    text-foreground
                  "
                >
                  Current Openings
                </h3>
              </div>

              <div
                className="
                  flex items-center gap-2
                  rounded-full
                  border border-border
                  bg-white px-4 py-2.5
                "
              >
                <span
                  className="
                    h-2 w-2 rounded-full
                    bg-primary
                  "
                />

                <span
                  className="
                    text-xs font-semibold
                    text-text-secondary
                  "
                >
                  {activeJobs.length} Active{" "}
                  {activeJobs.length === 1
                    ? "Position"
                    : "Positions"}
                </span>
              </div>
            </div>

            <p
              className="
                mt-4 max-w-xl
                text-sm leading-[1.8]
                text-text-secondary
                md:text-base
              "
            >
              Explore available opportunities
              and find a role that aligns with
              your skills and ambitions.
            </p>
          </motion.div>

          {/* ===================================
              JOB FILTERS
              Visible only when jobs exist
          ==================================== */}

          {activeJobs.length > 0 && (
            <div
              className="
                mt-8 rounded-2xl
                border border-border
                bg-white p-4
                md:p-5
              "
            >
              <div
                className="
                  flex flex-col gap-4
                  lg:flex-row
                  lg:items-center
                "
              >
                {/* Career type filters */}

                <div
                  className="
                    flex flex-wrap gap-2
                  "
                >
                  {(
                    [
                      "All",
                      "Experienced",
                      "Internship",
                    ] as CareerFilter[]
                  ).map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={
                        careerFilter === filter
                      }
                      onClick={() =>
                        setCareerFilter(filter)
                      }
                      className={`
                        rounded-full
                        px-4 py-2.5
                        text-xs font-semibold
                        transition-colors
                        ${
                          careerFilter === filter
                            ? "bg-accent text-white"
                            : "bg-background-secondary text-text-secondary hover:text-primary"
                        }
                      `}
                    >
                      {filter === "All"
                        ? "All Roles"
                        : filter === "Internship"
                          ? "Internships"
                          : filter}
                    </button>
                  ))}
                </div>

                <div
                  className="
                    flex flex-1 flex-col
                    gap-3 sm:flex-row
                  "
                >
                  {/* Search input */}

                  <div className="relative flex-1">
                    <Search
                      size={17}
                      className="
                        pointer-events-none
                        absolute left-4 top-1/2
                        -translate-y-1/2
                        text-text-secondary
                      "
                    />

                    <input
                      type="search"
                      aria-label="Search job openings"
                      value={search}
                      onChange={(event) =>
                        setSearch(event.target.value)
                      }
                      placeholder="Search roles..."
                      className="
                        w-full rounded-xl
                        border border-border
                        bg-background-secondary
                        py-3 pl-11 pr-4
                        text-sm text-foreground
                        outline-none
                        focus:border-primary
                      "
                    />
                  </div>

                  {/* Department filter */}

                  <div className="relative">
                    <select
                      aria-label="Filter by department"
                      value={department}
                      onChange={(event) =>
                        setDepartment(
                          event.target.value
                        )
                      }
                      className="
                        w-full appearance-none
                        rounded-xl
                        border border-border
                        bg-background-secondary
                        py-3 pl-4 pr-10
                        text-sm
                        text-text-secondary
                        outline-none
                        focus:border-primary
                      "
                    >
                      {departments.map((item) => (
                        <option
                          key={item}
                          value={item}
                        >
                          {item === "All"
                            ? "All Departments"
                            : item}
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={16}
                      className="
                        pointer-events-none
                        absolute right-3 top-1/2
                        -translate-y-1/2
                        text-text-secondary
                      "
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================
              JOB LISTINGS / EMPTY STATE
          ==================================== */}

          <div className="mt-8">
            {activeJobs.length === 0 ? (
              <motion.div
                variants={revealVariants}
                initial={
                  reducedMotion
                    ? false
                    : "hidden"
                }
                whileInView="visible"
                viewport={{ once: true }}
                className="
                  relative isolate
                  overflow-hidden
                  rounded-[30px]
                  border border-border
                  bg-white
                  px-6 py-14
                  text-center
                  md:px-12 md:py-20
                "
              >
                {/* Background grid */}

                <div
                  aria-hidden="true"
                  className="
                    engineering-grid
                    pointer-events-none
                    absolute inset-0
                    opacity-40
                    [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]
                  "
                />

                {/* Ambient lighting */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute left-1/2 top-0
                    h-64 w-64
                    -translate-x-1/2
                    rounded-full
                    bg-primary/[0.05]
                    blur-[90px]
                  "
                />

                <div className="relative">
                  {/* Animated icon */}

                  <div
                    className="
                      relative mx-auto
                      flex h-32 w-32
                      items-center
                      justify-center
                    "
                  >
                    <div
                      className="
                        absolute inset-0
                        rounded-full
                        border border-dashed
                        border-primary/20
                      "
                    />

                    <motion.div
                      animate={
                        reducedMotion
                          ? { rotate: 0 }
                          : { rotate: 360 }
                      }
                      transition={{
                        duration: 16,
                        repeat: reducedMotion
                          ? 0
                          : Infinity,
                        ease: "linear",
                      }}
                      className="absolute inset-0"
                    >
                      <span
                        className="
                          absolute left-1/2
                          top-0 h-2 w-2
                          -translate-x-1/2
                          -translate-y-1/2
                          rounded-full
                          bg-primary
                        "
                      />
                    </motion.div>

                    <div
                      className="
                        flex h-[88px] w-[88px]
                        items-center
                        justify-center
                        rounded-[26px]
                        border
                        border-primary/10
                        bg-gradient-to-br
                        from-white to-blue-50
                        text-primary
                        shadow-[0_12px_35px_rgba(0,105,200,0.08)]
                      "
                    >
                      <BriefcaseBusiness
                        size={38}
                        strokeWidth={1.4}
                      />
                    </div>
                  </div>

                  <p
                    className="
                      mt-6 text-[10px]
                      font-semibold
                      uppercase
                      tracking-[0.2em]
                      text-primary
                    "
                  >
                    More Opportunities Ahead
                  </p>

                  <h4
                    className="
                      mt-4 font-heading
                      text-[clamp(25px,3vw,38px)]
                      font-extrabold
                      leading-[1.2]
                      tracking-[-0.035em]
                      text-foreground
                    "
                  >
                    Stay updated for new openings.
                  </h4>

                  <p
                    className="
                      mx-auto mt-5
                      max-w-xl
                      text-sm leading-[1.85]
                      text-text-secondary
                      md:text-base
                    "
                  >
                    We are currently refining our
                    team. Follow us or check back
                    later for exciting opportunities
                    to join the Dara Nexus journey.
                  </p>

                  <a
                    href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(
                      "Career Inquiry - Dara Nexus"
                    )}`}
                    className="
                      group mt-8 inline-flex
                      items-center gap-4
                      rounded-full bg-primary
                      py-2 pl-6 pr-2
                      text-sm font-semibold
                      text-white
                      transition-colors
                      hover:bg-primary-hover
                    "
                  >
                    Get in Touch

                    <span
                      className="
                        flex h-10 w-10
                        items-center
                        justify-center
                        rounded-full
                        bg-white/15
                      "
                    >
                      <ArrowUpRight size={19} />
                    </span>
                  </a>

                  <div
                    className="
                      mt-5 flex
                      items-center
                      justify-center
                      gap-2
                      text-xs
                      text-text-secondary
                    "
                  >
                    <Mail
                      size={14}
                      className="text-primary"
                    />

                    <a
                      href={`mailto:${CAREERS_EMAIL}`}
                      className="hover:text-primary"
                    >
                      {CAREERS_EMAIL}
                    </a>
                  </div>
                </div>
              </motion.div>
            ) : filteredJobs.length === 0 ? (
              <div
                className="
                  rounded-2xl
                  border border-border
                  bg-white p-12
                  text-center
                "
              >
                <Search
                  size={32}
                  className="
                    mx-auto text-primary
                  "
                />

                <h4
                  className="
                    mt-4 font-heading
                    text-xl font-bold
                    text-foreground
                  "
                >
                  No matching positions
                </h4>

                <p
                  className="
                    mt-3 text-sm
                    text-text-secondary
                  "
                >
                  Try changing your search
                  or selected filters.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setCareerFilter("All");
                    setDepartment("All");
                    setSearch("");
                  }}
                  className="
                    mt-5 text-sm
                    font-semibold
                    text-primary
                    hover:underline
                  "
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p
                  aria-live="polite"
                  className="
                    mb-5 text-xs
                    text-text-secondary
                  "
                >
                  Showing {filteredJobs.length}{" "}
                  of {activeJobs.length} positions
                </p>

                <AnimatePresence>
                  {filteredJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* =====================================
            CLOSING CAREER STATEMENT
        ====================================== */}

        <div
          className="
            mt-12 flex flex-wrap
            items-center justify-center
            gap-3 text-center
          "
        >
          <Sparkles
            size={17}
            className="text-primary"
          />

          <p
            className="
              text-sm font-medium
              text-text-secondary
            "
          >
            Your talent. Your ambition.
            Our shared future.
          </p>
        </div>
      </div>
    </section>
  );
}
