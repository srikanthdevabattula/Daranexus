import type { Metadata } from "next";

import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact | Dara Nexus",
  description:
    "Get in touch with Dara Nexus in Hyderabad for project inquiries, technology consulting and engineering partnerships.",
};

export default function ContactPage() {
  return (
    <main className="bg-gradient-to-br from-white via-[#f4f7fc] to-[#edf4ff] pt-12 md:pt-10">
      <Contact />
    </main>
  );
}
