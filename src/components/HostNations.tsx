/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, MapPin, Trophy, Landmark } from 'lucide-react';
import { HOST_NATIONS, STADIUMS } from '../data/tournamentData';
import { HostNation } from '../types';

// Let's list coordinates for glowing pins on SVG maps
const CITY_COORDINATES: { [key: string]: { x: number; y: number; name: string; stadium: string }[] } = {
  usa: [
    { x: 18, y: 55, name: 'Los Angeles (SoFi)', stadium: 'Los Angeles Stadium (SoFi Stadium)' },
    { x: 12, y: 44, name: 'San Francisco Bay Area (Levi\'s)', stadium: 'San Francisco Bay Area Stadium (Levi\'s Stadium)' },
    { x: 10, y: 22, name: 'Seattle (Lumen Field)', stadium: 'Seattle Stadium (Lumen Field)' },
    { x: 42, y: 61, name: 'Dallas (AT&T)', stadium: 'Dallas Stadium (AT&T Stadium)' },
    { x: 48, y: 68, name: 'Houston (NRG)', stadium: 'Houston Stadium (NRG Stadium)' },
    { x: 50, y: 38, name: 'Kansas City (Arrowhead)', stadium: 'Kansas City Stadium (Arrowhead Stadium)' },
    { x: 81, y: 56, name: 'Atlanta (Mercedes-Benz)', stadium: 'Atlanta Stadium (Mercedes-Benz Stadium)' },
    { x: 84, y: 78, name: 'Miami (Hard Rock)', stadium: 'Miami Stadium (Hard Rock Stadium)' },
    { x: 85, y: 38, name: 'Philadelphia (Lincoln Financial)', stadium: 'Philadelphia Stadium (Lincoln Financial Field)' },
    { x: 88, y: 34, name: 'New York/NJ (MetLife)', stadium: 'New York New Jersey Stadium (MetLife Stadium)' },
    { x: 92, y: 28, name: 'Boston (Gillette)', stadium: 'Boston Stadium (Gillette Stadium)' },
  ],
  canada: [
    { x: 15, y: 78, name: 'Vancouver (BC Place)', stadium: 'Vancouver Stadium (BC Place)' },
    { x: 82, y: 88, name: 'Toronto (BMO Field)', stadium: 'Toronto Stadium (BMO Field)' }
  ],
  mexico: [
    { x: 50, y: 78, name: 'Mexico City (Azteca)', stadium: 'Estadio Azteca' },
    { x: 28, y: 68, name: 'Guadalajara (Akron)', stadium: 'Estadio de Guadalajara (Estadio Akron)' },
    { x: 44, y: 44, name: 'Monterrey (BBVA)', stadium: 'Estadio de Monterrey (Estadio BBVA)' }
  ]
};

