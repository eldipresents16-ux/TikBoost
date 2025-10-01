import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Zap, Link2, ArrowRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input as InputField } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import LanguageSwitcher from "../components/LanguageSwitcher";

export default function Input() {
  const navigate = useNavigate();
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [language, setLanguage] = useState(
    localStorage.getItem("tikboost_language") || "id"
  );

  useEffect(() => {
    localStorage.setItem("tikboost_language", language);
  }, [language]);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.innerHTML = `
      atOptions = {
        'key' : '208316242',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    `;
    document.body.appendChild(script);

    const invokeScript = document.createElement('script');
    invokeScript.type = 'text/javascript';
    invokeScript.src = '//www.topcreativeformat.com/208316242/invoke.js';
    document.body.appendChild(invokeScript);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      if (invokeScript.parentNode) invokeScript.parentNode.removeChild(invokeScript);
    };
  }, []);

  const text = {
    id: {
      subtitle: "Download video favoritmu tanpa watermark",
      title: "Paste Link TikTok",
      description: "Salin link video TikTok dan paste di bawah ini",
      placeholder: "https://www.tiktok.com/@username/video/...",
      button: "Lanjutkan",
      processing: "Memproses...",
      error1: "Mohon masukkan link TikTok",
      error2: "Link harus dari TikTok",
      tip: "Tips:",
      tipText: "Buka TikTok, klik \"Bagikan\" → \"Salin Link\"",
    },
    en: {
      subtitle: "Download your favorite videos without watermark",
      title: "Paste TikTok Link",
      description: "Copy TikTok video link and paste below",
      placeholder: "https://www.tiktok.com/@username/video/...",
      button: "Continue",
      processing: "Processing...",
      error1: "Please enter TikTok link",
      error2: "Link must be from TikTok",
      tip: "Tip:",
      tipText: "Open TikTok, click \"Share\" → \"Copy Link\"",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!link.trim()) {
      setError(text[language].error1);
      return;
    }

    if (!link.includes("tiktok.com")) {
      setError(text[language].error2);
      return;
    }

    setError("");
    setIsProcessing(true);
    
    setTimeout(() => {
      navigate(createPageUrl("Preview") + "?link=" + encodeURIComponent(link));
    }, 1000);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden flex flex-col">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Compact Header */}
        <motion.div
          className="pt-4 px-4 pb-2"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-cyan-400 to-pink-500 p-2 rounded-xl">
                <Zap className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <h1 className="text-2xl font-black text-white tracking-tight">TikBoost</h1>
            </div>
            <LanguageSwitcher language={language} setLanguage={setLanguage} />
          </div>
          <p className="text-cyan-200/70 text-xs pl-9">{text[language].subtitle}</p>
        </motion.div>

        {/* Main Content - Centered */}
        <div className="flex-1 flex items-center justify-center px-4 py-4">
          <motion.div
            className="w-full max-w-md"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* Compact Icon */}
            <motion.div
              className="relative mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="relative">
                <div className="relative bg-white/5 backdrop-blur-xl w-16 h-16 rounded-2xl flex items-center justify-center mx-auto border border-white/10">
                  <Link2 className="w-8 h-8 text-cyan-400" />
                </div>
              </div>
            </motion.div>

            <h2 className="text-2xl font-bold text-white mb-2 text-center">
              {text[language].title}
            </h2>
            <p className="text-white/50 text-center mb-6 text-sm">
              {text[language].description}
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <InputField
                type="text"
                placeholder={text[language].placeholder}
                value={link}
                onChange={(e) => {
                  setLink(e.target.value);
                  setError("");
                }}
                className="w-full h-12 bg-white/10 backdrop-blur-xl border-white/20 text-white placeholder:text-white/40 rounded-xl px-4 text-sm focus:border-cyan-400 focus:ring-cyan-400/50"
              />

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Alert className="bg-red-500/10 border-red-500/30 backdrop-blur-xl py-2">
                    <AlertCircle className="h-4 w-4 text-red-400" />
                    <AlertDescription className="text-red-200 text-sm">
                      {error}
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}

              <Button
                type="submit"
                disabled={isProcessing}
                className="w-full h-12 bg-gradient-to-r from-cyan-500 to-pink-500 hover:from-cyan-600 hover:to-pink-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-cyan-500/25"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    {text[language].processing}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    {text[language].button}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>

            {/* Compact Tips */}
            <motion.div
              className="mt-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-white/60 text-xs text-center">
                💡 <span className="font-medium text-white/80">{text[language].tip}</span> {text[language].tipText}
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Sticky Bottom Ad - Non-intrusive */}
        <motion.div
          className="px-4 pb-3 pt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-xl border border-yellow-500/20 rounded-xl p-2 text-center">
            <p className="text-yellow-200/60 text-[10px] mb-1">SPONSORED</p>
            <div className="flex justify-center" id="banner-ad-container">
              {/* Start.io Banner Ad */}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}