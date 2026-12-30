
export const CONTACT_INFO = {
  company: "Dara Nexus",

  email: "info@daranexus.in",

  address: {
    plot: "Plot No: 98, Road No: 13",
    colony: "Vivekananda Nagar Colony",
    area: "Kukatpally",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500072",
    country: "India",
  },

  fullAddress:
    "Plot No: 98, Road No: 13, Vivekananda Nagar Colony, Kukatpally, Hyderabad - 500072, Telangana, India",

  location: "Hyderabad, India",
};

export const CONTACT_SUBJECTS = [
  "Project Inquiry",
  "Product Engineering",
  "UI/UX Design & Strategy",
  "Web & Mobile App Development",
  "MVP & Startup Solutions",
  "Quality Assurance & Testing",
  "AI & Automation",
  "Cloud & Infrastructure",
  "Business Partnership",
  "Other",
];

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
}

export const INITIAL_CONTACT_FORM: ContactFormData = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  subject: "Project Inquiry",
  message: "",
};