export default function HostNations() {
  const [selectedNation, setSelectedNation] = useState<HostNation>(HOST_NATIONS[0]);
  const [activeCity, setActiveCity] = useState<{ name: string; stadium: string } | null>(
    CITY_COORDINATES[HOST_NATIONS[0].id][0]
  );

  const handleNationChange = (nation: HostNation) => {
    setSelectedNation(nation);
    const cities = CITY_COORDINATES[nation.id];
    setActiveCity(cities ? cities[0] : null);
    window.wcAudio?.playClick();
  };

  const handleCityHover = (city: { name: string; stadium: string }) => {
    setActiveCity(city);
    window.wcAudio?.playClick();
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 relative bg-black overflow-hidden" id="host-nations">
      {/* Background glowing rings */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-gold/30 rounded-full text-xs font-mono text-gold tracking-widest uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold animate-spin-slow" />
            Co-Hosting Triquetra
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-bold font-display tracking-tight text-white uppercase text-gradient bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-500"
          >
            THE UNITED CONTINENT
          </motion.h2>

          <p className="mt-4 text-center max-w-2xl mx-auto text-sm sm:text-base text-gray-400 font-sans tracking-wide leading-relaxed">
            For the first time in history, three sovereign superpowers unite to co-host 48 nations in a spectacular continent-spanning soccer feast.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-16 relative">
          {HOST_NATIONS.map((nation) => {
            const isSelected = selectedNation.id === nation.id;
            return (
              <button
                key={nation.id}
                onClick={() => handleNationChange(nation)}
                className={`group relative px-6 py-4 rounded-xl border text-sm font-sans font-semibold tracking-wider transition-all duration-500 flex items-center gap-3 overflow-hidden ${
                  isSelected
                    ? 'border-gold text-white shadow-[0_0_25px_rgba(212,175,55,0.15)] bg-zinc-950/90'
                    : 'border-white/10 text-gray-500 hover:text-white hover:border-white/30 bg-zinc-950/20'
                }`}
              >
                {/* Slanted shiny accent on hover */}
                <div className="absolute inset-0 w-[50%] h-full bg-white/5 skew-x-12 translate-x-[-120%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-out pointer-events-none" />
                <span className="text-xl sm:text-2xl">{nation.flagEmoji}</span>
                <span className="uppercase text-xs sm:text-sm tracking-widest">{nation.name}</span>
                {isSelected && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-gold to-transparent"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main facts card (col-span-5) */}
          <motion.div
            key={selectedNation.id + '_details'}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-zinc-950/60 border border-white/5 backdrop-blur-xl flex flex-col justify-between h-full min-h-[580px] shadow-[0_12px_40px_rgba(0,0,0,0.8)] relative overflow-hidden"
          >
            {/* Soft decorative glow colored specifically matching host nation branding */}
            <div className={`absolute top-0 right-0 w-[200px] h-[200px] bg-gradient-to-br from-transparent to-transparent pointer-events-none rounded-full blur-[80px] opacity-10`} />

            <div>
              {/* Slogan & Code */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-mono text-gold tracking-widest uppercase border border-gold/20 px-2 py-0.5 rounded">
                  {selectedNation.code} // OFFICIAL HOST
                </span>
                <span className="text-sm font-sans italic text-white/50">
                  "{selectedNation.slogan}"
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white uppercase mb-6">
                {selectedNation.name}
              </h3>
              
              <p className="text-sm text-gray-400 font-sans tracking-wide leading-relaxed mb-8">
                {selectedNation.historyText}
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-xs text-gray-500 font-mono block uppercase">Matches Host</span>
                  <span className="text-xl sm:text-2xl font-bold font-display text-white mt-1 block">
                    {selectedNation.matchesAllocated}
                  </span>
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-xs text-gray-500 font-mono block uppercase">Stadium Venues</span>
                  <span className="text-xl sm:text-2xl font-bold font-display text-white mt-1 block">
                    {selectedNation.stadiumsCount} Arenas
                  </span>
                </div>
              </div>

              {/* Cultural Showcase */}
              <div className="p-5 bg-gradient-to-r from-white/[0.01] to-transparent border-l-2 border-emerald-500 rounded-r-xl">
                <h4 className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-2">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  Cultural Heritage Spotlight
                </h4>
                <p className="text-xs text-gray-400 font-sans tracking-wide leading-relaxed">
                  {selectedNation.cultureDescription}
                </p>
              </div>
            </div>

            {/* Stadium Pin details on Map Interaction */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <span className="text-[10px] font-mono uppercase text-gray-500 tracking-wider block mb-2">
                Active City Hotspot Scan
              </span>
              <AnimatePresence mode="wait">
                {activeCity ? (
                  <motion.div
                    key={activeCity.name}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex items-center gap-3"
                  >
                    <div className="p-2 bg-gold/10 border border-gold/30 rounded-lg text-gold">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white font-sans">{activeCity.name}</div>
                      <div className="text-[10px] font-mono text-gold tracking-wider mt-0.5 uppercase">
                        Featured Arena: {activeCity.stadium}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-xs text-gray-500 italic">Hover map node pins to scan city statistics...</div>
                )}
              </AnimatePresence>
            </div>

          </motion.div>

          {/* Interactive Radar Vector Map (col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 bg-zinc-950/20 border border-white/5 rounded-3xl backdrop-blur-sm min-h-[520px] relative overflow-hidden group/map">
            
            {/* Tech grid overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

            <span className="absolute top-6 left-6 text-[10px] font-mono uppercase text-gray-500 tracking-wider">
              Interactive Spatial Radar System [026]
            </span>
            
            <AnimatePresence mode="wait">
              {/* Dynamic Map Component */}
              <motion.div
                key={selectedNation.id + '_map'}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-[500px] h-full flex items-center justify-center relative p-4"
              >
                {/* SVG Outline for Map */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-[320px] sm:h-[380px] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] fill-transparent stroke-white/10 stroke-1"
                >
                  <defs>
                    <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>

                  {/* Visual bounding radar target ring */}
                  <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.02)" strokeDasharray="4 6" />
                  <circle cx="50" cy="50" r="30" stroke="rgba(255,255,255,0.02)" strokeDasharray="3 3" />

                  {/* Draw illustrative path routes linking stadiums */}
                  {CITY_COORDINATES[selectedNation.id]?.map((city, idx, arr) => {
                    if (idx === arr.length - 1) return null;
                    const nextCity = arr[idx + 1];
                    return (
                      <line
                        key={'route-' + idx}
                        x1={city.x}
                        y1={city.y}
                        x2={nextCity.x}
                        y2={nextCity.y}
                        stroke="url(#routeGrad)"
                        strokeWidth="0.3"
                        strokeDasharray="1 2"
                        className="animate-[dash_10s_linear_infinite]"
                      />
                    );
                  })}

                  {/* Draw National Contour Shape - Simple Artistic Polygon Outline matching country */}
                  {selectedNation.id === 'usa' && (
                    <polygon
                      points="12,28 35,26 50,30 85,25 92,30 92,48 88,72 82,74 72,78 45,78 30,75 18,58 10,55 8,42"
                      className="fill-zinc-950/50 stroke-white/10 stroke-1 group-hover/map:stroke-gold/20 transition-all duration-700"
                    />
                  )}
                  {selectedNation.id === 'canada' && (
                    <polygon
                      points="10,20 28,15 48,10 75,5 90,15 95,30 82,45 84,65 78,72 75,85 18,75 14,50"
                      className="fill-zinc-950/50 stroke-white/10 stroke-1 group-hover/map:stroke-gold/20 transition-all duration-700"
                    />
                  )}
                  {selectedNation.id === 'mexico' && (
                    <polygon
                      points="15,40 28,45 42,32 58,40 75,55 84,70 88,85 75,85 64,88 50,80 34,70 28,62 18,52"
                      className="fill-zinc-950/50 stroke-white/10 stroke-1 group-hover/map:stroke-gold/20 transition-all duration-700"
                    />
                  )}

                  {/* Glow underlayer for active host */}
                  <rect x="5" y="5" width="90" height="90" fill="url(#mapGlow)" className="pointer-events-none" />
                </svg>

                {/* Draw HTML overlay points so tooltips work flawlessly with rich React triggers */}
                {CITY_COORDINATES[selectedNation.id]?.map((city, idx) => {
                  const isCityActive = activeCity?.name === city.name;
                  return (
                    <button
                      key={city.name}
                      onMouseEnter={() => handleCityHover(city)}
                      onClick={() => handleCityHover(city)}
                      style={{
                        position: 'absolute',
                        left: `${city.x}%`,
                        top: `${city.y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="group/pin z-20 focus:outline-none"
                    >
                      <span className="relative flex h-6 w-6 items-center justify-center">
                        {/* Dynamic radar scanning pulse ring around the active node */}
                        {isCityActive && (
                          <>
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/50 opacity-75"></span>
                            <span className="absolute inline-flex h-5 w-5 rounded-full bg-gold/20 border border-gold/40"></span>
                          </>
                        )}
                        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 transition-all duration-300 ${
                          isCityActive ? 'bg-gold scale-125' : 'bg-white/40 group-hover/pin:bg-white group-hover/pin:scale-110'
                        }`}></span>
                      </span>

                      {/* Tooltip */}
                      <span className="absolute pointer-events-none left-1/2 -bottom-8 -translate-x-1/2 bg-black border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono tracking-widest text-white whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity duration-300">
                        {city.name}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex gap-4 text-[10px] font-mono text-gray-500">
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span> Host Pin</span>
              <span className="flex items-center gap-1.5"><span className="w-4 h-0 border-t border-dashed border-gold/40"></span> Air Route</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
