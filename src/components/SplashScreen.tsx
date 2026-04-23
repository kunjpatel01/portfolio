import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400); // Wait a bit after reaching 100%
          return 100;
        }
        return p + Math.floor(Math.random() * 10) + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
    >
      <div className="relative flex flex-col items-center">
        {/* Monogram */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-4xl font-serif italic text-white border border-white/10 w-24 h-24 flex items-center justify-center bg-white/5 backdrop-blur-sm mb-12"
        >
          KP
        </motion.div>

        {/* Minimal Progress Bar */}
        <div className="w-48 h-[1px] bg-white/10 overflow-hidden relative">
          <motion.div
            className="h-full bg-brand absolute left-0 top-0"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <div className="mt-6 text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">
          INITIATING // {progress}%
        </div>
      </div>
    </motion.div>
  );
}
