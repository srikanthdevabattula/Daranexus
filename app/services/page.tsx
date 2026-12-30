import type { Metadata } from "next";

import Services from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Services | Dara Nexus",
  description:
    "Explore Dara Nexus services including Product Engineering, UI/UX Design & Strategy, Web & Mobile App Development, MVP & Startup Solutions and Quality Assurance.",
};

export default function ServicesPage() {
  return (
    <main className="bg-background pt-12 md:pt-10">
      <Services />
    </main>
  );
}
