import React from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function LanguageSwitcher({ language, setLanguage }) {
  return (
    <motion.div
      className="flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full p-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <button
        onClick={() => setLanguage("id")}
        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
          language === "id"
            ? "bg-gradient-to-r from-cyan-500 to-pink-500 text-white"
            : "text-white/60 hover:text-white"
        }`}
      >
        ID
      </button>
      <button
        onClick={() => setLanguage("en")}
        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
          language === "en"
            ? "bg-gradient-to-r from-cyan-500 to-pink-500 text-white"
            : "text-white/60 hover:text-white"
        }`}
      >
        EN
      </button>
    </motion.div>
  );
}