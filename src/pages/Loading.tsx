import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Zap, Download } from "lucide-react";

export default function Loading() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState(
    localStorage.getItem("tikboost_language") || "id"
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(createPageUrl("Input"));
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  const text = {
    id: {
      subtitle: "Download TikTok Tanpa Watermark",
      loading: "Memuat aplikasi...",
    },
    en: {
      subtitle: "Download TikTok Without Watermark",
      loading: "Loading app...",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-cyan-900 flex items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-20"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              y: [null, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800)],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="relative mb-8">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full blur-3xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <div className="relative bg-white/10 backdrop-blur-xl w-32 h-32 rounded-3xl flex items-center justify-center mx-auto border border-white/20 shadow-2xl">
              <Zap className="w-16 h-16 text-cyan-400" fill="currentColor" />
            </div>
          </div>

          <motion.h1
            className="text-6xl font-black text-white mb-3 tracking-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            TikBoost
          </motion.h1>

          <motion.p
            className="text-xl text-cyan-200 font-light mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {text[language].subtitle}
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-2 text-white/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Download className="w-5 h-5 animate-bounce" />
            <span className="text-sm">{text[language].loading}</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex gap-2 justify-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}