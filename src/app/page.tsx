"use client";

import { useState } from "react";
import OnlySeries from "@/src/app/components/app_OnlySeries";
import "./globals.css";

export default function Home() {
  return (
    <>
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900/10 via-cyan-900 to-emerald-900/40">
        {/* 🌟 Glowing Pulse Layer */}
        <div className="absolute inset-0 overflow-hidden -z-10">
          {/* Central pulsing glow */}
          <div className="absolute top-1/2 left-1/2 w-[1200px] h-[1200px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-cyan-400/30 via-blue-500/20 to-pink-500/20 blur-3xl rounded-full animate-pulse-glow"></div>

          {/* Secondary offset glow for depth */}
          <div className="absolute top-1/3 left-1/4 w-[800px] h-[800px] bg-gradient-to-br from-pink-400/30 via-purple-500/20 to-blue-400/20 blur-[120px] rounded-full opacity-50 animate-pulse-glow-slow"></div>
        </div>

        {/* 📱 Phone Frame / Main App */}
        <OnlySeries />
      </div>

      {/* 🎨 Animation Styles */}
      <style jsx global>{`
        /* Subtle breathing glow animation */
        @keyframes pulseGlow {
          0%,
          100% {
            opacity: 0.1;
            transform: scale(0.5);
          }
          50% {
            opacity: 0.3;
            transform: scale(2);
          }
        }

        .animate-pulse-glow {
          animation: pulseGlow 6s ease-in-out infinite;
        }

        /* Slower secondary glow */
        .animate-pulse-glow-slow {
          animation: pulseGlow 4s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
