/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio, Zap } from 'lucide-react';

// Create global audio triggers using standard vanilla JS to be called from anywhere
interface GlobalWorldCupAudio {
  playCrowd: () => void;
  playSwoosh: () => void;
  playCheer: () => void;
  playClick: () => void;
  toggleMute: (muteState: boolean) => void;
}

declare global {
  interface Window {
    wcAudio?: GlobalWorldCupAudio;
  }
}

export default function AudioEngine() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Audio Nodes
  const crowdGainRef = useRef<GainNode | null>(null);
  const crowdOscRef = useRef<BiquadFilterNode | null>(null);

  // Initialize and start Crowd Hum synthetically using noise nodes
  const initAudio = () => {
    if (audioCtxRef.current) return;
    
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // 1. STADIUM CROWD HUM GENERATOR (Synthesized Brown Noise + Bandpass filters)
      const bufferSize = ctx.sampleRate * 2; // 2 seconds
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brown noise filter approximation
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5; // boost gain slightly
      }

      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;
      noiseNode.loop = true;

      // Filter crowd sounds to feel distant and spacious
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 350;

      // Ambient gain node
      const crowdGain = ctx.createGain();
      crowdGain.gain.value = 0.04; // Gentle background level

      noiseNode.connect(lowpass);
      lowpass.connect(crowdGain);
      crowdGain.connect(ctx.destination);

      noiseNode.start();
      crowdGainRef.current = crowdGain;
      
      // Save global hooks to trigger effects from other modules
      window.wcAudio = {
        playCrowd: () => {
          if (!audioCtxRef.current || ctx.state === 'suspended') return;
          if (crowdGainRef.current) {
            crowdGainRef.current.gain.setTargetAtTime(0.08, ctx.currentTime, 1.5);
          }
        },
        playSwoosh: () => {
          if (!audioCtxRef.current || ctx.state === 'suspended') return;
          
          // Spotlight/Swoosh sweep
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gainNode = ctx.createGain();
          
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(30, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 1.2);
          
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(100, ctx.currentTime);
          filter.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 1.2);
          
          gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
          gainNode.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.4);
          gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
          
          osc.connect(filter);
          filter.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          osc.start();
          osc.stop(ctx.currentTime + 1.6);
        },
        playCheer: () => {
          if (!audioCtxRef.current || ctx.state === 'suspended') return;

          // Goal cheer synthesize (burst of white/brown noise surge + high whistles)
          const cheerGain = ctx.createGain();
          cheerGain.gain.setValueAtTime(0.001, ctx.currentTime);
          cheerGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.3);
          cheerGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.0);

          // Crowd roar noise source
          const roarSource = ctx.createBufferSource();
          roarSource.buffer = buffer;
          roarSource.connect(cheerGain);

          // Multi-resonance filters for chanting harmony
          const chantFilter = ctx.createBiquadFilter();
          chantFilter.type = 'bandpass';
          chantFilter.frequency.value = 220;
          chantFilter.Q.value = 3.0;

          // Connect
          roarSource.connect(chantFilter);
          chantFilter.connect(cheerGain);
          cheerGain.connect(ctx.destination);

          // Whistle sound
          const whistle = ctx.createOscillator();
          const whistleGain = ctx.createGain();
          whistle.type = 'sine';
          whistle.frequency.setValueAtTime(1800, ctx.currentTime);
          whistle.frequency.setValueAtTime(1820, ctx.currentTime + 0.05);
          whistle.frequency.setValueAtTime(1780, ctx.currentTime + 0.1);
          whistle.frequency.setValueAtTime(1800, ctx.currentTime + 0.15);
          
          whistleGain.gain.setValueAtTime(0.001, ctx.currentTime);
          whistleGain.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 0.05);
          whistleGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

          whistle.connect(whistleGain);
          whistleGain.connect(ctx.destination);

          roarSource.start();
          whistle.start();
          whistle.stop(ctx.currentTime + 0.65);
        },
        playClick: () => {
          if (!audioCtxRef.current || ctx.state === 'suspended') return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1200, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.08);
          gain.gain.setValueAtTime(0.012, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        },
        toggleMute: (muteState: boolean) => {
          if (crowdGainRef.current && audioCtxRef.current) {
            crowdGainRef.current.gain.setTargetAtTime(muteState ? 0.0 : 0.04, audioCtxRef.current.currentTime, 0.5);
          }
        }
      };

      setIsPlaying(true);
    } catch (e) {
      console.warn('Web Audio has failed to initialize context due to browser locks', e);
    }
  };

  const handleToggle = () => {
    if (!audioCtxRef.current) {
      initAudio();
      return;
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
      setIsPlaying(true);
      window.wcAudio?.toggleMute(false);
      window.wcAudio?.playClick();
    } else {
      audioCtxRef.current.suspend();
      setIsPlaying(false);
      window.wcAudio?.toggleMute(true);
    }
  };

  useEffect(() => {
    // Automatically register empty global triggers so components do not crash before activation
    if (!window.wcAudio) {
      window.wcAudio = {
        playCrowd: () => {},
        playSwoosh: () => {},
        playCheer: () => {},
        playClick: () => {},
        toggleMute: () => {}
      };
    }
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {isPlaying && (
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-black/60 border border-gold/20 rounded-full text-[10px] font-mono tracking-wider uppercase text-gold animate-pulse">
          <Radio className="w-3 h-3 text-emerald-500 animate-spin" />
          <span>Live Arena Ambient active</span>
        </div>
      )}
      <button
        id="audio-activation-btn"
        onClick={handleToggle}
        className={`group relative p-3.5 rounded-full border transition-all duration-500 flex items-center justify-center ${
          isPlaying 
            ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
            : 'bg-black/80 border-gold/20 text-gold hover:border-gold/60 shadow-[0_4px_12px_rgba(0,0,0,0.5)]'
        }`}
        title={isPlaying ? 'Mute Stadium Ambience' : 'Activate Cinematic Audio'}
      >
        <span className="absolute -inset-1 rounded-full bg-gold/10 opacity-0 group-hover:opacity-100 blur transition-all duration-300"></span>
        {isPlaying ? (
          <Volume2 className="w-5 h-5 relative z-10" />
        ) : (
          <VolumeX className="w-5 h-5 relative z-10 text-gray-400 group-hover:text-gold" />
        )}
      </button>
    </div>
  );
}
