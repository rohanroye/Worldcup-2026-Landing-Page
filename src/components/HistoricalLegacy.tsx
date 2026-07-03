/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LEGACY_CHAMPIONS } from '../data/tournamentData';
import { ChampionLegacy } from '../types';
import { Calendar, Award, Star, BookOpen, Film, Layers } from 'lucide-react';

export default function HistoricalLegacy() {
  const [activeChamp, setActiveChamp] = useState<ChampionLegacy>(LEGACY_CHAMPIONS[0]);
  const [activeTrophy, setActiveTrophy] = useState<'rimet' | 'modern'>('modern');

  const selectChampion = (champ: ChampionLegacy) => {
    setActiveChamp(champ);
    window.wcAudio?.playClick();
  };

  const handleTrophyToggle = (type: 'rimet' | 'modern') => {
    setActiveTrophy(type);
    window.wcAudio?.playClick();
    window.wcAudio?.playSwoosh();
  };

  const trophies = {
    rimet: {
      name: 'Jules Rimet Trophy',
      years: '1930 - 1970',
      designer: 'Abel Lafleur (France)',
      material: 'Gold-plated sterling silver with lapis lazuli base',
      height: '35 cm',
      weight: '3.8 kg',
      fact: 'Originally named "Victory", it depicted Nike, the Greek goddess of victory. It was permanently awarded to Brazil in 1970 after their third title, but was tragically stolen in Rio de Janeiro in 1983 and never recovered.',
    },
    modern: {
      name: 'FIFA World Cup Trophy',
      years: '1974 - Present',
      designer: 'Silvio Gazzaniga (Italy)',
      material: '18-karat solid gold with two malachite bands',
      height: '36.5 cm',
      weight: '6.175 kg (Heavy solid feeling!)',
      fact: 'Depicts two human figures holding up the Earth. The base is engraved with "FIFA World Cup" and contains green malachite gemstone rings. It remains property of FIFA; the winning team is given a gold-plated bronze replica.',
    },
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden" id="legacy">
      {/* Background glowing items */}
      <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] bg-gold/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6 text-left">
          <div className="max-w-xl">
            <span className="text-xs font-mono text-gold tracking-widest uppercase mb-3 block">
              Historic Pantheon // Legends & Lore
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-white uppercase col">
              HISTORICAL LEGACY
            </h2>
            <p className="mt-4 text-sm text-gray-400 font-sans leading-relaxed">
              Before the superstars land in 2026, we salute the giants who walked before. Explore past crowning sequences and tracing the golden evolution of the ultimate prize.
            </p>
          </div>

          {/* Trophy toggle controller */}
          <div className="flex gap-2 p-1.5 bg-zinc-950 border border-white/5 rounded-xl self-start lg:self-end">
            <button
              onClick={() => handleTrophyToggle('modern')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activeTrophy === 'modern'
                  ? 'bg-gold text-black font-bold'
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              Modern Cup
            </button>
            <button
              onClick={() => handleTrophyToggle('rimet')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activeTrophy === 'rimet'
                  ? 'bg-gold text-black font-bold'
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              Jules Rimet (1930)
            </button>
          </div>
        </div>

        {/* DOUBLE FEATURE PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          
          {/* FEATURE 1: TROPHY EVOLUTION DECK (col-span-5) */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-zinc-950/80 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between text-left">
            <span className="absolute top-6 left-6 text-[9px] font-mono uppercase text-gray-500 tracking-wider">
              Trophy Archive Records
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrophy}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="mt-8"
              >
                {/* Visual mock trophy graphic */}
                <div className="w-24 h-24 mx-auto mb-8 relative flex items-center justify-center p-1 border-2 border-gold/20 rounded-full bg-black/40 shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                  <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center">
                    <Layers className="w-8 h-8 text-gold animate-[spin_10s_linear_infinite]" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-display text-white uppercase mb-1">
                  {trophies[activeTrophy].name}
                </h3>
                <span className="text-xs font-mono text-gold/60 uppercase block tracking-widest mb-6">
                  {trophies[activeTrophy].years}
                </span>

                <div className="space-y-4 text-xs font-sans">
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg flex justify-between">
                    <span className="text-gray-500 font-mono">Master Craft Sculptor:</span>
                    <span className="text-white font-bold">{trophies[activeTrophy].designer}</span>
                  </div>
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg flex justify-between">
                    <span className="text-gray-500 font-mono">Composition Materials:</span>
                    <span className="text-white font-bold">{trophies[activeTrophy].material}</span>
                  </div>
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg flex justify-between font-mono">
                    <span className="text-gray-500">Physical Dimensions:</span>
                    <span className="text-gold font-bold">{trophies[activeTrophy].height} • {trophies[activeTrophy].weight}</span>
                  </div>
                </div>

                <p className="mt-8 text-xs text-gray-400 leading-relaxed font-sans tracking-wide">
                  {trophies[activeTrophy].fact}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* FEATURE 2: PREVIOUS CHAMPIONS LIST & CINEMA CARD (col-span-7) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
            
            {/* Year slider lists (col-span-4) */}
            <div className="sm:col-span-4 max-h-[500px] overflow-y-auto pr-2 space-y-2 text-left bg-zinc-950/20 p-2 border border-white/5 rounded-2xl">
              <span className="text-[8px] font-mono text-gray-600 block mb-2 uppercase tracking-wide px-2">
                Click past bracket
              </span>
              {LEGACY_CHAMPIONS.map((champ) => {
                const isActive = champ.year === activeChamp.year;
                return (
                  <button
                    key={champ.year}
                    onClick={() => selectChampion(champ)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-300 uppercase ${
                      isActive
                        ? 'bg-zinc-950 border-gold/40 text-white'
                        : 'bg-zinc-950/10 border-white/5 text-gray-500 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold font-display tracking-widest">{champ.year}</div>
                      <div className="text-[8px] font-mono text-gold mt-0.5">{champ.winner}</div>
                    </div>
                    <span className="text-[10px] text-gray-500">🏆</span>
                  </button>
                );
              })}
            </div>

            {/* Cinematic Legacy details movie deck (col-span-8) */}
            <div className="sm:col-span-8 p-8 rounded-3xl bg-[#090909] border border-white/5 backdrop-blur-xl flex flex-col justify-between text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-gold/10 rounded-full blur-[80px] pointer-events-none" />

              <span className="text-[8px] font-mono uppercase text-gray-500 tracking-wider">
                Cinematic Archive Showcase
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChamp.year}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.5 }}
                  className="mt-6 flex-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Header Details */}
                    <div className="flex items-center gap-2 text-xs font-mono text-gold uppercase mb-3">
                      <Film className="w-3.5 h-3.5" />
                      <span>LEGACY CLIP: "{activeChamp.legacyClipTitle}"</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white uppercase leading-tight mb-2">
                      {activeChamp.winner.toUpperCase()} ({activeChamp.year})
                    </h3>
                    <div className="text-xs font-mono text-gray-400">
                      HOST NATION: <strong className="text-white">{activeChamp.host.toUpperCase()}</strong> • SCORELINE: <strong className="text-gold">{activeChamp.score}</strong>
                    </div>

                    <blockquote className="mt-6 p-4 bg-white/[0.01] border-l-2 border-gold rounded-r-lg">
                      <p className="text-xs text-gray-400 font-sans italic leading-relaxed">
                        "{activeChamp.legendaryMoment}"
                      </p>
                    </blockquote>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[8px] font-mono text-gray-500 uppercase block tracking-wider">Tournament MVP</span>
                      <span className="text-xs font-bold text-white mt-1 block uppercase">{activeChamp.historicStar}</span>
                    </div>
                    <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[9px] font-mono text-gold tracking-widest uppercase">
                      LEGEND VALUE // OK
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
