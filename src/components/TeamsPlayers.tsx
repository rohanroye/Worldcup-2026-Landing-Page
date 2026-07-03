/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TEAMS, PLAYER_SPOTLIGHTS } from '../data/tournamentData';
import { NationalTeam, PlayerSpotlight } from '../types';
import { Filter, Star, Shield, Trophy, Activity, ArrowUpRight } from 'lucide-react';

export default function TeamsPlayers() {
  const [selectedConfed, setSelectedConfed] = useState<string>('ALL');
  const [activePlayer, setActivePlayer] = useState<PlayerSpotlight>(PLAYER_SPOTLIGHTS[0]);
  const [hoveredTeam, setHoveredTeam] = useState<string | null>(null);

  // Filter nations
  const filteredTeams = selectedConfed === 'ALL'
    ? TEAMS
    : TEAMS.filter((t) => t.confederation === selectedConfed);

  const confederations = [
    { key: 'ALL', name: 'All Confederations' },
    { key: 'UEFA', name: 'Europe' },
    { key: 'CONMEBOL', name: 'South America' },
    { key: 'CONCACAF', name: 'North America (Host)' },
    { key: 'CAF', name: 'Africa' },
    { key: 'AFC', name: 'Asia' }
  ];

  const handlePlayerSelect = (player: PlayerSpotlight) => {
    setActivePlayer(player);
    window.wcAudio?.playClick();
    window.wcAudio?.playSwoosh();
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden text-left" id="teams">
      
      {/* Background glowing items */}
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs font-mono text-gold tracking-widest uppercase mb-3 block">
            Qualified Contenders // Elite Athletes
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-white uppercase">
            TEAMS & PLAYER SPOTLIGHTS
          </h2>
          <p className="mt-4 text-sm text-gray-400 font-sans max-w-2xl leading-relaxed">
            Scan through the titanic nations qualified for the 48-team historic campaign, and explore details on the ultimate world superstars destined to write history.
          </p>
        </div>

        {/* SECTION 1: DYNAMIC SUPERSTAR TRADING CARDS */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Superstars selector list (col-span-4) */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-4">
                Interactive Player Selection
              </span>
              {PLAYER_SPOTLIGHTS.map((player) => {
                const isActive = player.id === activePlayer.id;
                return (
                  <button
                    key={player.id}
                    onClick={() => handlePlayerSelect(player)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all duration-500 uppercase group/item relative overflow-hidden ${
                      isActive
                        ? 'bg-zinc-950/90 border-gold/40 text-white shadow-[0_4px_20px_rgba(212,175,55,0.1)]'
                        : 'bg-zinc-950/20 border-white/5 text-gray-500 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-gold"></div>
                    )}
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-mono text-gold/30 group-hover/item:text-gold transition-colors duration-500">
                        {player.id === 'p-1' ? '01' : player.id === 'p-2' ? '02' : player.id === 'p-3' ? '03' : player.id === 'p-4' ? '04' : '05'}
                      </span>
                      <div>
                        <div className="text-sm font-bold font-display tracking-wide">{player.name}</div>
                        <div className="text-[10px] font-mono text-gray-500 mt-1">{player.team} • {player.position}</div>
                      </div>
                    </div>
                    
                    <span className={`text-[9px] font-mono border px-2 py-0.5 rounded ${
                      isActive ? 'border-gold/30 text-gold bg-gold/10' : 'border-white/10 text-gray-600'
                    }`}>
                      {player.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Premium Gold Holographic Trading Card Display (col-span-8) */}
            <div className="lg:col-span-7 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlayer.id}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -15 }}
                  transition={{ duration: 0.6 }}
                  className="w-full max-w-[450px] aspect-[3/4.2] rounded-[32px] p-8 border border-white/10 relative overflow-hidden bg-[#0a0a0a] shadow-[0_30px_70px_rgba(0,0,0,0.95)] flex flex-col justify-between"
                >
                  {/* Digital glowing grid behind card */}
                  <div className="absolute inset-0 bg-[radial-gradient(#ffd70010_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                  
                  {/* Corner light-ring borders */}
                  <div className="absolute inset-4 rounded-[24px] border border-gold/15 pointer-events-none" />

                  {/* Card Header */}
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[11px] font-mono tracking-widest text-gold bg-gold/10 border border-gold/30 px-2 py-0.5 rounded">
                      PLAYER BRIEF // ID0{activePlayer.id.split('-')[1]}
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      CLUB: {activePlayer.club}
                    </span>
                  </div>

                  {/* Card Mascot Visual (Abstract geometric avatar mesh representing stars) */}
                  <div className="my-6 relative z-10 flex flex-col items-center">
                    <div className="relative w-28 h-28 rounded-full border-2 border-gold/40 p-1 bg-black overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                      {/* Generous soccer visual background representation */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#111] via-gold/10 to-emerald-500/10" />
                      <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center">
                        <Trophy className="w-10 h-10 text-gold animate-bounce" />
                      </div>
                    </div>
                  </div>

                  {/* Card Content - Name & Details */}
                  <div className="text-center z-10">
                    <h3 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white uppercase">
                      {activePlayer.name}
                    </h3>
                    <div className="flex items-center justify-center gap-2 text-xs font-mono text-gold mt-1">
                      <span>{activePlayer.team}</span>
                      <span>•</span>
                      <span>Age {activePlayer.age}</span>
                      <span>•</span>
                      <span>Pos: {activePlayer.position}</span>
                    </div>

                    <p className="mt-4 text-xs sm:text-sm text-gray-400 font-sans tracking-wide leading-relaxed px-4 text-ellipsis">
                      {activePlayer.bio}
                    </p>
                  </div>

                  {/* Ultimate Stats Grid (Unique custom aesthetic block) */}
                  <div className="grid grid-cols-3 gap-3 mt-6 z-10">
                    {activePlayer.stats.map((stat, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-center">
                        <span className="text-[8px] font-mono text-gray-500 uppercase block tracking-wider truncate">
                          {stat.label}
                        </span>
                        <span className="text-sm font-bold font-display text-white mt-1 block">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* SECTION 2: TEAMS DIRECTORY GRID WITH CONFEDERATOR TABS */}
        <div>
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-4">
            Browse Qualified Nationalities
          </span>

          {/* Confederation Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {confederations.map((conf) => {
              const isSelected = selectedConfed === conf.key;
              return (
                <button
                  key={conf.key}
                  onClick={() => {
                    setSelectedConfed(conf.key);
                    window.wcAudio?.playClick();
                  }}
                  className={`px-4 py-2 rounded-lg border text-xs font-sans font-semibold tracking-wider transition-all duration-300 uppercase ${
                    isSelected
                      ? 'bg-emerald-950 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                      : 'bg-zinc-950/30 border-white/5 text-gray-500 hover:text-white hover:border-white/10'
                  }`}
                >
                  {conf.name}
                </button>
              );
            })}
          </div>

          {/* Team cards GRID */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredTeams.map((team) => (
                <motion.div
                  layout
                  key={team.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHoveredTeam(team.id)}
                  onMouseLeave={() => setHoveredTeam(null)}
                  className={`p-4 rounded-xl border relative overflow-hidden cursor-pointer transition-all duration-300 text-left ${
                    hoveredTeam === team.id
                      ? 'border-gold bg-[#0d0d0d] -translate-y-1 shadow-[0_10px_20px_rgba(0,0,0,0.8)]'
                      : 'border-white/5 bg-[#050505]'
                  }`}
                >
                  {/* Decorative glowing backlights based on nation badge colors */}
                  <div className={`absolute top-0 right-0 w-12 h-12 rounded-full blur-2xl opacity-10 pointer-events-none ${team.badgeColor}`} />

                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                      Group {team.group}
                    </span>
                    <span className="text-[9px] font-mono text-gold font-bold">
                      Seed {team.seed}
                    </span>
                  </div>

                  {/* Flag & Name */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl sm:text-2xl">{team.flagEmoji}</span>
                    <div>
                      <span className="text-xs font-bold text-white uppercase tracking-wider block">
                        {team.name}
                      </span>
                      <span className="text-[9px] font-mono text-gray-600 block">
                        {team.code}
                      </span>
                    </div>
                  </div>

                  {/* Stats Footer on Hover Reveal */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-gray-500">
                    <div>
                      <span>RANK: <strong className="text-white">#{team.rank}</strong></span>
                    </div>
                    <div>
                      <span className="text-right inline-flex items-center gap-0.5">
                        {team.confederation}
                        <ArrowUpRight className="w-2.5 h-2.5 text-gold" />
                      </span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
