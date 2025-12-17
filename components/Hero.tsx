'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <section 
      ref={containerRef}
      // className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-800 to-gray-900 text-white overflow-hidden"
      className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden"
      style={{
        animation: 'fadeIn 1s ease-out',
        animationTimeline: 'view()',
        animationRange: 'entry 0% cover 40%',
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/50 via-transparent to-transparent" />
      
      <motion.div 
        style={{ opacity, scale, y }}
        className="container px-4 sm:px-6 lg:px-8 relative z-10 text-left"
      >
        <h1 className="flex flex-col font-ProximaNova font-regular uppercase text-xl sm:text-5xl md:text-6xl lg:text-[220px] mb-6 tracking-tight">
          <span>Delivering</span>
          <span className="text-right">Excellence</span>
        </h1>
        
        <p className="text-xl sm:text-2xl md:text-3xl max-w-3xl mx-auto mb-8 font-light text-blue-100">
          We&apos;re a global, employee-owned, engineering, management and development consultancy
        </p>
{/*         
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <button className="bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl">
            Discover Our Work
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95">
            View Careers
          </button>
        </div> */}
        
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute left-1/2 transform -translate-x-1/2"
        >
          <ArrowDown className="w-8 h-8" />
        </motion.div>
      </motion.div>
      
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </section>
  );
}