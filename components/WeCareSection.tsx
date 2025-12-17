"use client";

import { motion } from "framer-motion";
import { Heart, Cpu, Cloud, Award, Target, Users } from "lucide-react";

const pillars = [
  {
    icon: Heart,
    title: "A focus on social outcomes",
    description: "Creating positive social impact through our projects",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Cpu,
    title: "Digital innovation",
    description: "Leveraging technology for better solutions",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Cloud,
    title: "Climate change",
    description: "Addressing environmental challenges",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Award,
    title: "Engineering excellence",
    description: "Maintaining highest technical standards",
    color: "from-purple-500 to-indigo-500",
  },
];

export default function WeCareSection() {
  return (
    <section
      id="we-care"
      className="py-20 bg-secondary text-primary flex justify-center "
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
            Leading by examples
          </div>
          <h2 className="uppercase text-3xl text-left md:text-[200px] text-thick mb-4">
            We care
          </h2>
          <p className="text-2xl leading-10 text-left max-w-5xl">
            We plan, design, deliver and maintain the transport, energy, water,
            buildings and wider infrastructure that is integral to people’s
            daily lives.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div
                className={`bg-gradient-to-br ${pillar.color} rounded-2xl p-8 text-white h-full transform group-hover:-translate-y-2 transition-transform duration-300`}
              >
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <pillar.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-white/90">{pillar.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-violet-50 to-gray-50 rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900 mb-2">16k+</div>
              <p className="text-gray-600">Employees Worldwide</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900 mb-2">150+</div>
              <p className="text-gray-600">Countries Active</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900 mb-2">120+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-900 mb-2">1000+</div>
              <p className="text-gray-600">Projects Annually</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
