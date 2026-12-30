import type { Metadata } from "next";

import Careers from "@/components/sections/Careers";

export const metadata: Metadata = {
  title: "Careers | Dara Nexus",
  description:
    "Explore experienced roles, internships and current openings at Dara Nexus and build impactful digital solutions with our engineering team.",
};

export default function CareersPage() {
  return (
    <main className="bg-background-secondary pt-12 md:pt-10">
      <Careers />
    </main>
  );
}
