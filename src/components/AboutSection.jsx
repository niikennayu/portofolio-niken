import React from 'react';
import { User, Award, Code, Compass, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  const highlights = [
    { title: 'Front-End Excellence', desc: 'Crafting responsive, high-performance user interfaces with React, modern CSS, and rich animations.' },
    { title: 'Back-End & APIs', desc: 'Designing secure, scalable RESTful services, database schemas, and seamless third-party integrations.' },
    { title: 'Clean Architecture', desc: 'Prioritizing maintainable code, testability, and developer-friendly conventions.' },
    { title: 'Continuous Growth', desc: 'Constantly exploring cutting-edge web technologies, UI design trends, and developer tooling.' }
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-950/30 text-violet-300 text-xs font-medium mb-4">
          <User className="w-3.5 h-3.5" />
          <span>About Me</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Passionate Developer,{' '}
          <span className="bg-gradient-to-r from-violet-300 to-fuchsia-400 bg-clip-text text-transparent">
            Continuous Learner
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Story Card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="p-8 rounded-3xl bg-[#0b0318]/70 border border-violet-500/20 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a855f7]" />
              Building Meaningful Digital Journeys
            </h3>
            <p className="text-slate-300/90 leading-relaxed mb-4">
              Hello! I'm <strong className="text-white">Niken Ayu Salsabila</strong>, a software developer deeply enthusiastic about creating software that is not only functional and scalable, but also delightful to interact with.
            </p>
            <p className="text-slate-300/90 leading-relaxed mb-4">
              Whether building intricate single-page applications, architecting performant state management, or refining micro-interactions, I focus on clean craftsmanship and empathy for the end user.
            </p>
            <p className="text-slate-300/90 leading-relaxed">
              When I'm not writing code, I enjoy exploring the intersection of modern design aesthetics, cosmic themes, and emerging web innovations.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-violet-950/30 border border-violet-500/20 text-center backdrop-blur-md">
              <span className="text-2xl sm:text-3xl font-extrabold text-violet-300">100%</span>
              <p className="text-xs text-slate-400 mt-1 font-medium">Dedication</p>
            </div>
            <div className="p-4 rounded-2xl bg-violet-950/30 border border-violet-500/20 text-center backdrop-blur-md">
              <span className="text-2xl sm:text-3xl font-extrabold text-violet-300">15+</span>
              <p className="text-xs text-slate-400 mt-1 font-medium">Projects Built</p>
            </div>
            <div className="p-4 rounded-2xl bg-violet-950/30 border border-violet-500/20 text-center backdrop-blur-md">
              <span className="text-2xl sm:text-3xl font-extrabold text-violet-300">24/7</span>
              <p className="text-xs text-slate-400 mt-1 font-medium">Curiosity</p>
            </div>
          </div>
        </div>

        {/* Right Column: Key Principles */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-[#0c0418]/60 border border-violet-500/20 hover:border-violet-400/50 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-900/40 border border-violet-500/30 flex items-center justify-center text-violet-300 mb-4 group-hover:scale-110 group-hover:bg-violet-600/30 transition-all">
                <CheckCircle2 className="w-5 h-5 text-violet-400" />
              </div>
              <h4 className="text-base font-bold text-white mb-2">{item.title}</h4>
              <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
