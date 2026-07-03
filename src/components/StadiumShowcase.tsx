/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STADIUMS } from '../data/tournamentData';
import { Stadium } from '../types';
import { Landmark, Eye, Users, Calendar, ArrowRight, ArrowLeft, Zap } from 'lucide-react';

export default function StadiumShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [spotlightOn, setSpotlightOn] = useState(false);

  const activeStadium: Stadium = STADIUMS[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STADIUMS.length);
    window.wcAudio?.playClick();
    if (spotlightOn) {
      window.wcAudio?.playSwoosh();
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + STADIUMS.length) % STADIUMS.length);
    window.wcAudio?.playClick();
    if (spotlightOn) {
      window.wcAudio?.playSwoosh();
    }
  };

  const selectStadium = (index: number) => {
    setActiveIndex(index);
    window.wcAudio?.playClick();
    if (spotlightOn) {
      window.wcAudio?.playSwoosh();
    }
  };

  const toggleSpotlight = () => {
    setSpotlightOn(!spotlightOn);
    window.wcAudio?.playSwoosh();
    window.wcAudio?.playCrowd();
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-[#020202] relative overflow-hidden" id="stadiums">
      
      {/* Immersive theatrical spotlight backdrops when mode is on */}
      <AnimatePresence>
        {spotlightOn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            {/* Deep glow behind the content */}
            <div className="absolute inset-0 bg-radial-gradient from-emerald-500/10 via-black/90 to-black duration-1000"></div>
            
            {/* Animated Light Beam Sweeping - Left side */}
            <div className="absolute top-0 left-10 w-[200px] h-full bg-gradient-to-r from-gold/10 via-amber-400/[0.04] to-transparent origin-top rotate-[-15deg] animate-[sweep_8s_ease-in-out_infinite_alternate]" />
            <div className="absolute top-0 right-10 w-[250px] h-full bg-gradient-to-l from-emerald-500/10 via-emerald-400/[0.03] to-transparent origin-top rotate-[20deg] animate-[sweep_11s_ease-in-out_infinite_alternate_reverse]" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Gallery Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-mono text-gold tracking-widest uppercase mb-3 block">
              Architectural Landmarks // Arena Collection
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-white uppercase">
              VENUES OF GLORY
            </h2>
          </div>
          
          {/* Spotlight show toggle (Dynamic Feature) */}
          <button
            onClick={toggleSpotlight}
            className={`px-5 py-2.5 rounded-full border text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 transition-all duration-500 hover:scale-105 active:scale-95 ${
              spotlightOn
                ? 'bg-gold border-gold text-black shadow-[0_0_25px_rgba(212,175,55,0.4)] font-bold'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/30'
            }`}
          >
            <Zap className={`w-4 h-4 ${spotlightOn ? 'fill-black text-black animate-pulse' : 'text-gold'}`} />
            {spotlightOn ? 'Disable Arena Lights' : 'Engage Stadium Arena Lights'}
          </button>
        </div>

        {/* Cinematic Main Screen Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          
          {/* Cinema Stage Frame (col-span-8) */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden min-h-[300px] sm:min-h-[440px] border border-white/10 group flex flex-col justify-end shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
            
            {/* Blurry behind wrapper to prevent blank edges on fast load */}
            <div className="absolute inset-0 bg-[#070707]" />
            
            {/* Main image with key swap transition */}
            <AnimatePresence mode="wait">
              <motion.img
                key={activeStadium.id}
                src={activeStadium.imageUrl}
                alt={activeStadium.name}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 ${
                  spotlightOn ? 'brightness-[0.85] contrast-[1.1]' : ''
                }`}
              />
            </AnimatePresence>

            {/* Cinematic Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30 pointer-events-none" />

            {/* Nav Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-black/70 border border-white/10 hover:border-gold hover:text-gold rounded-full text-white backdrop-blur transition-all z-20 group/btn"
            >
              <ArrowLeft className="w-5 h-5 group-hover/btn:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-black/70 border border-white/10 hover:border-gold hover:text-gold rounded-full text-white backdrop-blur transition-all z-20 group/btn"
            >
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-0.5 transition-transform" />
            </button>

            {/* Stadium watermark city */}
            <div className="absolute top-6 left-6 z-10 hidden sm:block">
              <span className="text-[10px] font-mono tracking-widest text-[#d4af37] bg-black/60 border border-gold/20 px-2 py-0.5 rounded uppercase">
                {activeStadium.country} // VENUE_ID: {activeStadium.id.toUpperCase()}
              </span>
            </div>

            {/* Floating Quick Stats on image bottom */}
            <div className="relative p-6 sm:p-8 z-10 bg-gradient-to-t from-black to-transparent pt-24 text-left">
              <div className="text-2xl sm:text-4xl font-bold font-display uppercase tracking-tight text-white mb-2">
                {activeStadium.name}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-gold">
                <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> {activeStadium.city}</span>
                <span className="opacity-30">•</span>
                <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Capacity: {activeStadium.capacity}</span>
              </div>
            </div>

          </div>

          {/* High-end Narrative Details card (col-span-4) */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-[#090909] border border-white/5 backdrop-blur-md relative overflow-hidden">
            
            {/* Golden glowing corner lights */}
            <div className="absolute top-0 left-0 w-2 h-2 bg-gold/40 rounded-full blur-sm"></div>
            <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-500/40 rounded-full blur-sm"></div>

            <div className="text-left">
              <span className="text-[10px] font-mono uppercase text-gray-500 tracking-wider">
                Narrative Brief & Landmark
              </span>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStadium.id + '_narrative'}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5 }}
                >
                  <h4 className="text-lg font-bold font-display text-white border-b border-white/5 pb-4 mt-4 uppercase">
                    THE STADIUM BIOGRAPHY
                  </h4>

                  <p className="mt-6 text-sm text-gray-400 font-sans tracking-wide leading-relaxed">
                    {activeStadium.description}
                  </p>

                  <div className="mt-8 space-y-4">
                    {/* Landmark Detail */}
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 mt-1 shrink-0">
                        <Landmark className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider">Defining Landmark Feature</span>
                        <span className="text-xs font-semibold text-white mt-0.5 block">{activeStadium.landmark}</span>
                      </div>
                    </div>

                    {/* Age Detail */}
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-gold/10 border border-gold/20 rounded-lg text-gold mt-1 shrink-0">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider">Year of Inauguration</span>
                        <span className="text-xs font-semibold text-white mt-0.5 block">{activeStadium.yearBuilt}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stadium matching allocated games progress bar */}
            <div className="mt-10 pt-6 border-t border-white/5 text-left">
              <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase mb-2">
                <span>Tournament Weight</span>
                <span className="text-gold font-bold">{activeStadium.matchesCount} matches</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  key={activeStadium.id + '_progress'}
                  initial={{ width: 0 }}
                  animate={{ width: `${(activeStadium.matchesCount / 10) * 100}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-gold rounded-full"
                ></motion.div>
              </div>
            </div>

          </div>

        </div>

        {/* Carousel indicators with micro-thumbnails for high-tech feeling */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {STADIUMS.map((stadium, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={stadium.id}
                onClick={() => selectStadium(index)}
                className={`relative group/thumb p-1.5 rounded-xl border transition-all duration-500 text-left overflow-hidden ${
                  isActive
                    ? 'border-gold bg-[#121212] shadow-[0_4px_15px_rgba(212,175,55,0.15)] scale-105'
                    : 'border-white/5 hover:border-white/20 bg-zinc-950/40 hover:bg-zinc-900/60'
                }`}
              >
                <div className="relative h-10 w-full rounded-lg overflow-hidden bg-black mb-1">
                  <img
                    src={stadium.imageUrl}
                    alt={stadium.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-40 group-hover/thumb:opacity-75 group-hover/thumb:grayscale-0 transition-all duration-500"
                  />
                  {isActive && <div className="absolute inset-0 bg-gold/10 border border-gold/40 rounded-lg animate-pulse" />}
                </div>
                <div className="px-1 truncate">
                  <span className={`text-[9px] font-bold block uppercase truncate transition-colors duration-300 ${isActive ? 'text-gold' : 'text-gray-500 group-hover/thumb:text-white'}`}>
                    {stadium.name.split(' ')[0]}
                  </span>
                  <span className="text-[7px] font-mono text-gray-600 block uppercase truncate">
                    {stadium.city.split(',')[0]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
