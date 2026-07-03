/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_POLL } from '../data/tournamentData';
import { MapPin, Users, HeartHandshake, Vote, Smile, HelpCircle } from 'lucide-react';

interface FanHubCity {
  id: string;
  name: string;
  country: string;
  x: number; // SVG coordinates percent
  y: number;
  fanBase: string; // Registered fans
  cheerDecibel: string;
  vibeText: string;
}

const FAN_HUBS: FanHubCity[] = [
  { id: 'fh-1', name: 'Buenos Aires', country: 'Argentina', x: 30, y: 82, fanBase: '4.8M', cheerDecibel: '122 dB', vibeText: 'Relentless street drumming, flares, and continuous chants.' },
  { id: 'fh-2', name: 'London', country: 'United Kingdom', x: 48, y: 32, fanBase: '3.2M', cheerDecibel: '108 dB', vibeText: 'Packed local pubs on corners singing historical themes.' },
  { id: 'fh-3', name: 'Tokyo', country: 'Japan', x: 88, y: 44, fanBase: '2.5M', cheerDecibel: '102 dB', vibeText: 'Neat, extremely coordinated visual synchronicity in public crossings.' },
  { id: 'fh-4', name: 'Johannesburg', country: 'South Africa', x: 58, y: 76, fanBase: '1.9M', cheerDecibel: '114 dB', vibeText: 'Colorful carnival parades featuring trumpet fanfares.' },
  { id: 'fh-5', name: 'Sydney', country: 'Australia', x: 92, y: 82, fanBase: '1.4M', cheerDecibel: '98 dB', vibeText: 'Beachfront screens packed with cold morning streamers.' },
  { id: 'fh-6', name: 'Paris', country: 'France', x: 51, y: 36, fanBase: '2.9M', cheerDecibel: '112 dB', vibeText: 'Elegant plaza displays glowing with golden flares.' }
];

