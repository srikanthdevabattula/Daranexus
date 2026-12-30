import type { Metadata } from "next";

import About from "@/components/sections/About";
import EngineeringExcellence from "@/components/sections/EngineeringExcellence";

export const metadata: Metadata = {
  title: "About Us | Dara Nexus",
  description:
    "Learn about Dara Nexus, our mission, vision, values and engineering excellence in building scalable digital solutions.",
};

export default function AboutPage() {
  return (
    <main className="bg-background-secondary pt-12 md:pt-10">
      <About />
      <EngineeringExcellence />
    </main>
  );
}
