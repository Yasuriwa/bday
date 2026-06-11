import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartTree } from './components/HeartTree';
import { Celebration } from './components/Celebration';
import { Heart, Gift, Eye, RefreshCw, X } from 'lucide-react';

function App() {
  const [celebrating, setCelebrating] = useState(false);
  const [recipient, setRecipient] = useState('My Special Someone');
  const [customWish, setCustomWish] = useState(
    "Wishing you a day filled with love, laughter, and all your favorite things."
  );
  const [treeGrown, setTreeGrown] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCelebrationStart = () => {
    setCelebrating(true);
    setTreeGrown(true);
  };

  const handleReset = () => {
    setCelebrating(false);
    setTreeGrown(false);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-[#090e36]">
      
      {/* Background Starfield */}
      <div className="stars absolute inset-0 z-0 pointer-events-none" />

      {/* 1. Header Navigation */}
      <nav className="relative z-30 w-full px-6 md:px-12 py-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-1 cursor-pointer">
          <span className="text-2xl md:text-3xl font-serif text-white font-bold tracking-wide">Happie</span>
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse mt-1" />
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-slate-300 font-medium text-sm">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Gallery</a>
          <a href="#" className="hover:text-white transition-colors">Messages</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white font-medium px-5 py-2 rounded-full text-xs md:text-sm flex items-center gap-1.5 shadow-md shadow-pink-500/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Heart className="w-4 h-4 fill-white text-white" />
          Send Wish
        </button>
      </nav>

      {/* Decorative Sky Objects */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Crescent Moon (Top Left) */}
        <motion.svg
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 0.9, x: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute left-[8%] top-[12%] w-24 h-24 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M 20 80 A 40 40 0 1 0 80 20 A 30 30 0 1 1 20 80 Z"
            fill="#ffffff"
          />
        </motion.svg>

        {/* Large 4-Pointed Yellow Star (Top-Left under moon) */}
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute left-[35%] top-[18%] w-10 h-10 text-yellow-200 filter drop-shadow-[0_0_8px_rgba(254,240,138,0.6)]"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2Z" />
        </motion.svg>

        {/* Small floating pink heart */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[38%] top-[30%] w-6 h-6 text-pink-400 fill-pink-400 opacity-80"
        >
          <svg viewBox="-10 -10 20 20" fill="currentColor">
            <path d="M 0, -3 C -3,-6 -8,-6 -8,-1 C -8,4 -3,7 0,11 C 3,7 8,4 8,-1 C 8,-6 3,-6 0,-3 Z" />
          </svg>
        </motion.div>
      </div>

      {/* Main Content & Tree Split Layout */}
      <main className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 flex-1">
        
        {/* Left Side: Text and Buttons */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left py-8 z-25">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-1"
          >
            <h2 className="text-5xl md:text-7xl font-sans font-bold text-white tracking-wide leading-none">
              Happy
            </h2>
            <h1 className="text-6xl md:text-8xl font-serif text-pink-400 leading-none py-2 filter drop-shadow-[0_2px_5px_rgba(244,63,94,0.3)]">
              Birthday!
            </h1>
            
            {/* Dynamic customized message */}
            <p className="text-slate-300 text-sm md:text-base max-w-md mt-4 font-normal leading-relaxed">
              {treeGrown ? (
                <span>
                  For <strong className="text-pink-300 capitalize">{recipient}</strong>: {customWish}
                </span>
              ) : (
                "Wishing you a day filled with love, laughter, and all your favorite things."
              )}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 text-white font-semibold px-8 py-3.5 rounded-full text-sm shadow-lg shadow-rose-500/25 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4 fill-white" />
                Leave a Wish
              </button>
              
              {treeGrown && (
                <button
                  onClick={handleReset}
                  className="bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white font-medium px-6 py-3.5 rounded-full text-sm border border-slate-700/80 backdrop-blur-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Restart
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Side: Tree Container & Background Balloons */}
        <div className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[500px]">
          
          {/* STATIC DECORATIVE BALLOONS (Mockup Background) */}
          <div className="absolute inset-0 pointer-events-none z-10 overflow-visible">
            
            {/* 1. Huge Blue Balloon (Back-Right) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[-10px] top-[-20px] opacity-75"
            >
              <svg width="150" height="220" viewBox="0 0 100 150" fill="none">
                <ellipse cx="50" cy="55" rx="36" ry="46" fill="#38bdf8" />
                <ellipse cx="38" cy="38" rx="8" ry="14" fill="#ffffff" fillOpacity="0.3" transform="rotate(-15 38 38)" />
                <path d="M 47,100 L 53,100 L 50,105 Z" fill="#38bdf8" />
                <path d="M 50,105 Q 40,125 50,145" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
              </svg>
            </motion.div>

            {/* 2. Yellow Cupcake/Frosting Balloon (Far-Right) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute right-[-60px] top-[80px] opacity-85"
            >
              <svg width="140" height="200" viewBox="0 0 100 150" fill="none">
                {/* Yellow Base */}
                <ellipse cx="50" cy="55" rx="35" ry="45" fill="#fef08a" />
                {/* Pink Frosting-style Layer on top */}
                <path d="M 16,50 C 15,35 30,15 50,15 C 70,15 85,35 84,50 C 84,60 74,68 68,68 C 62,68 58,60 50,60 C 42,60 38,68 32,68 C 26,68 16,60 16,50 Z" fill="#f472b6" />
                {/* Knot */}
                <path d="M 47,99 L 53,99 L 50,104 Z" fill="#fef08a" />
                <path d="M 50,104 Q 45,120 50,140" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
              </svg>
            </motion.div>

            {/* 3. White Balloon with Star Prints (Foreground-Right) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute right-[-20px] bottom-[30px] z-20"
            >
              <svg width="160" height="230" viewBox="0 0 100 150" fill="none" className="filter drop-shadow-lg">
                <ellipse cx="50" cy="55" rx="36" ry="45" fill="#ffffff" />
                {/* Little stars on balloon */}
                <path d="M 35,40 L 37,45 L 42,45 L 38,48 L 40,53 L 35,50 L 30,53 L 32,48 L 28,45 L 33,45 Z" fill="#475569" />
                <path d="M 68,58 L 70,62 L 75,62 L 71,65 L 73,70 L 68,67 L 63,70 L 65,65 L 61,62 L 66,62 Z" fill="#475569" />
                {/* Highlight */}
                <ellipse cx="38" cy="38" rx="8" ry="14" fill="#ffffff" fillOpacity="0.4" transform="rotate(-15 38 38)" />
                {/* Knot */}
                <path d="M 47,99 L 53,99 L 50,104 Z" fill="#ffffff" />
                <path d="M 50,104 Q 55,120 48,140" stroke="#475569" strokeWidth="2" fill="none" />
              </svg>
            </motion.div>
          </div>

          {/* Heart Tree Rendering (z-15 to stay behind white balloon but in front of background ones) */}
          <div className="relative z-15 w-full flex justify-center items-center">
            <HeartTree 
              onCelebrationStart={handleCelebrationStart}
              onReset={handleReset}
            />
          </div>
        </div>
      </main>

      {/* 2. Wavy White Hills (Foreground Ground Cover from mockup) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
        
        {/* Cute Star Character (Standing on the hill next to the tree) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute right-[33%] md:right-[38%] bottom-[50px] md:bottom-[70px] z-30"
        >
          <svg width="45" height="45" viewBox="0 0 60 60" fill="none" className="filter drop-shadow-md">
            {/* Rounded Star Body */}
            <path
              d="M 30,2 L 36,19 A 3,3 0 0,0 39,21 L 57,21 A 3,3 0 0,1 59,26 L 44,36 A 3,3 0 0,0 43,39 L 48,56 A 3,3 0 0,1 43,59 L 30,48 A 3,3 0 0,0 27,48 L 14,59 A 3,3 0 0,1 9,56 L 14,39 A 3,3 0 0,0 13,36 L -2,26 A 3,3 0 0,1 0,21 L 18,21 A 3,3 0 0,0 21,19 Z"
              fill="#ffffff"
            />
            {/* Eyes */}
            <circle cx="25" cy="31" r="2.2" fill="#1e293b" />
            <circle cx="35" cy="31" r="2.2" fill="#1e293b" />
            {/* Pink Cheeks */}
            <circle cx="21" cy="34" r="2.5" fill="#f472b6" opacity="0.8" />
            <circle cx="39" cy="34" r="2.5" fill="#f472b6" opacity="0.8" />
            {/* Smile */}
            <path d="M 27,33 Q 30,36 33,33" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>

        {/* Rolling Hills SVG */}
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[90px]">
          {/* Back Soft Pink Wave */}
          <path d="M0,80 C350,20 750,110 1200,50 L1200,120 L0,120 Z" fill="#fdf2f8" opacity="0.5" />
          {/* Front Pure White Wave */}
          <path d="M0,60 C300,105 600,15 900,80 C1050,110 1200,90 1200,120 L1200,120 L0,120 Z" fill="#ffffff" />
        </svg>
      </div>

      {/* 3. Bottom Widget: Stats Panel */}
      <footer className="relative z-30 w-full flex flex-col items-center pb-6 bg-white pt-2">
        <div className="-mt-12 mb-4 bg-white text-slate-800 rounded-3xl py-4 px-6 md:px-12 shadow-2xl border border-pink-100 flex flex-row items-center justify-around gap-6 md:gap-12 text-center max-w-xl w-[90%] md:w-full">
          {/* Stat 1 */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-pink-500 font-semibold text-lg md:text-xl">
              <Heart className="w-5 h-5 fill-pink-500 text-pink-500" />
              <span>7422+</span>
            </div>
            <span className="text-[10px] md:text-xs text-slate-500 font-medium">Happy Wishes</span>
          </div>

          {/* Divider */}
          <div className="h-8 w-[1px] bg-slate-200" />

          {/* Stat 2 */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-yellow-500 font-semibold text-lg md:text-xl">
              <span className="text-xl">★</span>
              <span>365</span>
            </div>
            <span className="text-[10px] md:text-xs text-slate-500 font-medium">Days of Smiles</span>
          </div>

          {/* Divider */}
          <div className="h-8 w-[1px] bg-slate-200" />

          {/* Stat 3 */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-sky-500 font-semibold text-lg md:text-xl">
              {/* Balloon indicator */}
              <span className="text-xl">🎈</span>
              <span>1</span>
            </div>
            <span className="text-[10px] md:text-xs text-slate-500 font-medium">Special You</span>
          </div>
        </div>

        <p className="text-[10px] md:text-xs text-slate-400 font-medium">
          © 2026 Happie. Designed with Love.
        </p>
      </footer>

      {/* Celebration Overlay for Confetti, Balloons & Hearts */}
      <Celebration active={celebrating} />

      {/* 4. Edit/Leave a Wish Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950 cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-bold text-rose-300 flex items-center gap-2 mb-6">
                <Gift className="w-5 h-5 text-rose-400" />
                Leave Your Birthday Wish
              </h3>

              <div className="flex flex-col gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1.5 font-medium">
                    Recipient's Name
                  </label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Enter recipient's name..."
                    className="w-full bg-slate-950/80 border border-slate-700/60 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-pink-500/50 transition-colors text-sm"
                    maxLength={25}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1.5 font-medium">
                    Birthday Message
                  </label>
                  <textarea
                    value={customWish}
                    onChange={(e) => setCustomWish(e.target.value)}
                    placeholder="Write a sweet birthday message..."
                    className="w-full bg-slate-950/80 border border-slate-700/60 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-pink-500/50 transition-colors h-28 resize-none text-sm leading-relaxed"
                    maxLength={120}
                  />
                </div>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="mt-2 w-full py-3.5 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white rounded-2xl text-sm font-semibold shadow-lg shadow-rose-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Save and Preview Wish
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
