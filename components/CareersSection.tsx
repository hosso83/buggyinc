"use client";

import { motion } from "framer-motion";
import { Briefcase, Globe, Award, TrendingUp, Users } from "lucide-react";

const benefits = [
  {
    icon: Globe,
    title: "Global Projects",
    description: "Work on impactful projects worldwide",
  },
  {
    icon: Award,
    title: "Professional Growth",
    description: "Continuous learning and development",
  },
  {
    icon: TrendingUp,
    title: "Career Progression",
    description: "Clear pathways for advancement",
  },
  {
    icon: Briefcase,
    title: "Employee-Owned",
    description: "Share in our collective success",
  },
];

export default function CareersSection() {
  return (
    <section
      id="careers"
      className="py-20 bg-secondary text-primary flex justify-center "
    >
      <div className="container">
        <div className="flex">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl small-title " data-animate="fade">
              Rewarding careers of tomorrow
            </div>
            <h2 className="uppercase text-2xl md:text-9xl my-16">
              Build your career
            </h2>
            <p className="text-3xl mb-8">
              We are a unique group of experts who work on high-profile projects
              all around the world that address some of the world’s most
              pressing issues.
            </p>
            <div className="flex gap-6">
              <button className="uppercase mt-8 bg-accent text-white px-8 py-3 rounded-full font-semibold hover:bg-accent2 transition-colors duration-300">
                Search Our Vacancies
              </button>
              <button className="uppercase mt-8 bg-secondary text-white px-8 py-3 rounded-full border-1 border-primary font-semibold hover:bg-primary hover:text-secondary transition-colors duration-300">
                Search Our Vacancies
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
