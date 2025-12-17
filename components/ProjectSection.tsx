"use client";

import { motion } from "framer-motion";
import { Target, Users, BarChart, Shield, Lightbulb, Cog } from "lucide-react";

const expertiseAreas = [
  {
    title: "Markets",
    description: "Deep expertise across core infrastructure markets",
    icon: BarChart,
    features: ["Transport", "Energy", "Water", "Buildings"],
  },
  {
    title: "Innovation",
    description: "Applying cutting-edge technology and methods",
    icon: Lightbulb,
    features: ["Digital Solutions", "AI & Data", "Sustainable Tech"],
  },
  {
    title: "Excellence",
    description: "Pursuing the highest standards in delivery",
    icon: Shield,
    features: ["Quality Assurance", "Best Practices", "Continuous Improvement"],
  },
  {
    title: "Collaboration",
    description: "Working together with clients and partners",
    icon: Users,
    features: [
      "Client Partnership",
      "Stakeholder Engagement",
      "Team Integration",
    ],
  },
];

const markets = [
  "Transport Infrastructure",
  "Energy Transition",
  "Water Management",
  "Building Design",
  "Digital Engineering",
  "Environmental Consulting",
];

export default function ProjectSection() {
  return (
    <section
      id="expertise"
      className="py-20 bg-primary text-secondary flex justify-center "
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-4xl small-title " data-animate="fade">
            Delivering great projects
          </div>
          <h2 className="uppercase text-3xl text-left md:text-[200px] text-thick mb-4">
            Projects
          </h2>
          <p className="text-2xl leading-10 text-left max-w-5xl">
            Applying technical excellence and innovation to deliver projects
            that transform our clients’ businesses, our communities and employee
            opportunities.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
