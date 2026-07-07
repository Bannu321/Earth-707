import React from 'react';
import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <motion.section 
      className="relative h-screen w-screen bg-[#050505] overflow-hidden flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Interactive 3D web asset loaded via Spline */}
      {/* <div className="absolute top-0 left-0 w-full h-full z-10">
        <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9I/scene.splinecode" />
      </div> */}
      
      {/* Content wrapper */}
      <div className="relative z-20 text-center pointer-events-none px-4">
        <motion.h1 
          className="text-6xl md:text-8xl font-bold text-white leading-none tracking-tighter drop-shadow-[0_4px_30px_rgba(226,54,54,0.6)]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
        >
          HAPPY BIRTHDAY,<br/>CHARAN.
        </motion.h1>
        
        <motion.p 
          className="text-sm md:text-base text-gray-400 mt-6 uppercase tracking-[4px] opacity-80"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Scroll to enter the multiverse
        </motion.p>
      </div>
    </motion.section>
  );
}