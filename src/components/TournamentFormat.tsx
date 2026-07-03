/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRACKET_NODES } from '../data/tournamentData';
import { BracketNode, NationalTeam } from '../types';
import { HelpCircle, Star, Target, Info, RefreshCw } from 'lucide-react';

export default function TournamentFormat() {
  const [selectedMatch, setSelectedMatch] = useState<BracketNode>(BRACKET_NODES[BRACKET_NODES.length - 1]); // Default to Final
  const [userChampion, setUserChampion] = useState<string | null>(null);

  const handleMatchSelect = (match: BracketNode) => {
    setSelectedMatch(match);
    window.wcAudio?.playClick();
  };

  const predictWinner = (team: NationalTeam | undefined) => {
    if (!team) return;
    setUserChampion(team.name);
    window.wcAudio?.playCheer();
  };

  const resetPrediction = () => {
    setUserChampion(null);
    window.wcAudio?.playClick();
  };

  // Group bracket nodes by Round to render beautiful ladders
  const rounds = {
    'Round of 16': BRACKET_NODES.filter((n) => n.round === 'Round of 16'),
    'Quarterfinal': BRACKET_NODES.filter((n) => n.round === 'Quarterfinal'),
    'Semifinal': BRACKET_NODES.filter((n) => n.round === 'Semifinal'),
    'Final': BRACKET_NODES.filter((n) => n.round === 'Final'),
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative overflow-hidden" id="format">
      {/* Background spotlight */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold tracking-widest uppercase mb-3 block">
            Knockout Road // Match Progression
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-white uppercase text-gradient bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500">
            TOURNAMENT PROGRESSION
          </h2>
          <p className="mt-4 text-sm text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            Predict the climax of the first-ever 48-team championship. Explore our analytical predictions from the Round of 16 down to the grand coronation.
          </p>
        </div>

        {/* BRACKET LADDERS & SECTIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* 1. LADDER BRACKET ENGINE (col-span-8) */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-black/40 border border-white/5 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
            <span className="absolute top-6 left-6 text-[9px] font-mono uppercase text-gray-600 tracking-wider">
              Interactive Bracket Simulator
            </span>

            {/* Bracket view */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              
              {/* Round of 16 (Render a few spotlight gates) */}
              <div className="space-y-4">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block border-b border-white/5 pb-2">Round of 16</span>
                {rounds['Round of 16'].map((node) => {
                  const isSelected = selectedMatch.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => handleMatchSelect(node)}
                      className={`w-full p-2.5 rounded-lg border text-left transition-all duration-300 block relative ${
                        isSelected 
                          ? 'border-gold bg-zinc-900/60 shadow-[0_4px_12px_rgba(212,175,55,0.15)] scale-[1.02]' 
                          : 'border-white/5 bg-zinc-950/40 hover:bg-zinc-900/40'
                      }`}
                    >
                      <div className="truncate text-[9px] font-sans font-bold text-white uppercase flex items-center justify-between">
                        <span>{node.teamA?.code} vs {node.teamB?.code}</span>
                        <span className="text-gold font-mono">{node.scoreA}-{node.scoreB}</span>
                      </div>
                      <span className="text-[7px] font-mono text-gray-500 uppercase mt-1 block truncate">
                        {node.venue.split(',')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quarterfinals */}
              <div className="space-y-6 md:pt-4">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block border-b border-white/5 pb-2">Quarterfinals</span>
                {rounds['Quarterfinal'].map((node) => {
                  const isSelected = selectedMatch.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => handleMatchSelect(node)}
                      className={`w-full p-2.5 rounded-lg border text-left transition-all duration-300 block relative ${
                        isSelected 
                          ? 'border-gold bg-zinc-900/60 shadow-[0_4px_12px_rgba(212,175,55,0.15)] scale-[1.02]' 
                          : 'border-white/5 bg-zinc-950/40 hover:bg-zinc-900/40'
                      }`}
                    >
                      <div className="truncate text-[9px] font-sans font-bold text-white uppercase flex items-center justify-between">
                        <span>{node.teamA?.code} vs {node.teamB?.code}</span>
                        <span className="text-gold font-mono">{node.scoreA}-{node.scoreB}</span>
                      </div>
                      <span className="text-[7px] font-mono text-gray-500 uppercase mt-1 block truncate">
                        {node.venue.split(',')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Semifinals */}
              <div className="space-y-12 md:pt-12">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block border-b border-white/5 pb-2">Semifinals</span>
                {rounds['Semifinal'].map((node) => {
                  const isSelected = selectedMatch.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => handleMatchSelect(node)}
                      className={`w-full p-2.5 rounded-lg border text-left transition-all duration-300 block relative ${
                        isSelected 
                          ? 'border-gold bg-zinc-900/60 shadow-[0_4px_12px_rgba(212,175,55,0.15)] scale-[1.02]' 
                          : 'border-white/5 bg-zinc-950/40 hover:bg-zinc-900/40'
                      }`}
                    >
                      <div className="truncate text-[9px] font-sans font-bold text-white uppercase flex items-center justify-between">
                        <span>{node.teamA?.code} vs {node.teamB?.code}</span>
                        <span className="text-gold font-mono">{node.scoreA}-{node.scoreB}</span>
                      </div>
                      <span className="text-[7px] font-mono text-gray-500 uppercase mt-1 block truncate">
                        {node.venue.split(',')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Final Duel */}
              <div className="space-y-24 md:pt-24">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block border-b border-white/5 pb-2">Final Duel</span>
                {rounds['Final'].map((node) => {
                  const isSelected = selectedMatch.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => handleMatchSelect(node)}
                      className={`w-full p-3 rounded-lg border text-left transition-all duration-500 block relative overflow-hidden ${
                        isSelected 
                          ? 'border-gold bg-zinc-900/60 shadow-[0_4px_12px_rgba(212,175,55,0.15)] scale-[1.02]' 
                          : 'border-white/5 bg-zinc-950/40 hover:bg-zinc-900/40'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gold/5 animate-pulse rounded-lg pointer-events-none" />
                      <div className="truncate text-[10px] font-sans font-bold text-gold uppercase flex items-center justify-between">
                        <span>{node.teamA?.code} vs {node.teamB?.code}</span>
                        <span>{node.scoreA}-{node.scoreB}</span>
                      </div>
                      <span className="text-[8px] font-mono text-white tracking-widest uppercase mt-1 block truncate">
                        MetLife Arena
                      </span>
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

          {/* 2. MATCH PREDICTOR ANALYSIS PANEL (col-span-4) */}
          <div className="lg:col-span-4 p-8 sm:p-10 rounded-3xl bg-zinc-900/50 border border-white/5 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
            <span className="text-[10px] font-mono uppercase text-gray-500 tracking-wider">
              Prediction Center Breakdown
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMatch.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="mt-6 text-left"
              >
                <div className="text-[10px] font-mono text-gold tracking-widest uppercase mb-4">
                  {selectedMatch.round} BRIEFING
                </div>

                {/* Match header */}
                <div className="flex items-center justify-between gap-6 mb-8 bg-black/40 p-4 rounded-xl border border-white/5">
                  <div className="text-center shrink-0">
                    <span className="text-3xl block">{selectedMatch.teamA?.flagEmoji}</span>
                    <span className="text-[10px] font-mono font-bold text-white mt-1 block">{selectedMatch.teamA?.code}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-mono text-gray-500">VS</span>
                    <span className="text-xl font-bold font-display text-gold mt-1 block">
                      {selectedMatch.scoreA} - {selectedMatch.scoreB}
                    </span>
                  </div>
                  <div className="text-center shrink-0">
                    <span className="text-3xl block">{selectedMatch.teamB?.flagEmoji}</span>
                    <span className="text-[10px] font-mono font-bold text-white mt-1 block">{selectedMatch.teamB?.code}</span>
                  </div>
                </div>

                {/* Dynamic Details */}
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">Match Day Date</span>
                    <span className="text-xs font-semibold text-white mt-0.5 block">{selectedMatch.date}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">Battleground Arena</span>
                    <span className="text-xs font-semibold text-white mt-0.5 block">{selectedMatch.venue}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">Prediction Matrix</span>
                    <span className="text-xs font-semibold text-emerald-400 mt-0.5 block">
                      Projected victor: <strong>{selectedMatch.projectedWinner}</strong>
                    </span>
                  </div>
                </div>

                {/* User Interactive voting selection */}
                <div className="mt-8 pt-6 border-t border-white/5">
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider block mb-3">
                    Who is your champion?
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => predictWinner(selectedMatch.teamA)}
                      className="flex-1 py-2 bg-white/5 hover:bg-gold hover:text-black border border-white/10 rounded-lg text-xs font-sans font-bold transition-all text-white uppercase text-center"
                    >
                      {selectedMatch.teamA?.name.slice(0, 10)}
                    </button>
                    <button
                      onClick={() => predictWinner(selectedMatch.teamB)}
                      className="flex-1 py-2 bg-white/5 hover:bg-gold hover:text-black border border-white/10 rounded-lg text-xs font-sans font-bold transition-all text-white uppercase text-center"
                    >
                      {selectedMatch.teamB?.name.slice(0, 10)}
                    </button>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Prediction overlay */}
            <div className="mt-8 pt-6 border-t border-white/5 text-left">
              {userChampion ? (
                <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl relative overflow-hidden flex items-center justify-between">
                  <div>
                    <span className="text-[8px] font-mono text-emerald-400 block uppercase tracking-wider">Your Crown prediction</span>
                    <span className="text-sm font-bold font-display text-white mt-0.5 block">{userChampion} wins!</span>
                  </div>
                  <button
                    onClick={resetPrediction}
                    className="p-1.5 bg-black hover:bg-zinc-900 border border-white/10 rounded text-gray-400 hover:text-white transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl flex items-center gap-3">
                  <Info className="w-4 h-4 text-gray-500 shrink-0" />
                  <span className="text-[10px] font-sans text-gray-400 leading-relaxed">
                    Tap either team above to crown your projected champion of the FIFA 2026 World Cup.
                  </span>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* 3. FORMAT INFOGRAPHICS CARD */}
        <div className="p-8 sm:p-10 rounded-3xl bg-zinc-950 border border-white/5 text-left flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h4 className="flex items-center gap-2 text-xs font-mono text-gold tracking-widest uppercase mb-3 text-left">
              <HelpCircle className="w-4 h-4" />
              The Grand Expansion Breakdown
            </h4>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white uppercase mb-4">
              48 TEAMS. 12 GROUPS. ONE CONTINENTAL ARENA.
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans tracking-wide">
              Evolving from the classic 32-team system, FIFA 2026 brings 12 exciting new groups, creating a wider gate of entry for historic debutants. The action transitions into group rounds, where the top 2 teams and the 8 best overall third-place champions qualify directly for the blockbuster Round of 32—doubling the direct knockout intensity!
            </p>
          </div>
          
          <div className="p-6 bg-white/[0.01] border border-white/5 rounded-2xl md:min-w-[280px] text-left">
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-4 border-b border-white/5 pb-2">
              Tournament Layout Summary
            </div>
            <ul className="space-y-3 font-sans text-xs text-white">
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Total Teams</span>
                <span className="font-bold text-gold">48 Candidates</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Total Group Matches</span>
                <span className="font-bold">72 Matches</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Direct Knockouts Played</span>
                <span className="font-bold">32 Matches</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-gray-400">Total Game Matches</span>
                <span className="font-bold text-emerald-400">104 Matches total</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
