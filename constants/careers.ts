
export type CareerType =
  | "Experienced"
  | "Internship";

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  type: CareerType;
  employmentType: string;
  location: string;
  experience: string;
  description: string;
  isActive: boolean;
}

export const CAREERS_EMAIL =
  "info@daranexus.in";

// ==========================================
// CAREER PATHWAYS
// ==========================================

export const CAREER_PATHWAYS = [
  {
    id: "experienced",
    number: "01",
    type: "Experienced" as const,
    label: "For Professionals",
    title: "Experienced Roles",
    heading: "Lead. Innovate. Make an Impact.",
    description:
      "Join as a senior lead or specialist in your field.",
    details:
      "Bring your expertise to meaningful engineering challenges and help shape the next generation of digital solutions.",
    image: "/images/careers/experienced.jpg",
    imageAlt:
      "Experienced technology professionals collaborating",
    highlights: [
      "Technical Leadership",
      "Engineering Challenges",
      "Professional Growth",
    ],
  },
  {
    id: "internship",
    number: "02",
    type: "Internship" as const,
    label: "For Emerging Talent",
    title: "Internships",
    heading: "Learn. Build. Become.",
    description:
      "Start your career with hands-on mentorship.",
    details:
      "Turn your curiosity into practical experience through collaborative learning and real-world technology challenges.",
    image: "/images/careers/internship.jpg",
    imageAlt:
      "Emerging software engineers learning and collaborating",
    highlights: [
      "Hands-on Learning",
      "Professional Mentorship",
      "Practical Experience",
    ],
  },
];

// ==========================================
// CURRENT JOB OPENINGS
// ==========================================

// Keep this array empty when there are
// no active job openings.
//
// Later, replace this data with a backend API.

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "mern-developer-001",
    title: "MERN Stack Developer",
    department: "Engineering",
    type: "Experienced",
    employmentType: "Full-time",
    location: "Hyderabad, India",
    experience: "2–4 Years",
    description:
      "Develop scalable web applications using MongoDB, Express.js, React.js and Node.js.",
    isActive: true,
  },
];
