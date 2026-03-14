"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Intro Text Animations
  const introOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

  // Middle Text Animations
  const midOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.5, 0.6], [0, 1, 1, 0]);
  const midY = useTransform(scrollYProgress, [0.3, 0.4, 0.5, 0.6], [50, 0, 0, -50]);

  // Outro Text Animations
  const outroOpacity = useTransform(scrollYProgress, [0.75, 0.85, 1], [0, 1, 1]);
  const outroY = useTransform(scrollYProgress, [0.75, 0.85], [50, 0]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute left-0 top-0 z-10 w-full h-[500vh]">
      {/* Container for fixed viewport rendering */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center items-center px-4 overflow-hidden">
        
        {/* SECTION 1 - Intro */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute flex flex-col items-center text-center max-w-4xl"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-8 flex flex-col items-center gap-2"
          >
            <span className="text-3xl md:text-5xl lg:text-6xl font-black tracking-widest text-white uppercase bg-white/5 px-10 py-4 rounded-3xl border border-white/20 backdrop-blur-xl shadow-[0_0_50px_rgba(255,255,255,0.1)]">
              JUPUDY NAGENDRA
            </span>
            <span className="text-xl md:text-3xl font-bold tracking-[0.3em] text-blue-400 uppercase mt-4">
              AI ENGINEER
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white"
          >
            Building the
            <br />
            <span className="bg-gradient-to-r from-zinc-200 to-zinc-600 bg-clip-text text-transparent">
              Future of AI
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-8 max-w-xl text-lg md:text-xl text-zinc-400 font-light text-balance"
          >
            I engineer enterprise-grade LLM applications and RAG systems that solve real-world business problems.
          </motion.p>
        </motion.div>

        {/* SECTION 2 - Middle (Skills / Approach) */}
        <motion.div
          style={{ opacity: midOpacity, y: midY }}
          className="absolute flex flex-col items-start w-full max-w-6xl px-8 md:px-16"
        >
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Intelligence in every layer.
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed">
              Specializing in Azure OpenAI, semantic search, and scalable backend APIs to deliver 
              robust Generative AI solutions and conversation memory without limitations.
            </p>
            
            <div className="mt-12 flex flex-col space-y-4">
              {['Large Language Models', 'RAG & Semantic Search', 'Azure AI Services', 'Multi-lingual Chatbots'].map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="h-[1px] w-12 bg-white/30" />
                  <span className="text-sm font-medium tracking-widest text-zinc-300 uppercase">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* SECTION 3 - Outro Transition */}
        <motion.div
          style={{ opacity: outroOpacity, y: outroY }}
          className="absolute flex flex-col items-center justify-end text-center w-full pb-24 h-full"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            Selected Works
          </h2>
          <div className="mt-8 flex flex-col items-center animate-bounce">
            <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}
