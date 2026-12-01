import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, ArrowDown, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import cvPdf from '../assets/CV_NIKEN AYU SALSABILA.pdf';

export default function HeroSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Synchronize state with HTML5 video element
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleVolumeChange = () => setIsMuted(video.muted);

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('volumechange', handleVolumeChange);

    // Default autoplay muted
    video.muted = true;
    video.play().catch(() => setIsPlaying(false));

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('volumechange', handleVolumeChange);
    };
  }, []);

  const togglePlay = (e) => {
    e?.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  const toggleMute = (e) => {
    e?.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
  };

  return (
    <section 
      id="home" 
      className="relative w-full h-screen min-h-[680px] max-h-[1080px] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* ================= BACKGROUND FULL-SCREEN VIDEO ================= */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          src="/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center lg:object-[74%_center]"
          aria-label="Video Perkenalan Niken Ayu Salsabila"
        />

        {/* Seamless Cosmic Dark Violet Gradient Blends */}
        {/* Left Side Mask - ensures complete readability of text without obscuring face */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#070210] via-[#070210]/85 via-40% to-transparent lg:w-[58%]" 
        />
        
        {/* Mobile Mask - extra dark overlay on small devices */}
        <div className="lg:hidden absolute inset-0 bg-[#070210]/75" />

        {/* Top Navbar Subtle Blend */}
        <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/25 via-transparent to-transparent pointer-events-none" />

        {/* Ambient Dark Cosmic Violet Tint */}
        <div className="absolute inset-0 bg-[#0f051d]/15 mix-blend-color" />
      </div>

      {/* Invisible Clickable Area to toggle play/pause anywhere */}
      <div 
        onClick={togglePlay}
        className="absolute inset-0 z-10 cursor-pointer"
        aria-hidden="true"
      />

      {/* ================= HERO CONTENT (SISI KIRI) ================= */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center pointer-events-none">
        <motion.div 
          className="max-w-xl lg:max-w-2xl text-left pointer-events-auto"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Headline Utama */}
          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-5 font-display">
            Hi, I'm a <br />
            <span className="inline-block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-violet-300 to-purple-400">
              Full-Stack Developer.
            </span>
          </h1>

          {/* Deskripsi */}
          <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed max-w-lg mb-8 font-normal">
            Developing seamless web experiences with thoughtful design, robust architecture, and reliable functionality.
          </p>

          {/* Action Buttons (Style acuan referensi: solid pill + glass outline pill) */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
            {/* Tombol Utama: Explore Projects */}
            <a
              href="#projects"
              className="px-7 py-3.5 rounded-full bg-white text-slate-950 hover:bg-slate-100 font-semibold text-sm sm:text-base transition-all duration-300 shadow-[0_4px_25px_rgba(255,255,255,0.25)] hover:shadow-[0_4px_35px_rgba(168,85,247,0.45)] hover:scale-105 active:scale-95 text-center"
            >
              Explore Projects
            </a>

            {/* Tombol Sekunder: Contact Me */}
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-full border border-white/30 hover:border-violet-400 bg-black/20 hover:bg-white/10 text-white font-medium text-sm sm:text-base backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 text-center shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
            >
              Contact Me
            </a>

            {/* Tombol Tersier: Download CV */}
            <a
              href={cvPdf}
              download="CV_NIKEN AYU SALSABILA.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-violet-400/35 hover:border-violet-300/75 bg-violet-950/35 hover:bg-violet-900/45 text-violet-100 hover:text-white font-medium text-sm sm:text-base backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 text-center shadow-[0_4px_20px_rgba(0,0,0,0.3)] group"
            >
              <Download className="w-4 h-4 text-violet-300 group-hover:translate-y-0.5 transition-transform" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* ================= FLOATING INTERACTIVE CONTROLS (SISI KANAN) ================= */}
      {/* Mengacu tepat pada referensi: 2 tombol lingkaran floating dengan teks uppercase di bawahnya */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="absolute right-5 sm:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-6"
      >
        {/* Tombol 1: PLAY / PAUSE */}
        <div className="flex flex-col items-center">
          <button
            onClick={togglePlay}
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-black/45 hover:bg-black/70 border border-white/20 hover:border-violet-400/80 backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 shadow-[0_6px_25px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:scale-110 active:scale-95 group focus:outline-none"
            aria-label={isPlaying ? "Pause Video" : "Play Video"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white fill-white group-hover:scale-110 transition-transform" />
            ) : (
              <Play className="w-5 h-5 text-white fill-white ml-0.5 group-hover:scale-110 transition-transform" />
            )}
          </button>
          <span className="text-[10px] tracking-[0.25em] font-bold text-slate-300 uppercase mt-2 select-none">
            {isPlaying ? 'PAUSE' : 'PLAY'}
          </span>
        </div>

        {/* Tombol 2: MUTE / UNMUTE */}
        <div className="flex flex-col items-center">
          <button
            onClick={toggleMute}
            className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-black/45 hover:bg-black/70 border border-white/20 hover:border-violet-400/80 backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 shadow-[0_6px_25px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:scale-110 active:scale-95 group focus:outline-none"
            aria-label={isMuted ? "Unmute Audio" : "Mute Audio"}
          >
            {!isMuted ? (
              <Volume2 className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            ) : (
              <VolumeX className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            )}
          </button>
          <span className="text-[10px] tracking-[0.25em] font-bold text-slate-300 uppercase mt-2 select-none">
            {!isMuted ? 'UNMUTE' : 'MUTE'}
          </span>
        </div>
      </div>

      {/* ================= ELEMEN TAMBAHAN: Panah Scroll Bawah Tengah ================= */}
      {/* Mengacu pada referensi panah putih halus di tengah bawah */}
      <div className="relative z-20 pb-6 w-full flex justify-center pointer-events-none">
        <a
          href="#about"
          className="pointer-events-auto text-white/70 hover:text-white transition-colors p-2 flex flex-col items-center gap-1 group focus:outline-none"
          aria-label="Scroll down to explore"
        >
          <ArrowDown className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-y-1 transition-all animate-bounce" />
        </a>
      </div>
    </section>
  );
}
