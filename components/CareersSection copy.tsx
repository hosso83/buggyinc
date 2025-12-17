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
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl small-title " data-animate="fade">
              Rewarding careers of tomorrow
            </div>
            <h2 className="text-9xl md:text-4xl font-bold my-16">
              Build your career
            </h2>
            <p className="text-lg mb-8">
              We are a unique group of experts who work on high-profile projects
              all around the world that address some of the world’s most
              pressing issues.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-violet-600 rounded-full" />
                </div>
                <p>Work on globally significant projects</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-violet-600 rounded-full" />
                </div>
                <p>Collaborate with industry experts</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-violet-600 rounded-full" />
                </div>
                <p>Continuous professional development</p>
              </div>
            </div>
            <button className="mt-8 bg-violet-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-violet-700 transition-colors duration-300">
              View Open Positions
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-violet-600 rounded-lg flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
