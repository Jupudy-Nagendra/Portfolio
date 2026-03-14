"use client";

import { useState } from "react";
import { ArrowUpRight, Linkedin, Mail, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
  const [showEmail, setShowEmail] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText("jupudynagendra@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const projects = [
    {
      title: "Operational Maintenance Bot",
      category: "Enterprise RAG Chatbot",
      description: "A multilingual AI chatbot leveraging OpenAI LLMs with semantic search to support 13 Indian languages and 100+ global languages. Adopted by 300+ employees, reducing document retrieval time from ~2 hours to 15–20 minutes.",
      tech: ["Azure OpenAI", "FastAPI", "Semantic Search", "RAG", "Multilingual"],
      link: "#"
    },
    {
      title: "FixGenie & DefectQnA",
      category: "Manufacturing AI Assistant",
      description: "An AI assistant supporting plant teams during defect analysis by retrieving repair guides and defect standards, providing step-by-step resolution guidance.",
      tech: ["Cosmos DB", "Azure AI Search", "Quart", "LLMs"],
      link: "#"
    },
    {
      title: "QHSE Security Bot",
      category: "Role-based AI Chatbot",
      description: "A safety-focused chatbot with Role-Based Access Control (RBAC) to provide secure and compliant site-specific document retrieval.",
      tech: ["Azure OpenAI", "RBAC", "Document Intelligence", "Compliance"],
      link: "#"
    },
    {
      title: "Customer Purchase Prediction",
      category: "Predictive Modeling",
      description: "A binary classification model to predict customer purchases within 45 days, achieving 76.3% accuracy using Decision Trees for inventory optimization.",
      tech: ["Python", "Machine Learning", "Scikit-Learn", "Data Science"],
      link: "#"
    }
  ];

  return (
    <section className="relative z-20 w-full bg-[#0a0a0a] px-6 py-32 md:px-16" id="projects">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 md:mb-24 flex flex-col items-start space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Featured Projects
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl font-light">
            A curated selection of my latest work spanning high-performance engines to Awwwards-winning interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition-all hover:bg-white/[0.04] hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]"
            >
              {/* Subtle hover gradient */}
              <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 bg-gradient-to-br from-white/10 to-transparent" />
              
              <div className="relative z-10 flex flex-col space-y-4 h-full">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">
                    {project.category}
                  </span>
                  <a href={project.link} className="text-zinc-600 transition-colors hover:text-white">
                    <ArrowUpRight strokeWidth={1.5} size={24} />
                  </a>
                </div>
                
                <h3 className="text-2xl font-semibold text-white mt-4">{project.title}</h3>
                
                <p className="text-zinc-400 text-sm font-light flex-grow mt-2 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-8">
                  {project.tech.map((t, i) => (
                    <span 
                      key={i} 
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 flex flex-col items-center justify-center space-y-8 border-t border-white/10 pt-16">
          <h3 className="text-2xl md:text-4xl font-bold text-white text-center">Ready to build the future?</h3>
          <div className="flex space-x-4 items-center h-[50px]">
            {/* Flipping Email Card */}
            <motion.div 
              className="relative h-full"
              style={{ perspective: "1000px" }}
              animate={{ width: showEmail ? 300 : 160 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
            >
              <motion.div
                className="w-full h-full relative cursor-pointer"
                animate={{ rotateX: showEmail ? -180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
                onClick={() => setShowEmail(!showEmail)}
              >
                {/* Front Side: Email Me Button */}
                <div 
                  className="absolute inset-0 flex items-center justify-center space-x-2 rounded-full bg-white text-sm font-semibold text-black transition-transform hover:scale-105"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <Mail size={18} />
                  <span>Email Me</span>
                </div>
                
                {/* Back Side: Email Address + Copy */}
                <div 
                  className="absolute inset-0 flex items-center justify-between px-5 rounded-full border border-white/20 bg-zinc-900/90 backdrop-blur-md shadow-xl"
                  style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}
                >
                  <span className="text-sm font-mono text-zinc-300 select-all">
                    jupudynagendra@gmail.com
                  </span>
                  <button 
                    onClick={handleCopy}
                    className="p-1.5 rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                    title="Copy to clipboard"
                  >
                    {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                  </button>
                </div>
              </motion.div>
            </motion.div>

            <a href="https://www.linkedin.com/in/jupudynagendra/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 h-full rounded-full border border-white/20 bg-transparent px-8 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