export default function FanExperience() {
  const [activeHub, setActiveHub] = useState<FanHubCity>(FAN_HUBS[0]);
  const [poll, setPoll] = useState(INITIAL_POLL);
  const [votedId, setVotedId] = useState<string | null>(null);

  const handleHubSelect = (hub: FanHubCity) => {
    setActiveHub(hub);
    window.wcAudio?.playClick();
    window.wcAudio?.playCheer();
  };

  const handleVote = (optionId: string) => {
    if (votedId) return; // Only allow one vote
    
    setVotedId(optionId);
    window.wcAudio?.playCheer(); // whistle/goal audio

    // Update state vote numbers
    setPoll((prev) => {
      const updatedOptions = prev.options.map((opt) => {
        if (opt.id === optionId) {
          return { ...opt, votes: opt.votes + 1 };
        }
        return opt;
      });
      return { ...prev, options: updatedOptions };
    });
  };

  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-[#030303] relative overflow-hidden" id="fan-experience">
      
      {/* Visual neon light glows */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold tracking-widest uppercase mb-3 block">
            The Global Stadium // Fan Unity
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-white uppercase text-gradient bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500">
            FAN HYPER-HUB
          </h2>
          <p className="mt-4 text-sm text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            The World Cup is not just 11 on the pitch; it’s billions singing in unison. Connect with our global fan zone hubs and make your voice count.
          </p>
        </div>

        {/* DOUBLE COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          
          {/* COLUMN 1: RADAR GLOBAL FAN ZONE HUB MAP (col-span-7) */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-zinc-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between text-left">
            
            <div>
              <span className="text-[10px] font-mono uppercase text-gray-500 tracking-wider">
                Live Global Fan Telemetry Sensors
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white mt-2 uppercase">
                WORLDWIDE CHEERING NETWORK
              </h3>
              <p className="mt-3 text-xs text-gray-400 font-sans tracking-wide">
                Tap and trigger localized stadium atmosphere noise cues at our primary fan zone intersections. Hear their virtual crowd feedback instantly!
              </p>
            </div>

            {/* Glowing Map SVG Interactive Overlay */}
            <div className="my-8 relative w-full h-[240px] sm:h-[300px] border border-white/5 rounded-2xl bg-zinc-950/20 flex items-center justify-center p-4 overflow-hidden group/map">
              {/* Tech radar grid backing */}
              <div className="absolute inset-0 bg-[#ffd70002] bg-[radial-gradient(#ffd70005_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

              <svg
                viewBox="0 0 100 100"
                className="w-full h-full stroke-white/5 opacity-40 fill-transparent pointer-events-none stroke-[0.5]"
              >
                {/* Draw very simple decorative continents curves for premium look */}
                {/* North/South America */}
                <path d="M 12 18 Q 15 28 8 36 Q 16 52 28 62 L 32 78 Q 28 88 32 94 Q 38 88 34 78 Q 42 58 35 48 Z" />
                {/* Eurasia/Africa */}
                <path d="M 45 10 Q 56,15 65 18 T 88,14 Q 92 28 88 44 Q 68,48 58,45 T 48,58 Q 50,68 55,78 T 62,88 Q 55,85 52,78 T 46,55 Z" />
                {/* Australia */}
                <path d="M 80,72 Q 88,72 92,78 T 82,88 Z" />
              </svg>

              {/* Pins layers */}
              {FAN_HUBS.map((hub) => {
                const isActive = hub.id === activeHub.id;
                return (
                  <button
                    key={hub.id}
                    onClick={() => handleHubSelect(hub)}
                    style={{
                      position: 'absolute',
                      left: `${hub.x}%`,
                      top: `${hub.y}%`,
                    }}
                    className="group focus:outline-none -translate-x-1/2 -translate-y-1/2"
                  >
                    <span className="relative flex h-8 w-8 items-center justify-center">
                      {isActive && (
                        <>
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/40 opacity-75"></span>
                          <span className="absolute inline-flex h-6 w-6 rounded-full bg-emerald-500/15 border border-emerald-500/40"></span>
                        </>
                      )}
                      
                      <span className={`relative inline-flex rounded-full px-1.5 py-0.5 text-[7px] font-mono font-bold transition-all ${
                        isActive 
                          ? 'bg-emerald-500 text-black scale-110 shadow-[0_0_12px_rgba(16,185,129,0.4)]' 
                          : 'bg-zinc-900 border border-white/20 text-white group-hover:bg-white group-hover:text-black'
                      }`}>
                        {hub.name.slice(0, 3).toUpperCase()}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Fan details panel */}
            <div className="pt-6 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="text-[10px] font-mono text-gray-500 block uppercase">Active Zone</span>
                <span className="text-sm font-bold font-display text-white mt-1 block uppercase">
                  {activeHub.name}, {activeHub.country}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 block uppercase">Pre-registered Fans</span>
                <span className="text-sm font-bold font-display text-gold mt-1 block uppercase">
                  {activeHub.fanBase} Registered
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 block uppercase">Peak Sound Level</span>
                <span className="text-sm font-bold font-display text-emerald-400 mt-1 block uppercase">
                  {activeHub.cheerDecibel} Peak intensity
                </span>
              </div>
            </div>

            {/* Quote details */}
            <p className="mt-4 text-[11px] text-gray-400 italic bg-white/[0.01] border-l border-emerald-500/40 p-3 rounded-r-lg">
              "{activeHub.vibeText}"
            </p>

          </div>

          {/* COLUMN 2: INTERACTIVE FAN PARTICIPATION POLL (col-span-5) */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-[#090909] border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between text-left">
            
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-gold uppercase mb-3">
                <Vote className="w-4 h-4 text-gold animate-bounce" />
                <span>Global Poll Panel</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white uppercase mb-2">
                FAN DECISION ZONE
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-sans mb-8">
                Submit your prediction. Where will you watch the epic match unfold? Your vote alters the global fan statistics instantly.
              </p>
            </div>

            {/* Poll controls */}
            <div className="space-y-4">
              {poll.options.map((opt) => {
                const votesCount = opt.votes;
                const percent = totalVotes > 0 ? Math.round((votesCount / totalVotes) * 100) : 0;
                const isSelectedOption = votedId === opt.id;
                
                return (
                  <button
                    key={opt.id}
                    disabled={votedId !== null}
                    onClick={() => handleVote(opt.id)}
                    className={`w-full p-4 rounded-xl border text-left block relative transition-all duration-300 overflow-hidden ${
                      votedId 
                        ? 'border-white/5 cursor-default bg-zinc-950/20' 
                        : 'border-white/10 hover:border-gold bg-[#0e0e0e] hover:bg-black/80'
                    }`}
                  >
                    {/* Visual metric percentage progression fill */}
                    {votedId && (
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="absolute top-0 bottom-0 left-0 bg-white/[0.02] border-r border-white/5 pointer-events-none"
                      />
                    )}

                    <div className="flex items-center justify-between relative z-10 font-sans">
                      <div className="flex items-center gap-3">
                        {votedId ? (
                          <span className="text-xs font-mono font-bold text-gray-400">
                            {percent}%
                          </span>
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full border border-gray-400 block" />
                        )}
                        <span className={`text-xs ${isSelectedOption ? 'text-gold font-bold' : 'text-white'}`}>
                          {opt.text}
                        </span>
                      </div>

                      {votedId && (
                        <span className="text-[9px] font-mono text-gray-500">
                          {votesCount.toLocaleString()} votes
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Poll Status bar */}
            <div className="mt-8 pt-6 border-t border-white/5 text-center">
              {votedId ? (
                <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest flex items-center justify-center gap-2">
                  <Smile className="w-4 h-4" />
                  <span>Vote registered successfully! Thank you.</span>
                </div>
              ) : (
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest flex items-center justify-center gap-2">
                  <HelpCircle className="w-4 h-4 text-gold" />
                  <span>Awaiting inputs // {totalVotes.toLocaleString()} votes registered</span>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
