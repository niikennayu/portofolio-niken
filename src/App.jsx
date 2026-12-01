import React, { useState, useEffect, useRef, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, useTexture } from '@react-three/drei';
import { Routes, Route, useLocation } from 'react-router-dom';

import CosmicBackground from './components/CosmicBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WaterMeterDetailPage from './pages/WaterMeterDetailPage';
import DrowsinessDetailPage from './pages/DrowsinessDetailPage';
import UmkmDetailPage from './pages/UmkmDetailPage';
import BaimsDetailPage from './pages/BaimsDetailPage';
import WheelzyDetailPage from './pages/WheelzyDetailPage';
import IcoeinsDetailPage from './pages/IcoeinsDetailPage';
import LenDetailPage from './pages/LenDetailPage';
import VmInfraDetailPage from './pages/VmInfraDetailPage';

// --- 3D KOMPONEN: ORBITING PLANETS (EARTH & MOON) ---
const OrbitingPlanets = () => {
  const earthRef = useRef();
  const planetRef = useRef();
  const earthMap = useTexture("/earth.jpg");
  const moonMap = useTexture("/moon.jpg");

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 1.2;
    if (planetRef.current) {
      planetRef.current.position.x = Math.cos(t) * 3.5;
      planetRef.current.position.z = Math.sin(t) * 3.5;
      planetRef.current.rotation.y += 0.02;
    }
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group>
      {/* Central Planet (Earth) */}
      <Sphere ref={earthRef} args={[1.5, 64, 64]}>
        <meshStandardMaterial map={earthMap} roughness={0.6} metalness={0.1} />
      </Sphere>
      {/* Orbiting Moon */}
      <Sphere ref={planetRef} args={[0.4, 32, 32]}>
        <meshStandardMaterial map={moonMap} roughness={0.9} metalness={0.0} />
      </Sphere>
    </group>
  );
};

// --- KOMPONEN BINTANG UNTUK LOADING SCREEN ---
const LoaderStarField = () => {
  const stars = Array.from({ length: 60 });
  return (
    <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
      {stars.map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full"
          style={{ 
            width: (i % 3 === 0) ? 2.5 : 1.5, 
            height: (i % 3 === 0) ? 2.5 : 1.5, 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%` 
          }}
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{ 
            duration: Math.random() * 2.5 + 1.5, 
            repeat: Infinity 
          }}
        />
      ))}
    </div>
  );
};

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Scroll to hash section (e.g. returning via Back to Projects -> /#projects)
  useEffect(() => {
    if (!loading && location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [loading, location.pathname, location.hash]);

  // Logika Loading 0 - 100% NASA Space Sequence
  useEffect(() => {
    if (loading) {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setTimeout(() => setLoading(false), 600);
            return 100;
          }
          return prev + 2;
        });
      }, 40);
      return () => clearInterval(timer);
    }
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-[#05020a] text-slate-100 overflow-x-hidden selection:bg-violet-600/40 selection:text-violet-200 font-sans">
      <Routes>
        {/* ── Project Detail Pages ── */}
        <Route path="/projects/smart-water-meter" element={<WaterMeterDetailPage />} />
        <Route path="/projects/driver-drowsiness-detection" element={<DrowsinessDetailPage />} />
        <Route path="/projects/umkm-service-app" element={<UmkmDetailPage />} />
        <Route path="/projects/baims" element={<BaimsDetailPage />} />
        <Route path="/projects/wheelzy" element={<WheelzyDetailPage />} />
        <Route path="/projects/icoeins" element={<IcoeinsDetailPage />} />
        <Route path="/projects/project-len" element={<LenDetailPage />} />
        <Route path="/projects/vm-infrastructure" element={<VmInfraDetailPage />} />

        {/* ── Main Portfolio (with loading screen) ── */}
        <Route
          path="*"
          element={
            <AnimatePresence mode="wait">
        {/* ================= LAYER 1: ORIGINAL 3D SPACE LOADING SCREEN ================= */}
        {loading ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-[#05020a] flex flex-col items-center justify-center p-6 select-none"
          >
            <LoaderStarField />

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-center z-10 flex flex-col items-center"
            >
              {/* 3D Orbiting Planets Canvas */}
              <div className="w-full h-44 md:h-60 mb-6 flex justify-center items-center">
                <Canvas camera={{ position: [0, 2, 8] }}>
                  <ambientLight intensity={1.5} />
                  <pointLight position={[10, 10, 10]} intensity={2.5} />
                  <directionalLight position={[-5, 5, 5]} intensity={1} />
                  <Suspense fallback={null}>
                    <OrbitingPlanets />
                  </Suspense>
                  <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
                </Canvas>
              </div>

              {/* Orbital Sequence Terminal Text */}
              <div className="text-[10px] md:text-xs text-violet-400 mb-6 tracking-[0.2em] leading-[2.2] uppercase font-semibold">
                &gt; ESTABLISHING CONNECTION...<br />
                &gt; SYNCHRONIZING ORBITAL DATA...<br />
                &gt; PREPARING TO DOCK
              </div>
              
              {/* Counter */}
              <div className="text-4xl md:text-6xl mb-6 text-white font-extrabold tracking-tighter font-display">
                {progress}%
              </div>

              {/* Progress Bar with Cosmic Violet Glow */}
              <div className="w-64 md:w-[420px] h-3 border border-white/20 p-0.5 rounded-full relative overflow-hidden bg-white/5">
                <motion.div 
                  className="h-full bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-500 rounded-full shadow-[0_0_15px_#a855f7]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <motion.div 
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="mt-8 text-[9px] md:text-[10px] text-slate-400 font-semibold tracking-wider uppercase"
              >
                PREPARING ORBITAL INSERTION...
              </motion.div>
            </motion.div>
          </motion.div>
        ) : (
          /* ================= LAYER 2: MAIN BESPOKE LANDING PAGE ================= */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-full"
          >
            {/* Ambient Cosmic Background */}
            <CosmicBackground />

            {/* Sticky Glassmorphism Navbar */}
            <Navbar />

            {/* Main Sections */}
            <main className="relative z-10">
              {/* Full-Screen Desktop Hero Section with Reference Floating Controls */}
              <HeroSection />

              {/* About Section */}
              <AboutSection />

              {/* Skills Section */}
              <SkillsSection />

              {/* Featured Projects Section */}
              <ProjectsSection />

              {/* Contact Section */}
              <ContactSection />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
          }
        />
      </Routes>
    </div>
  );
}