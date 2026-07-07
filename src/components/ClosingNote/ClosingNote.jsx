import React from 'react';
import { motion } from 'framer-motion';

export default function ClosingNote() {
  return (
    <section className="relative w-full min-h-[80vh] bg-[#050505] flex flex-col items-center justify-center py-32 px-6 overflow-hidden border-t border-[#1a1a1a]">
      
      {/* Subtle Spider-Man red background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#e23636] opacity-5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        className="relative z-10 max-w-4xl text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* The Headline */}
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Across the Multiverse...
        </h2>
        
        {/* The Heartfelt Note */}
        <div className="space-y-6 text-lg md:text-xl text-gray-400 font-light leading-relaxed mx-auto max-w-3xl">
          <p className="text-xl md:text-2xl text-gray-300 italic mb-10">
            ...or any other timeline, I'd still choose this one, because it's the universe where I met you.
          </p>
          
          <p className="text-[#e23636] font-bold text-2xl md:text-3xl tracking-wide uppercase drop-shadow-sm pb-4">
            Happy Birthday, Charan.
          </p>

          <p>
            Thank you for being more than just a friend—you've been a brother. Through every assignment, every late-night coding session, every CTF, every random walk around Vitopia, and every conversation about life, you've always been someone I could count on. You really are the Peter Parker to my Ned.
          </p>

          <p>
            What makes our friendship special isn't just the memories we've made, but knowing that no matter what happens, we'll always have each other's backs. That's something I never take for granted.
          </p>

          <p>
            I genuinely hope that years from now, when life gets busy and takes us in different directions, we'll still look back at these college days and laugh like nothing ever changed.
          </p>

          <p className="text-white font-medium">
            You deserve the happiest birthday, brother. Keep chasing your dreams, keep being the amazing person you are, and never forget that I'll always be cheering for you.
          </p>

          <div className="pt-8 pb-4">
            <p className="text-gray-300 italic">No matter the universe, timeline, or reality...</p>
            <p className="text-white font-bold text-xl mt-2">I'd still choose this friendship.</p>
          </div>
        </div>

        {/* The Sign-off */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-[#e23636] font-mono uppercase tracking-[4px] text-lg font-bold">
            — Jaswanth
          </p>
          <p className="text-gray-600 text-xs font-mono mt-4 uppercase tracking-widest">
            Built overnight. No Stark Tech. Just pure code.
          </p>
        </div>
      </motion.div>
      
    </section>
  );
}