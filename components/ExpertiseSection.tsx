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

export default function ExpertiseSection() {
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
            Markets
          </div>
          <h2 className="uppercase text-3xl md:text-[200px] text-thick mb-4">
            Our Expertise
          </h2>
          <p className="text-lg max-w-3xl mx-auto">
            Whatever your needs, our technical experts are here to help. We
            mobilise our rich heritage in core markets, apply innovation and
            pursue excellence to solve today&apos;s challenges and equip you for
            tomorrow&apos;s.
          </p>
        </motion.div>

        {/* Expertise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <area.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {area.title}
              </h3>
              <p className="text-gray-600 mb-4">{area.description}</p>
              <ul className="space-y-2">
                {area.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-sm text-gray-500"
                  >
                    <Target className="w-4 h-4 mr-2 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Markets Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-accent to-accent2 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <Cog className="w-12 h-12 text-white mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              Leading in Core Markets
            </h3>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Our technical expertise spans across critical infrastructure
              sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {markets.map((market, index) => (
              <motion.div
                key={market}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center hover:bg-white/20 transition-colors duration-300"
              >
                <p className="text-white font-medium text-sm">{market}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
