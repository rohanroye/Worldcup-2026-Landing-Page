/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  MapPin, 
  Clock, 
  Sparkles, 
  ChevronDown, 
  Flame, 
  TrendingUp, 
  Play, 
  Share2, 
  ShieldCheck, 
  Star,
  Tv
} from 'lucide-react';

// Import sub-components
import AudioEngine from './components/AudioEngine';
import HostNations from './components/HostNations';
import StadiumShowcase from './components/StadiumShowcase';
import TeamsPlayers from './components/TeamsPlayers';
import TournamentFormat from './components/TournamentFormat';
import HistoricalLegacy from './components/HistoricalLegacy';
import FanExperience from './components/FanExperience';

// Import local asset images to resolve correctly in both Dev and Prod builds
import worldCupTrophy from './assets/images/world_cup_trophy_1780239288804.png';

// Import static databases
import { TIMELINE_EVENTS } from './data/tournamentData';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [introStep, setIntroStep] = useState(0); // 0 (blank), 1 (lights on), 2 (trophy reveal), 3 (text & countdown), 4 (loaded)
  const [pledged, setPledged] = useState(false);
  const [fanEmail, setFanEmail] = useState('');
  const kickoffDate = new Date('2026-06-11T20:00:00Z');
  const finalDate = new Date('2026-07-19T23:00:00Z');

  const [countdownLabel, setCountdownLabel] = useState('Days to Kickoff');
  const [countdownTime, setCountdownTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);

  // Time tracker for actual 2026 launch/final countdown
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      let target = kickoffDate;
      let label = 'Countdown to Kickoff';

      if (now >= kickoffDate && now < finalDate) {
        target = finalDate;
        label = 'Tournament Live // Final Countdown';
      } else if (now >= finalDate) {
        label = 'Tournament Completed';
      }

      setCountdownLabel(label);

      if (now >= finalDate) {
        setCountdownTime({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }

      const diff = target.getTime() - now.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setCountdownTime({ days, hours, mins, secs });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Netflix cinematic timing trigger
  const handleEnterArena = () => {
    setHasEntered(true);
    window.wcAudio?.playClick();
    
    // Step 1: Power on stadium floodlights (0.5s)
    setTimeout(() => {
      setIntroStep(1);
      window.wcAudio?.playSwoosh();
    }, 700);

    // Step 2: Trophy emerges from mist (1.8s)
    setTimeout(() => {
      setIntroStep(2);
      window.wcAudio?.playCrowd();
    }, 2000);

    // Step 3: Typography reveals & high-stakes countdown (3.5s)
    setTimeout(() => {
      setIntroStep(3);
      window.wcAudio?.playCheer();
    }, 3800);

    // Step 4: Full UI unlock (5.0s)
    setTimeout(() => {
      setIntroStep(4);
    }, 5500);
  };

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fanEmail) return;
    setPledged(true);
    window.wcAudio?.playCheer();
  };

  return (
    <div className="font-sans min-h-screen bg-black text-white relative overflow-hidden select-none">
      
      {/* 1. MASTER AMBIENT AUDIOPHONE CONTROLLER */}
      <AudioEngine />

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          
          /* PITCH BLACK INITIAL THEATRE GATES */
          <motion.div
            key="pre-entrance"
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-center"
          >
            {/* Ambient gold fog backing */}
            <div className="absolute w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="max-w-md relative z-10"
            >
              <Trophy className="w-16 h-16 text-gold mx-auto mb-6 animate-pulse" />
              <h1 className="text-xl sm:text-2xl font-bold font-display tracking-widest text-white uppercase mb-2">
                FIFA WORLD CUP 2026
              </h1>
              <p className="text-xs font-mono text-gold tracking-widest uppercase mb-10">
                Immersive Digital Showcase
              </p>
              
              <button
                onClick={handleEnterArena}
                className="group relative px-8 py-4 bg-zinc-950 border border-gold/40 text-xs font-mono tracking-widest uppercase text-white rounded-xl hover:border-gold hover:text-gold transition-all duration-500 shadow-[0_0_30px_rgba(212,175,55,0.1)] active:scale-95"
              >
                <span className="absolute -inset-1 rounded-xl bg-gold/15 opacity-0 group-hover:opacity-100 blur transition-all duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  <Play className="w-3.5 h-3.5 text-gold group-hover:scale-110 transition-transform" />
                  Enter The Arena
                </span>
              </button>
              
              <span className="text-[10px] font-mono text-gray-500 block mt-8">
                Recommended: Turn your Audio ON for a spectacular theatre experience
              </span>
            </motion.div>
          </motion.div>

        ) : (

          /* FULL AWWARDS LANDING PAGE AND CINEMATICS */
          <motion.div
            key="world-cup-showcase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative"
          >
            {/* FLOATING PARTICLES BACKGROUND ENGINE */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-[120vh]">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: `${Math.random() * 95}%`,
                    top: `${Math.random() * 90}%`,
                    width: `${Math.random() * 4 + 2}px`,
                    height: `${Math.random() * 4 + 2}px`,
                    animation: `float ${Math.random() * 6 + 6}s ease-in-out infinite`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                  className="bg-gold/40 rounded-full"
                />
              ))}
            </div>

            {/* HIGH-END INTERACTIVE NAVBAR */}
            <motion.header
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: introStep >= 4 ? 0 : -60, opacity: introStep >= 4 ? 1 : 0 }}
              transition={{ duration: 0.8 }}
              className="fixed top-0 left-0 right-0 z-40 bg-black/60 border-b border-white/5 backdrop-blur-md hidden md:block"
            >
              <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 focus:outline-none">
                  <Trophy className="w-5 h-5 text-gold" />
                  <span className="font-bold font-display tracking-widest text-xs uppercase text-white">
                    FIFA 2026 // SHOWCASE
                  </span>
                </a>

                {/* Sub Menu Links */}
                <nav className="flex items-center gap-6 font-sans text-xs font-semibold uppercase tracking-wider text-gray-400">
                  <a href="#overview" className="hover:text-gold transition-colors">Overview</a>
                  <a href="#host-nations" className="hover:text-gold transition-colors">Hosts</a>
                  <a href="#stadiums" className="hover:text-gold transition-colors">Stadiums</a>
                  <a href="#teams" className="hover:text-gold transition-colors">Teams</a>
                  <a href="#format" className="hover:text-gold transition-colors">Predictor</a>
                  <a href="#legacy" className="hover:text-gold transition-colors">Legacy</a>
                  <a href="#fan-experience" className="hover:text-gold transition-colors">Fan Hub</a>
                </nav>

                {/* Live stream badge */}
                <div className="flex items-center gap-2 bg-[#ff334415] border border-[#ff334450] px-3 py-1.5 rounded-full text-[9px] font-mono uppercase text-red-500 font-bold">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                  Transmission Online
                </div>
              </div>
            </motion.header>

            {/* SUB-SECTION A: EPIC HERO LANDING LAYER */}
            <section className="min-h-screen flex flex-col justify-between p-6 sm:p-12 relative z-10 bg-black" id="hero">
              
              {/* Floodlight Backlight (Triggered on step >= 1) */}
              <div className={`absolute inset-0 bg-radial-gradient from-gold/10 via-black to-black transition-opacity duration-2000 pointer-events-none ${
                introStep >= 1 ? 'opacity-100' : 'opacity-0'
              }`} />

              <div className="flex-1 flex flex-col justify-center items-center text-center relative max-w-5xl mx-auto">
                
                {/* 1. TROPHY GRADUAL EMERGE (Triggered on step >= 2) */}
                <div className="h-[280px] sm:h-[350px] flex items-center justify-center relative mb-8">
                  <AnimatePresence>
                    {introStep >= 2 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.3, y: 100 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-[180px] sm:w-[240px] aspect-[1/1.5]"
                      >
                        {/* Radial glory shine background behind trophy */}
                        <div className="absolute inset-[-50px] bg-gradient-to-t from-gold/20 to-transparent rounded-full blur-[80px]" />
                        
                        <img
                          src={worldCupTrophy}
                          alt="FIFA World Cup Trophy 2026"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain filter drop-shadow-[0_0_35px_rgba(212,175,55,0.45)]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 2. WORLD CLASS BLOCKBUSTERS HEADLINE (Triggered on step >= 3) */}
                <AnimatePresence>
                  {introStep >= 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.2 }}
                      className="space-y-4"
                    >
                      <span className="text-xs font-mono text-gold tracking-widest uppercase block">
                        United States • Canada • Mexico // June 11 - July 19, 2026
                      </span>
                      
                      <h1 className="text-5xl sm:text-8xl font-black font-display tracking-tight text-white uppercase text-gradient bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500 leading-none">
                        FIFA WORLD CUP 2026
                      </h1>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 3. DYNAMIC COUNTDOWN UNIT */}
                <AnimatePresence>
                  {introStep >= 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                      className="mt-12"
                    >
                      <div className="text-[10px] font-mono text-gold tracking-widest uppercase mb-4 animate-pulse flex items-center justify-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping"></span>
                        {countdownLabel}
                      </div>
                      <div className="flex gap-4 sm:gap-6 justify-center">
                        <div className="p-3 sm:px-6 bg-[#090909]/80 border border-white/5 rounded-2xl min-w-[70px] sm:min-w-[90px] backdrop-blur-md">
                          <span className="text-2xl sm:text-4xl font-bold font-display text-white">{countdownTime.days}</span>
                          <span className="text-[9px] font-mono text-gray-500 uppercase block mt-1">Days</span>
                        </div>
                        <div className="p-3 sm:px-6 bg-[#090909]/80 border border-white/5 rounded-2xl min-w-[70px] sm:min-w-[90px] backdrop-blur-md">
                          <span className="text-2xl sm:text-4xl font-bold font-display text-white">{countdownTime.hours}</span>
                          <span className="text-[9px] font-mono text-gray-500 uppercase block mt-1">Hrs</span>
                        </div>
                        <div className="p-3 sm:px-6 bg-[#090909]/80 border border-white/5 rounded-2xl min-w-[70px] sm:min-w-[90px] backdrop-blur-md">
                          <span className="text-2xl sm:text-4xl font-bold font-display text-white">{countdownTime.mins}</span>
                          <span className="text-[9px] font-mono text-gray-500 uppercase block mt-1">Mins</span>
                        </div>
                        <div className="p-3 sm:px-6 bg-[#090909]/80 border border-white/5 rounded-2xl min-w-[70px] sm:min-w-[90px] backdrop-blur-md">
                          <span className="text-2xl sm:text-4xl font-bold font-display text-gold animate-pulse">{countdownTime.secs}</span>
                          <span className="text-[9px] font-mono text-gray-500 uppercase block mt-1">Secs</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Down CTA anchor */}
              <div className="flex justify-center pt-8 z-10 w-full">
                <a
                  href="#overview"
                  className="flex flex-col items-center gap-1.5 focus:outline-none text-[10px] font-mono text-gray-500 hover:text-gold uppercase tracking-wider transition-colors duration-300"
                >
                  Scroll to enter narrative
                  <ChevronDown className="w-4 h-4 text-gold animate-bounce" />
                </a>
              </div>

            </section>

            {/* SECTIONS B: THE OVERVIEW EXPERIENCE TIMELINE */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950 relative overflow-hidden text-left" id="overview">
              <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[140px] pointer-events-none"></div>

              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                  
                  {/* Left stats counter text summary (col-span-4) */}
                  <div className="lg:col-span-5 space-y-8">
                    <div>
                      <span className="text-xs font-mono text-gold tracking-widest uppercase mb-3 block">
                        Historic Legacy // Expansion Blueprint
                      </span>
                      <h2 className="text-4xl sm:text-5xl font-bold font-display tracking-tight text-white uppercase col">
                        TOURNAMENT AT A GLANCE
                      </h2>
                      <p className="mt-4 text-sm text-gray-400 font-sans leading-relaxed">
                        The 23rd edition of the FIFA World Cup will be the grandest and most ambitious sporting project ever realized, redefining global cooperation and soccer spectacle.
                      </p>
                    </div>

                    {/* Numeric stats block */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-left">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider">Host nations</span>
                        <span className="text-2xl sm:text-3xl font-extrabold text-white mt-1 block">3</span>
                        <span className="text-[9px] font-mono text-gold block mt-0.5 uppercase">USA/CAN/MEX</span>
                      </div>
                      <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-left">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider">Contenders</span>
                        <span className="text-2xl sm:text-3xl font-extrabold text-white mt-1 block">48</span>
                        <span className="text-[9px] font-mono text-gold block mt-0.5 uppercase">New Expansion</span>
                      </div>
                      <div className="p-4 bg-black/40 border border-white/5 rounded-2xl text-left">
                        <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-wider">Venues</span>
                        <span className="text-2xl sm:text-3xl font-extrabold text-white mt-1 block">16</span>
                        <span className="text-[9px] font-mono text-gold block mt-0.5 uppercase">Global Arenas</span>
                      </div>
                    </div>

                    {/* Quick highlight banner */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-gold/10 to-transparent border-l-2 border-gold flex items-center gap-4">
                      <div className="p-2.5 bg-black rounded-lg text-gold shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white uppercase">Kickoff scheduled date</div>
                        <div className="text-[11px] font-mono text-gold mt-0.5 uppercase">June 11, 2026 - Estadio Azteca opening ceremony</div>
                      </div>
                    </div>
                  </div>

                  {/* High quality interactive timeline cards (col-span-8) */}
                  <div className="lg:col-span-7 p-8 rounded-3xl bg-black border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
                    <span className="absolute top-6 left-6 text-[10px] font-mono uppercase text-gray-500 tracking-wider">
                      Official Chronology Milestone Scheduler
                    </span>

                    <div className="mt-8 flex gap-3 overflow-x-auto pb-4 border-b border-white/5 max-w-full">
                      {TIMELINE_EVENTS.map((evt, index) => {
                        const isActive = activeTimelineIdx === index;
                        return (
                          <button
                            key={evt.id}
                            onClick={() => {
                              setActiveTimelineIdx(index);
                              window.wcAudio?.playClick();
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider shrink-0 transition-all border ${
                              isActive
                                ? 'bg-gold border-gold text-black font-bold'
                                : 'bg-[#0a0a0a] border-white/5 text-gray-500 hover:text-white'
                            }`}
                          >
                            {evt.phase}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-8 text-left h-[220px] flex flex-col justify-between">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={TIMELINE_EVENTS[activeTimelineIdx].id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.5 }}
                        >
                          <div className="text-xs font-mono text-gold uppercase tracking-wider mb-2">
                            {TIMELINE_EVENTS[activeTimelineIdx].date} // PHASE SCHEDULE
                          </div>
                          
                          <h3 className="text-2xl sm:text-3xl font-bold font-display text-white uppercase mt-1 leading-tight">
                            {TIMELINE_EVENTS[activeTimelineIdx].title}
                          </h3>

                          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-sans tracking-wide leading-relaxed">
                            {TIMELINE_EVENTS[activeTimelineIdx].description}
                          </p>

                          <div className="mt-6 flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full w-fit uppercase">
                            <Flame className="w-3.5 h-3.5" />
                            <span>Highlight: {TIMELINE_EVENTS[activeTimelineIdx].highlight}</span>
                          </div>

                        </motion.div>
                      </AnimatePresence>
                    </div>

                  </div>

                </div>
              </div>
            </section>

            {/* SECTIONS C: HOST NATIONS EXPERIMENT */}
            <HostNations />

            {/* SECTIONS D: STADIUM CORONATIONS */}
            <StadiumShowcase />

            {/* SECTIONS E: TEAMS PARTICIPATING */}
            <TeamsPlayers />

            {/* SECTIONS F: KNOCKOUT MATCHES BRACKET */}
            <TournamentFormat />

            {/* SECTIONS G: RETRO ARCHIVE REVELRIES */}
            <HistoricalLegacy />

            {/* SECTIONS H: FAN EXPERIENCE HUB */}
            <FanExperience />

            {/* SECTIONS I: EPIC FINAL CTA BLOCKBUSTER */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden text-center" id="signup">
              
              {/* Golden neon sunset light effect */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-t from-gold/15 to-transparent rounded-t-full blur-[100px] pointer-events-none" />

              <div className="max-w-3xl mx-auto relative z-10">
                
                {/* Visual fading rotating trophy */}
                <div className="h-44 w-44 mx-auto mb-10 relative flex items-center justify-center p-1 bg-[#101010] border border-gold/20 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.2)] animate-[pulse_3s_ease-in-out_infinite]">
                  <img
                    src={worldCupTrophy}
                    alt="Core FIFA gold"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(212,175,55,0.3)] select-none"
                  />
                </div>

                <span className="text-xs font-mono text-gold tracking-widest uppercase mb-4 block">
                  The Final countdown has commenced
                </span>

                <h2 className="text-5xl sm:text-7xl font-black font-display tracking-tight text-white uppercase leading-none mb-6">
                  THE WORLD WILL WATCH
                </h2>

                <p className="max-w-lg mx-auto text-sm text-gray-400 font-sans tracking-wide leading-relaxed mb-10">
                  Secure your spot in history. Pledge your national loyalty to receive localized custom updates, digital tickets calendars access, and priority seat reserves notifications.
                </p>

                {pledged ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 bg-gold text-black rounded-2xl border border-gold-glow max-w-md mx-auto relative overflow-hidden shadow-[0_0_25px_rgba(212,175,55,0.3)]"
                  >
                    <div className="absolute top-[-30px] right-[-30px] w-[100px] h-[100px] bg-white/20 rounded-full blur-xl pointer-events-none" />
                    
                    <div className="font-display font-black text-xl tracking-tight uppercase">LOYALTY ESTABLISHED // OK</div>
                    <p className="text-xs font-sans mt-2 font-medium">
                      You are now listed officially under the 2026 Fan Registrar. Get prepared. We will reach out on your fan address.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handlePledgeSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto items-stretch">
                    <input
                      type="email"
                      required
                      placeholder="Enter active fan address (email)"
                      value={fanEmail}
                      onChange={(e) => setFanEmail(e.target.value)}
                      className="flex-1 px-5 py-4 bg-[#0a0a0a]/90 hover:bg-black border border-white/10 hover:border-white/30 text-xs font-mono rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold tracking-widest uppercase"
                    />
                    <button
                      type="submit"
                      className="group relative px-6 py-4 bg-gold hover:bg-white text-black hover:text-black border border-gold font-sans font-extrabold text-xs tracking-widest uppercase rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] cursor-pointer"
                    >
                      Establish Pledge
                    </button>
                  </form>
                )}

              </div>

              {/* Broadcast footer status bar */}
              <div className="mt-28 border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono text-gray-500 gap-6">
                <div>
                  <span>© 2026 FIFA WORLD CUP DIGITAL CHRONICLE SHOWCASE • PUBLIC LICENSE</span>
                </div>
                
                <div className="flex gap-4 uppercase select-none">
                  <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> SYNC READY [026]</span>
                  <span className="opacity-30">•</span>
                  <span>USA CAN MEX CO-OP</span>
                </div>
              </div>

            </section>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
