
export interface Service {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  capabilities: string[];
}

export const SERVICES: Service[] = [
  {
    id: "product-engineering",
    number: "01",
    category: "Engineering & Innovation",

    title: "Product Engineering & Innovation",

    description:
      "Building future-ready products with cutting-edge tech stacks and innovative architectures.",

    details:
      "Transform ambitious ideas into scalable digital products through strategic engineering, modern architectures and end-to-end product development.",

    image:
      "/images/services/product-engineering.jpg",

    imageAlt:
      "Modern software product engineering workspace",

    capabilities: [
      "Product Architecture",
      "Full-Stack Engineering",
      "API Development",
      "Scalable Systems",
      "Technology Modernization",
      "Product Maintenance",
    ],
  },

  {
    id: "ui-ux-design",
    number: "02",
    category: "Design & Experience",

    title: "UI/UX Design & Strategy",

    description:
      "Crafting immersive digital experiences that prioritize user engagement and brand identity.",

    details:
      "We combine design thinking, user research and visual innovation to create intuitive digital experiences that connect businesses with their customers.",

    image:
      "/images/services/ui-ux.jpg",

    imageAlt:
      "Digital product interface and user experience design",

    capabilities: [
      "User Research",
      "UI/UX Design",
      "Wireframing",
      "Interactive Prototyping",
      "Design Systems",
      "Usability Testing",
    ],
  },

  {
    id: "web-mobile-development",
    number: "03",
    category: "Digital Development",

    title: "Web & Mobile App Development",

    description:
      "High-performance native and cross-platform applications tailored for your business needs.",

    details:
      "Deliver seamless digital experiences across web and mobile platforms with responsive interfaces, reliable backend systems and scalable application architectures.",

    image:
      "/images/services/web-mobile.jpg",

    imageAlt:
      "Responsive website and mobile application interfaces",

    capabilities: [
      "Web Applications",
      "Android Development",
      "iOS Development",
      "Cross-Platform Apps",
      "Backend Development",
      "Third-Party Integrations",
    ],
  },

  {
    id: "mvp-startup-solutions",
    number: "04",
    category: "Startup Enablement",

    title: "MVP & Startup Solutions",

    description:
      "Accelerating your journey from concept to market with agile MVP development strategies.",

    details:
      "Validate your business ideas, build essential product features and launch with confidence through a focused and iterative development approach.",

    image:
      "/images/services/startup.jpg",

    imageAlt:
      "Startup product planning and collaborative development",

    capabilities: [
      "Product Discovery",
      "Technical Consulting",
      "Rapid Prototyping",
      "MVP Development",
      "Agile Delivery",
      "Product Scaling",
    ],
  },

  {
    id: "quality-assurance",
    number: "05",
    category: "Quality & Reliability",

    title: "Quality Assurance & Testing",

    description:
      "Ensuring flawless performance and security through rigorous automated and manual testing.",

    details:
      "Improve software reliability, identify potential issues and deliver consistent digital experiences through structured testing and continuous quality improvement.",

    image:
      "/images/services/quality-assurance.jpg",

    imageAlt:
      "Software quality assurance and automated testing environment",

    capabilities: [
      "Manual Testing",
      "Automated Testing",
      "API Testing",
      "Performance Testing",
      "Security Testing",
      "Regression Testing",
    ],
  },
];
