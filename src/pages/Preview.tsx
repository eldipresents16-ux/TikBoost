import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Download, Sparkles, Image as ImageIcon, Check, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { Progress } from "@/components/ui/progress";

export default function Preview() {
  const navigate = useNavigate();
  const [showAd, setShowAd] = useState(false);
  const [downloadType, setDownloadType] = useState(null);
  const [adCountdown, setAdCountdown] = useState(5);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [showDownloadNotif, setShowDownloadNotif] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [language, setLanguage] = useState(
    localStorage.getItem("tikboost_language") || "id"
  );
  const videoRef = useRef(null);

  const urlParams = new URLSearchParams(window.location.search);
  const link = urlParams.get("link");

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

  const text = useMemo(() => ({
    id: {
      preview: "Preview Video",
      choose: "Pilih kualitas download",
      options: "Pilih Opsi Download",
      standard: "Download Standard",
      standardDesc: "Kualitas normal, ukuran kecil",
      hd: "Download HD",
      hdDesc: "Kualitas maksimal, jernih",
      meme: "Generate to Meme",
      memeDesc: "Konversi jadi format meme",
      noWatermark: "Tanpa Watermark",
      adText: "Download dimulai dalam",
      seconds: "detik",
      downloading: "Mendownload...",
      done: "Selesai!",
      success: "Video berhasil didownload!",
      downloadingNotif: "Mendownload video...",
      savedNotif: "Video tersimpan di galeri!",
    },
    en: {
      preview: "Video Preview",
      choose: "Choose download quality",
      options: "Choose Download Option",
      standard: "Download Standard",
      standardDesc: "Normal quality, small size",
      hd: "Download HD",
      hdDesc: "Maximum quality, clear",
      meme: "Generate to Meme",
      memeDesc: "Convert to meme format",
      noWatermark: "No Watermark",
      adText: "Download starts in",
      seconds: "seconds",
      downloading: "Downloading...",
      done: "Done!",
      success: "Video downloaded successfully!",
      downloadingNotif: "Downloading video...",
      savedNotif: "Video saved to gallery!",
    },
  }), []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const downloadVideo = async (type) => {
    setIsDownloading(true);
    setShowDownloadNotif(true);
    setDownloadProgress(0);

    // Simulate download progress
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate download delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Download video
    try {
      // Sample video URL - replace with actual TikTok video URL
      const videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
      
      const response = await fetch(videoUrl);
      const blob = await response.blob();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tikboost_video_${type}_${Date.now()}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      // Show success notification and auto hide
      setTimeout(() => {
        setIsDownloading(false);
        setDownloadProgress(100);
        
        // Vibrate if supported (mobile)
        if (navigator.vibrate) {
          navigator.vibrate(200);
        }
        
        // Auto hide after 2 seconds
        setTimeout(() => {
          setShowDownloadNotif(false);
          setDownloadProgress(0);
        }, 2000);
      }, 500);

    } catch (error) {
      console.error("Download error:", error);
      setIsDownloading(false);
      setShowDownloadNotif(false);
      alert("Download gagal. Silakan coba lagi.");
    }
  };

  const handleDownload = useCallback((type) => {
    setDownloadType(type);
    
    if (type === "Standard") {
      downloadVideo(type);
    } else {
      setShowAd(true);
      if (window.startioInterstitial) {
        window.startioInterstitial.show();
      }
    }
  }, []);

  useEffect(() => {
    if (showAd && adCountdown > 0) {
      const timer = setTimeout(() => {
        setAdCountdown(adCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (showAd && adCountdown === 0) {
      setTimeout(() => {
        setShowAd(false);
        setAdCountdown(5);
        downloadVideo(downloadType);
      }, 500);
    }
  }, [showAd, adCountdown, downloadType]);

  return (
    <>
      <div className="h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden flex flex-col">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />

        <div className="relative z-10 h-full flex flex-col">
          {/* Compact Header */}
          <motion.div
            className="pt-2 px-3 pb-1 flex items-center justify-between flex-shrink-0"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(createPageUrl("Input"))}
                className="text-white hover:bg-white/10 rounded-xl h-8 w-8"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-base font-bold text-white">{text[language].preview}</h1>
                <p className="text-white/50 text-[10px]">{text[language].choose}</p>
              </div>
            </div>
            <LanguageSwitcher language={language} setLanguage={setLanguage} />
          </motion.div>

          {/* Main Content - NO SCROLL, FIT SCREEN */}
          <div className="flex-1 flex flex-col px-3 py-1 min-h-0">
            <motion.div
              className="max-w-md mx-auto w-full flex flex-col h-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {/* Video Preview - Compact */}
              <div className="relative mb-1.5 rounded-lg overflow-hidden bg-black/50 backdrop-blur-xl border border-white/10 shadow-xl flex-shrink-0">
                <div className="aspect-video relative">
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                    loop
                    playsInline
                  />
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.button
                      onClick={togglePlay}
                      className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5 text-white" fill="white" />
                      ) : (
                        <Play className="w-3.5 h-3.5 text-white ml-0.5" fill="white" />
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* User Info - Compact */}
              <motion.div
                className="mb-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg p-1.5 flex-shrink-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-[10px]">U</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-xs">@username</p>
                    <p className="text-white/70 text-[9px] leading-tight line-clamp-1">
                      Amazing video! Download without watermark 🎥✨
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Download Buttons - Ultra Compact */}
              <motion.div
                className="space-y-1.5 mb-1.5 flex-shrink-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <motion.button
                  onClick={() => handleDownload("Standard")}
                  className="w-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-xl border border-blue-500/30 rounded-lg p-1.5 text-left hover:from-blue-500/30 hover:to-cyan-500/30 transition-all group"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-1.5 rounded-md group-hover:scale-110 transition-transform flex-shrink-0">
                      <Download className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-xs">{text[language].standard}</p>
                      <p className="text-white/50 text-[9px] leading-tight">{text[language].standardDesc}</p>
                    </div>
                  </div>
                </motion.button>

                <motion.button
                  onClick={() => handleDownload("HD")}
                  className="w-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-purple-500/30 rounded-lg p-1.5 text-left hover:from-purple-500/30 hover:to-pink-500/30 transition-all group"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-1.5 rounded-md group-hover:scale-110 transition-transform flex-shrink-0">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-xs flex items-center gap-1.5">
                        {text[language].hd}
                        <span className="text-[8px] bg-yellow-500 text-black px-1 py-0.5 rounded-full font-bold">PRO</span>
                      </p>
                      <p className="text-white/50 text-[9px] leading-tight">{text[language].hdDesc}</p>
                    </div>
                  </div>
                </motion.button>

                <motion.button
                  onClick={() => handleDownload("Meme")}
                  className="w-full bg-gradient-to-r from-orange-500/20 to-yellow-500/20 backdrop-blur-xl border border-orange-500/30 rounded-lg p-1.5 text-left hover:from-orange-500/30 hover:to-yellow-500/30 transition-all group"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="bg-gradient-to-br from-orange-500 to-yellow-500 p-1.5 rounded-md group-hover:scale-110 transition-transform flex-shrink-0">
                      <ImageIcon className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-xs">{text[language].meme}</p>
                      <p className="text-white/50 text-[9px] leading-tight">{text[language].memeDesc}</p>
                    </div>
                  </div>
                </motion.button>
              </motion.div>

              {/* Info Badge - Minimal */}
              <motion.div
                className="bg-cyan-500/10 backdrop-blur-xl border border-cyan-500/20 rounded-lg p-1.5 mb-1.5 flex-shrink-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-1.5">
                  <Check className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                  <p className="text-white/80 text-[10px]">
                    <span className="font-semibold">{text[language].noWatermark}</span>
                  </p>
                </div>
              </motion.div>

              {/* Banner Ad - Compact but Full Visible */}
              <motion.div
                className="flex-shrink-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-xl border border-yellow-500/20 rounded-lg p-1.5 text-center">
                  <p className="text-yellow-200/60 text-[8px] mb-1 font-semibold">SPONSORED</p>
                  <div className="bg-white/5 rounded-md flex items-center justify-center overflow-hidden" style={{height: '50px', width: '100%', maxWidth: '320px', margin: '0 auto'}} id="preview-ad-container">
                    {/* Start.io Banner Ad akan muncul di sini */}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Download Notification - Auto Hide */}
      <AnimatePresence>
        {showDownloadNotif && (
          <motion.div
            className="fixed top-3 left-3 right-3 z-50 max-w-md mx-auto"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
          >
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-3 shadow-2xl border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <motion.div
                  className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0"
                  animate={isDownloading ? { rotate: 360 } : {}}
                  transition={{ duration: 2, repeat: isDownloading ? Infinity : 0, ease: "linear" }}
                >
                  {isDownloading ? (
                    <Download className="w-4 h-4 text-white" />
                  ) : (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </motion.div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-xs">
                    {isDownloading ? text[language].downloadingNotif : text[language].savedNotif}
                  </p>
                  <p className="text-white/70 text-[10px]">{downloadType} Quality</p>
                </div>
              </div>
              {isDownloading && (
                <div>
                  <Progress value={downloadProgress} className="h-1.5 bg-white/20" />
                  <p className="text-white/70 text-[10px] mt-1 text-center">{downloadProgress}%</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Ad Modal */}
      <AnimatePresence>
        {showAd && (
          <motion.div
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="max-w-md w-full">
              <motion.div
                className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-3xl p-6 text-center mb-6"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-black/60 text-xs font-bold mb-3 tracking-wider">ADVERTISEMENT</p>
                <div className="bg-white/20 backdrop-blur-xl rounded-2xl h-64 flex items-center justify-center mb-3" id="interstitial-ad-container">
                  <div className="text-center">
                    <p className="text-black/40 font-bold">Start.io Full Screen Ad</p>
                    <p className="text-black/30 text-xs mt-2">ID: 208316242</p>
                  </div>
                </div>
                <p className="text-black/60 text-xs">Interstitial Ad</p>
              </motion.div>

              <motion.div
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {adCountdown > 0 ? (
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-6 py-4 inline-block">
                    <p className="text-white/60 text-sm mb-2">{text[language].adText}</p>
                    <div className="flex items-center justify-center gap-2">
                      <motion.div
                        className="text-4xl font-bold text-white"
                        key={adCountdown}
                        initial={{ scale: 1.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        {adCountdown}
                      </motion.div>
                      <span className="text-white/60">{text[language].seconds}</span>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl px-6 py-4 inline-block"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                  >
                    <p className="text-white font-bold">{text[language].done}</p>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}