"use client";

import { motion } from "framer-motion";
import { Globe, Building, Zap, Droplets, Target, Users } from "lucide-react";
import Marquee from "react-fast-marquee";

const services = [
  {
    icon: Globe,
    title: "Transport",
    description: "Global infrastructure solutions for modern mobility",
  },
  {
    icon: Zap,
    title: "Energy",
    description: "Sustainable energy systems for tomorrow",
  },
  {
    icon: Droplets,
    title: "Water",
    description: "Innovative water resource management",
  },
  {
    icon: Building,
    title: "Buildings",
    description: "Smart, sustainable architectural design",
  },
];

const excellenceCards = [
  { text: "Delivering excellence", icon: Target },
  { text: "Delivering excellence", icon: Target },
  { text: "Delivering excellence", icon: Target },
  { text: "Delivering excellence", icon: Target },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary text-primary">
      <div className="flex justify-center">
        <div className="container  ">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-between min-h-[200px]"
          >
            <div className="flex flex-col justify-between flex-nowrap space-between align-start pl-8 lg:-rotate-90">
              <h2>
                <span className="text-2xl lg:text-xl uppercase lg:-rotate-90 lg:text-nowrap pr-4">
                  About Us
                </span>
                <span className="icon__circle" />
              </h2>
            </div>
            <p className="text-lg font-bold lg:text-4xl text-justify max-w-3xl pr-8">
              We plan, design, deliver and maintain the transport, energy,
              water, buildings and wider infrastructure that is integral to
              people&apos;s daily lives.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Excellence Cards */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {excellenceCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-600 to-accent text-white p-6 rounded-xl text-center"
            >
              <card.icon className="w-8 h-8 mx-auto mb-3" />
              <p className="font-medium">{card.text}</p>
            </motion.div>
          ))}
        </div> */}
        </div>
      </div>
      <Marquee
        gradient={true}
        gradientColor="black"
        className="flex align-center text-9xl text-accent overflow-y-hidden min-h-[200px]"
      >
        <span className="py-16">
          / DELIVERING EXCELLENCE // DELIVERING EXCELLENCE // DELIVERING
          EXCELLENCE /
        </span>
      </Marquee>
    </section>
  );
}
