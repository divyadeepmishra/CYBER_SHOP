"use client";

import { AnimatePresence, motion } from "framer-motion";
import { User } from "lucide-react";
import { useState } from "react";
import AuthOverlay from "../components/AuthOverlay";
import FluidBackground from "../components/FluidBackground";
import SplineBackground from "../components/SplineBackground";
import StoreInterface from "../components/StoreInterface";

export default function Home() {
  const [isStoreOpen, setIsStoreOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleEnter = () => {
    setIsStoreOpen(true);
  };

  return (
    <div className="flex h-screen w-full flex-col relative overflow-hidden bg-[#050505] selection:bg-[#00ff41] selection:text-black">

      {/* Backgrounds with Zoom Effect */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <SplineBackground />
        <FluidBackground />
      </motion.div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00ff41]/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* Top Right Login Button */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => setIsAuthOpen(true)}
          className="flex items-center gap-2 text-[#00ff41] hover:text-white transition-colors font-mono text-sm uppercase tracking-wider"
        >
          <User className="w-5 h-5" />
          <span>{isLoggedIn ? 'OPERATOR_ACTIVE' : 'LOGIN'}</span>
        </button>
      </div>

      <StoreInterface
        isOpen={isStoreOpen}
        onClose={() => setIsStoreOpen(false)}
      />

      <AuthOverlay
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={() => setIsLoggedIn(true)}
      />

      <AnimatePresence>
        {!isStoreOpen && (
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50, transition: { duration: 0.5 } }}
            className="relative z-10 w-full h-full flex flex-col justify-center items-center px-6"
          >
            <div className="text-center mb-16">
              <motion.h1
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="font-bold tracking-tighter text-white font-mono text-5xl md:text-8xl hover:scale-105 transition-transform cursor-default"
              >
                <span className="text-[#00ff41] opacity-50">&lt;</span>
                CYBER_STORE
                <span className="text-[#00ff41] opacity-50">/&gt;</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-[#00ff41] font-mono text-sm md:text-lg tracking-[0.3em] uppercase mt-4 animate-pulse"
              >
                Advanced Security Solutions
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="relative group w-full flex justify-center max-w-3xl"
            >
              {/* Removed the green glow div as requested */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEnter}
                className="relative bg-black border border-[#00ff41] text-[#00ff41] font-bold py-6 px-12 hover:bg-[#00ff41] hover:text-black transition-all duration-300 font-mono uppercase tracking-[0.2em] text-xl shadow-[0_0_30px_rgba(0,255,65,0.1)] hover:shadow-[0_0_50px_rgba(0,255,65,0.4)] rounded-full"
              >
                ENTER_SYSTEM
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="mt-12 text-center"
            >
                 <div className="inline-flex items-center gap-6 text-[#00ff41]/50 text-xs font-mono border border-[#00ff41]/20 px-4 py-2 bg-black/50 hover:bg-[#00ff41]/5 transition-colors cursor-help">
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse"></span>
                        SYSTEM_ONLINE
                    </span>
                    <span className="w-px h-4 bg-[#00ff41]/20"></span>
                    <span>ENCRYPTION_LEVEL: MAX</span>
                 </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
