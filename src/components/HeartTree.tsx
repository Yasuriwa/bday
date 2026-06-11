import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RefreshCw } from 'lucide-react';
import { musicBox } from '../utils/audio';

interface HeartTreeProps {
  onCelebrationStart: () => void;
  onReset: () => void;
}

export const HeartTree: React.FC<HeartTreeProps> = ({ onCelebrationStart, onReset }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayVideo = () => {
    setIsPlaying(true);
    onCelebrationStart();
    musicBox.play();
    setIsMuted(musicBox.getMutedStatus());
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Video play failed:", err);
      });
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    musicBox.stop();
    onReset();
  };

  const toggleMute = () => {
    const muted = musicBox.toggleMute();
    setIsMuted(muted);
  };

  useEffect(() => {
    // Ensure video plays on mount
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Video autoplay failed:", err);
      });
    }
    return () => {
      musicBox.stop();
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[500px] w-full select-none">
      
      {/* Sound Controller (Only visible when music is playing) */}
      {isPlaying && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={toggleMute}
          className="absolute top-4 right-4 z-50 bg-rose-500/20 hover:bg-rose-500/40 border border-rose-500/30 text-rose-300 p-3 rounded-full backdrop-blur-md transition-all cursor-pointer shadow-lg hover:shadow-rose-500/10"
          title={isMuted ? "Unmute Music" : "Mute Music"}
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6 animate-pulse" />}
        </motion.button>
      )}

      {/* Video Canvas Container */}
      <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center overflow-visible">
        
        {/* Soft background glow when playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 2 }}
              className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-pink-500/15 to-rose-500/20 blur-[80px] pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* 
          The Video Element:
          Completely borderless, no box, seamless blending.
          Loads from public/birthday.mp4.
          Uses a radial mask to softly fade the edges so there is no box shape.
        */}
        <video
          ref={videoRef}
          src="/birthday.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover transition-opacity duration-1000 opacity-100"
          style={{
            background: 'transparent',
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 70%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 70%)',
          }}
        />

        {/* Centered Floating Heart "Click Me" Button */}
        {!isPlaying && (
          <motion.div 
            onClick={handlePlayVideo}
            className="absolute z-30 cursor-pointer flex flex-col items-center justify-center group"
          >
            {/* Glowing Ring */}
            <motion.div
              className="absolute w-40 h-40 rounded-full bg-rose-500/10 border border-rose-500/20"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Heart Button */}
            <motion.div
              className="relative w-28 h-28 flex flex-col items-center justify-center text-white font-bold text-center"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ 
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              {/* Heart SVG Background */}
              <svg viewBox="-10 -10 20 20" className="absolute w-full h-full text-rose-500 fill-rose-500 filter drop-shadow-[0_4px_12px_rgba(244,63,94,0.5)]">
                <path d="M 0, -3 C -3,-6 -8,-6 -8,-1 C -8,4 -3,7 0,11 C 3,7 8,4 8,-1 C 8,-6 3,-6 0,-3 Z" />
              </svg>
              
              {/* Text Label */}
              <span className="relative z-10 text-xs tracking-wider uppercase font-semibold text-rose-50/80">
                Click
              </span>
              <span className="relative z-10 text-base tracking-widest uppercase font-extrabold text-white">
                Me
              </span>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Reset Button (Only available when playing) */}
      {isPlaying && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleReset}
          className="mt-6 px-5 py-2.5 bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white rounded-full border border-slate-800 hover:border-slate-700 text-sm font-medium flex items-center gap-2 transition-all cursor-pointer shadow-md z-20"
        >
          <RefreshCw className="w-4 h-4" />
          Restart Experience
        </motion.button>
      )}
    </div>
  );
};