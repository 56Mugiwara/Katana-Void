<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>KATANA VOID // 3D Cyber Spleef Royale</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;600;700&display=swap" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <style>
        * {
            box-sizing: border-box;
            user-select: none;
            -webkit-user-select: none;
        }
        body, html {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background-color: #03040a;
            font-family: 'Rajdhani', sans-serif;
            color: #ffffff;
        }
        #game-container {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
        }
        canvas {
            display: block;
            width: 100%;
            height: 100%;
        }
        .font-orbitron {
            font-family: 'Orbitron', sans-serif;
        }
        .neon-cyan {
            text-shadow: 0 0 10px rgba(0, 243, 255, 0.85), 0 0 24px rgba(0, 243, 255, 0.45);
        }
        .neon-gold {
            text-shadow: 0 0 10px rgba(255, 200, 0, 0.85), 0 0 24px rgba(255, 200, 0, 0.5);
        }
        .neon-pink {
            text-shadow: 0 0 10px rgba(255, 0, 128, 0.85), 0 0 24px rgba(255, 0, 128, 0.5);
        }
        .glass-panel {
            background: rgba(7, 10, 24, 0.74);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1px solid rgba(0, 243, 255, 0.25);
            box-shadow: 0 10px 35px rgba(0, 0, 0, 0.65), inset 0 0 16px rgba(0, 243, 255, 0.08);
        }
        .cyber-btn {
            background: linear-gradient(135deg, #00f3ff 0%, #7c3aed 50%, #ff007f 100%);
            background-size: 200% 200%;
            transition: all 0.22s ease;
            box-shadow: 0 0 25px rgba(0, 243, 255, 0.5), 0 0 40px rgba(255, 0, 127, 0.35);
            animation: gradShift 4s ease infinite;
            cursor: pointer;
        }
        .cyber-btn:hover {
            transform: translateY(-2px) scale(1.02);
            box-shadow: 0 0 35px rgba(0, 243, 255, 0.85), 0 0 55px rgba(255, 0, 127, 0.65);
        }
        @keyframes gradShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        #screen-vignette {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 4;
            transition: box-shadow 0.2s ease, background-color 0.2s ease;
        }
        #screen-vignette.hit {
            box-shadow: inset 0 0 120px rgba(255, 0, 110, 0.75);
        }
        #screen-vignette.powerup {
            box-shadow: inset 0 0 90px rgba(0, 243, 255, 0.45);
        }
        /* Katana Crosshair Reticle */
        #reticle {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 10;
        }
        /* Floating 3D-to-2D Bot Nameplates & Callouts */
        #world-labels {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 6;
            overflow: hidden;
        }
        .bot-tag {
            position: absolute;
            transform: translate(-50%, -100%);
            font-family: 'Orbitron', sans-serif;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.08em;
            padding: 2px 6px;
            border-radius: 6px;
            background: rgba(5, 8, 20, 0.72);
            border: 1px solid rgba(255, 255, 255, 0.22);
            white-space: nowrap;
        }
        .popup-text {
            position: absolute;
            font-family: 'Orbitron', sans-serif;
            font-weight: 900;
            transform: translate(-50%, -50%);
            animation: floatUp 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            white-space: nowrap;
        }
        @keyframes floatUp {
            0% { opacity: 1; transform: translate(-50%, -50%) scale(0.75); }
            30% { opacity: 1; transform: translate(-50%, -100%) scale(1.15); }
            100% { opacity: 0; transform: translate(-50%, -185%) scale(0.95); }
        }
        .kill-feed-item {
            animation: slideInRight 0.25s ease-out;
        }
        @keyframes slideInRight {
            from { opacity: 0; transform: translateX(24px); }
            to { opacity: 1; transform: translateX(0); }
        }
    </style>
</head>
<body>
    <div id="game-container"></div>
    <div id="screen-vignette"></div>
    <div id="world-labels"></div>

    <!-- Katana Precision Crosshair -->
    <div id="reticle">
        <svg width="64" height="64" viewBox="0 0 64 64">
            <line x1="16" y1="32" x2="25" y2="32" stroke="#00f3ff" stroke-width="2" stroke-linecap="round"/>
            <line x1="39" y1="32" x2="48" y2="32" stroke="#00f3ff" stroke-width="2" stroke-linecap="round"/>
            <circle cx="32" cy="32" r="2.2" fill="#ffffff"/>
            <path d="M 24 22 Q 32 16 40 22" fill="none" stroke="rgba(0, 243, 255, 0.55)" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M 24 42 Q 32 48 40 42" fill="none" stroke="rgba(255, 0, 127, 0.55)" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
    </div>

    <!-- HUD Layer -->
    <div id="hud" class="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 sm:p-6">
        <!-- Top Row -->
        <div class="flex items-start justify-between gap-3">
            <!-- Left: Battle Royale Alive Counter & KOs -->
            <div class="glass-panel rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 flex items-center gap-4">
                <div>
                    <div class="text-[11px] uppercase tracking-widest text-cyan-300/80 font-bold">Alive</div>
                    <div id="hud-alive" class="font-orbitron text-2xl sm:text-3xl font-black text-white neon-cyan">15 / 15</div>
                </div>
                <div class="h-8 w-px bg-cyan-400/25"></div>
                <div>
                    <div class="text-[11px] uppercase tracking-widest text-pink-300/80 font-bold">Your KOs</div>
                    <div id="hud-kills" class="font-orbitron text-xl sm:text-2xl font-bold text-pink-400 neon-pink">0</div>
                </div>
                <div class="hidden md:block h-8 w-px bg-cyan-400/25"></div>
                <div class="hidden md:block">
                    <div class="text-[11px] uppercase tracking-widest text-amber-300/80 font-bold">Deck</div>
                    <div id="hud-deck" class="font-orbitron text-lg font-bold text-amber-300">TOP</div>
                </div>
            </div>

            <!-- Center: Active Power-Up Timer Banner & Callouts -->
            <div class="flex flex-col items-center gap-2 max-w-xs sm:max-w-md w-full">
                <div id="center-callout" class="font-orbitron text-base sm:text-xl font-black tracking-widest uppercase text-cyan-300 neon-cyan opacity-0 transition-all duration-200 transform scale-90 text-center">
                    TITAN CLEAVE!
                </div>
                <div id="powerup-hud" class="hidden glass-panel rounded-xl px-4 py-2 w-full border border-amber-400/50">
                    <div class="flex justify-between items-center text-xs font-orbitron font-bold mb-1">
                        <span id="powerup-name" class="text-amber-300">TITAN CLEAVE</span>
                        <span id="powerup-time" class="text-white">8.0s</span>
                    </div>
                    <div class="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                        <div id="powerup-bar" class="h-full bg-gradient-to-r from-cyan-400 to-amber-400 transition-all duration-75" style="width: 100%"></div>
                    </div>
                </div>
            </div>

            <!-- Right: Elimination Feed & Mute Button -->
            <div class="flex items-start gap-2.5 pointer-events-auto">
                <div id="kill-feed" class="hidden sm:flex flex-col items-end gap-1.5 max-w-[260px] pointer-events-none"></div>
                <button id="mute-btn" aria-label="Toggle Sound" class="glass-panel rounded-2xl p-3 text-cyan-300 hover:text-white hover:border-cyan-400 transition cursor-pointer">
                    <svg id="icon-sound-on" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"/>
                    </svg>
                    <svg id="icon-sound-off" class="w-6 h-6 hidden text-pink-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6"/>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Bottom Row: Shockwave Cleave & Shadow Dash Cooldowns -->
        <div class="flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3">
            <!-- Shockwave Cleave [R-Click / Q] -->
            <div class="glass-panel rounded-2xl p-3 sm:px-5 sm:py-3.5 w-full sm:w-64">
                <div class="flex justify-between items-center mb-1.5">
                    <span class="text-xs uppercase tracking-widest text-amber-300 font-bold">Shockwave Cleave [R-Click / Q]</span>
                    <span id="hud-cleave-text" class="font-orbitron text-xs font-bold text-amber-300">READY</span>
                </div>
                <div class="w-full h-2.5 bg-slate-950/90 rounded-full overflow-hidden border border-amber-500/30 p-0.5">
                    <div id="hud-cleave-bar" class="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-75" style="width: 100%"></div>
                </div>
            </div>

            <!-- Controls Pill -->
            <div class="hidden lg:flex glass-panel rounded-full px-5 py-2 text-xs tracking-wider text-cyan-100/90 gap-4">
                <span><strong class="text-cyan-300">L-CLICK / E</strong> Katana Slash</span>
                <span class="text-pink-400">•</span>
                <span><strong class="text-amber-300">R-CLICK / Q</strong> Shatter Cleave</span>
                <span class="text-pink-400">•</span>
                <span><strong class="text-fuchsia-300">SHIFT</strong> Shadow Dash</span>
                <span class="text-pink-400">•</span>
                <span><strong class="text-emerald-300">SPACE</strong> Jump</span>
            </div>

            <!-- Shadow Dash [SHIFT] -->
            <div class="glass-panel rounded-2xl p-3 sm:px-5 sm:py-3.5 w-full sm:w-64">
                <div class="flex justify-between items-center mb-1.5">
                    <span class="text-xs uppercase tracking-widest text-cyan-300 font-bold">Shadow Dash [SHIFT]</span>
                    <span id="hud-dash-text" class="font-orbitron text-xs font-bold text-cyan-300">READY</span>
                </div>
                <div class="w-full h-2.5 bg-slate-950/90 rounded-full overflow-hidden border border-cyan-500/30 p-0.5">
                    <div id="hud-dash-bar" class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 transition-all duration-75" style="width: 100%"></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Start / Pause Overlay -->
    <div id="start-overlay" class="fixed inset-0 z-20 flex items-center justify-center p-4 bg-slate-950/78 backdrop-blur-md">
        <div class="glass-panel rounded-3xl p-6 sm:p-9 max-w-2xl w-full text-center border-2 border-cyan-400/40">
            <div class="text-xs sm:text-sm font-orbitron tracking-[0.35em] text-pink-400 uppercase mb-1.5 font-bold">15-Samurai Free-For-All Spleef</div>
            <h1 class="font-orbitron text-4xl sm:text-6xl font-black tracking-tight text-white neon-cyan mb-3 leading-none">
                KATANA <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-amber-300 to-pink-500">VOID</span>
            </h1>
            <p id="start-subtitle" class="text-cyan-100/85 text-base sm:text-lg mb-5 max-w-xl mx-auto leading-relaxed">
                Battle 14 rival cyber-samurai across a massive <strong>3-tier hexagonal arena</strong>. Slice the floor beneath your enemies, knock them off the edges, and be the last warrior above the void!
            </p>

            <!-- Power-Ups Legend -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6 text-left text-xs">
                <div class="bg-cyan-950/40 rounded-xl p-3 border border-cyan-400/40">
                    <div class="font-orbitron font-bold text-cyan-300 mb-0.5">JET-WINGS</div>
                    <div class="text-white/75">Mid-air Double Jump + rapid Dash cooldown</div>
                </div>
                <div class="bg-amber-950/40 rounded-xl p-3 border border-amber-400/40">
                    <div class="font-orbitron font-bold text-amber-300 mb-0.5">TITAN CLEAVE</div>
                    <div class="text-white/75">Massive arc slashes & huge floor craters</div>
                </div>
                <div class="bg-purple-950/40 rounded-xl p-3 border border-purple-400/40">
                    <div class="font-orbitron font-bold text-purple-300 mb-0.5">GRAV-ANCHOR</div>
                    <div class="text-white/75">Knockback immunity & repairs tiles underfoot</div>
                </div>
                <div class="bg-emerald-950/40 rounded-xl p-3 border border-emerald-400/40">
                    <div class="font-orbitron font-bold text-emerald-300 mb-0.5">OVERDRIVE</div>
                    <div class="text-white/75">Hyper sprint speed & ultra-fast blade swings</div>
                </div>
            </div>

            <button id="start-btn" class="cyber-btn w-full py-4 rounded-2xl font-orbitron text-xl sm:text-2xl font-black tracking-widest text-white uppercase">
                DROP INTO ARENA
            </button>
            <div class="mt-3 text-xs text-cyan-300/75 tracking-wider uppercase">
                WASD Move • Space Jump • L-Click Slash • R-Click Cleave • Shift Dash
            </div>
        </div>
    </div>

    <!-- End Match Overlay -->
    <div id="gameover-overlay" class="fixed inset-0 z-20 hidden items-center justify-center p-4 bg-slate-950/82 backdrop-blur-md">
        <div class="glass-panel rounded-3xl p-6 sm:p-10 max-w-md w-full text-center border-2 border-cyan-400/50">
            <div id="end-badge" class="inline-block px-4 py-1 rounded-full bg-pink-500/20 border border-pink-400 text-pink-300 font-orbitron text-xs font-bold tracking-widest uppercase mb-3">
                VOID ELIMINATION
            </div>
            <h2 id="end-title" class="font-orbitron text-3xl sm:text-5xl font-black text-pink-400 neon-pink mb-2">
                RING OUT!
            </h2>
            <p id="end-desc" class="text-cyan-100/75 text-sm sm:text-base mb-6">You fell into the digital abyss.</p>

            <div class="grid grid-cols-3 gap-2.5 mb-7">
                <div class="bg-black/45 rounded-2xl p-3.5 border border-cyan-400/25">
                    <div class="text-[11px] uppercase tracking-widest text-cyan-300/80 mb-1">Place</div>
                    <div id="final-place" class="font-orbitron text-xl sm:text-2xl font-black text-white">#4</div>
                </div>
                <div class="bg-black/45 rounded-2xl p-3.5 border border-pink-400/25">
                    <div class="text-[11px] uppercase tracking-widest text-pink-300/80 mb-1">Your KOs</div>
                    <div id="final-kills" class="font-orbitron text-xl sm:text-2xl font-black text-pink-400 neon-pink">0</div>
                </div>
                <div class="bg-black/45 rounded-2xl p-3.5 border border-amber-400/25">
                    <div class="text-[11px] uppercase tracking-widest text-amber-300/80 mb-1">Tiles Cut</div>
                    <div id="final-tiles" class="font-orbitron text-xl sm:text-2xl font-black text-amber-300 neon-gold">0</div>
                </div>
            </div>

            <button id="restart-btn" class="cyber-btn w-full py-4 rounded-2xl font-orbitron text-lg sm:text-xl font-black tracking-widest text-white uppercase">
                PLAY AGAIN
            </button>
        </div>
    </div>

    <script>
        /**
         * KATANA VOID - 3D Cyber Spleef Battle Royale
         * Single-file Three.js + Web Audio API Implementation
         */

        // ==========================================
        // 1. PROCEDURAL WEB AUDIO SYNTHESIZER
        // ==========================================
        class KatanaAudio {
            constructor() {
                this.ctx = null;
                this.muted = false;
                this.ready = false;
            }

            init() {
                if (this.ready) return;
                try {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                    this.ready = true;
                } catch (e) {
                    console.warn('Web Audio unavailable:', e);
                }
            }

            resume() {
                if (this.ctx && this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            }

            playSlash(isTitan = false) {
                if (!this.ready || this.muted) return;
                const now = this.ctx.currentTime;

                // Filtered noise whoosh + metallic harmonic sing
                const dur = isTitan ? 0.34 : 0.2;
                const bufSize = Math.floor(this.ctx.sampleRate * dur);
                const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
                const data = buf.getChannelData(0);
                for (let i = 0; i < bufSize; i++) {
                    data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufSize) * Math.PI);
                }
                const noise = this.ctx.createBufferSource();
                noise.buffer = buf;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(isTitan ? 900 : 1400, now);
                filter.frequency.exponentialRampToValueAtTime(320, now + dur);
                filter.Q.value = 2.2;

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(isTitan ? 0.32 : 0.2, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                noise.start(now);

                // Blade ring tone
                const osc = this.ctx.createOscillator();
                const oscGain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(isTitan ? 620 : 880, now);
                osc.frequency.exponentialRampToValueAtTime(240, now + dur);
                oscGain.gain.setValueAtTime(0.11, now);
                oscGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
                osc.connect(oscGain);
                oscGain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + dur);
            }

            playCleaveSlam() {
                if (!this.ready || this.muted) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(260, now);
                osc.frequency.exponentialRampToValueAtTime(42, now + 0.48);

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(1600, now);
                filter.frequency.exponentialRampToValueAtTime(120, now + 0.48);

                gain.gain.setValueAtTime(0.32, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

                osc.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.52);
            }

            playBladeHit() {
                if (!this.ready || this.muted) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(1250, now);
                osc.frequency.exponentialRampToValueAtTime(340, now + 0.16);
                gain.gain.setValueAtTime(0.24, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.19);
            }

            playTileCrack() {
                if (!this.ready || this.muted) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'square';
                osc.frequency.setValueAtTime(480 + Math.random() * 180, now);
                osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
                gain.gain.setValueAtTime(0.07, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.11);
            }

            playPowerUp() {
                if (!this.ready || this.muted) return;
                const now = this.ctx.currentTime;
                const notes = [523.25, 659.25, 783.99, 1046.5];
                notes.forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, now + i * 0.055);
                    gain.gain.setValueAtTime(0.15, now + i * 0.055);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.24);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now + i * 0.055);
                    osc.stop(now + i * 0.055 + 0.25);
                });
            }

            playDash() {
                if (!this.ready || this.muted) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(220, now);
                osc.frequency.exponentialRampToValueAtTime(640, now + 0.17);
                gain.gain.setValueAtTime(0.14, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.19);
            }

            playElimination(isPlayerKill = false) {
                if (!this.ready || this.muted) return;
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(isPlayerKill ? 190 : 120, now);
                osc.frequency.exponentialRampToValueAtTime(38, now + 0.55);
                gain.gain.setValueAtTime(isPlayerKill ? 0.3 : 0.14, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.6);
            }
        }

        const audio = new KatanaAudio();

        // ==========================================
        // 2. ARENA & GAMEPLAY CONFIGURATION
        // ==========================================
        const ARENA = {
            HEX_RADIUS: 2.35,      // Radius of each hexagonal floor tile
            TIER_CONFIGS: [
                { name: 'TOP', y: 24, ringRadius: 10, color: 0x00f3ff, border: 0x38bdf8 },
                { name: 'MID', y: 12, ringRadius: 12, color: 0xa855f7, border: 0xc084fc },
                { name: 'LOW', y: 0,  ringRadius: 14, color: 0xff007f, border: 0xf472b6 }
            ],
            VOID_Y: -14,
            EYE_HEIGHT: 2.1,
            BOT_COUNT: 14,
            MOVE_SPEED: 16.5,
            GRAVITY: -34,
            JUMP_VEL: 14.5,
            DASH_SPEED: 44,
            DASH_DURATION: 0.2,
            DASH_COOLDOWN: 2.0,
            CLEAVE_COOLDOWN: 4.5,
            MAX_POWERUPS: 8
        };

        const POWERUP_TYPES = {
            JET_WINGS: {
                id: 'JET_WINGS',
                name: 'JET-WINGS // DOUBLE JUMP',
                color: 0x00f3ff,
                hexStr: '#00f3ff',
                duration: 12.0
            },
            TITAN_CLEAVE: {
                id: 'TITAN_CLEAVE',
                name: 'TITAN CLEAVE // MEGA ARC',
                color: 0xffb703,
                hexStr: '#ffb703',
                duration: 11.0
            },
            GRAV_ANCHOR: {
                id: 'GRAV_ANCHOR',
                name: 'GRAV-ANCHOR // IRON & REPAIR',
                color: 0xc084fc,
                hexStr: '#c084fc',
                duration: 12.0
            },
            OVERDRIVE: {
                id: 'OVERDRIVE',
                name: 'OVERDRIVE // HYPER BLADE',
                color: 0x10b981,
                hexStr: '#10b981',
                duration: 11.0
            }
        };

        const BOT_ROSTER = [
            { name: 'KAI-7', color: 0xff2a85 },
            { name: 'VEX-2', color: 0xf59e0b },
            { name: 'RYU-X', color: 0x10b981 },
            { name: 'ZERO-9', color: 0x38bdf8 },
            { name: 'NYX-4', color: 0xa855f7 },
            { name: 'SORA-1', color: 0xf43f5e },
            { name: 'KAGE-8', color: 0xeab308 },
            { name: 'ZEN-5', color: 0x14b8a6 },
            { name: 'AXE-3', color: 0xf97316 },
            { name: 'JIN-6', color: 0x8b5cf6 },
            { name: 'NOVA-0', color: 0xec4899 },
            { name: 'RONIN-X', color: 0x06b6d4 },
            { name: 'SHADE-2', color: 0x84cc16 },
            { name: 'BLITZ-9', color: 0xef4444 }
        ];

        const STATE = {
            mode: 'START', // START, PAUSED, PLAYING, GAMEOVER
            aliveCount: 15,
            playerKills: 0,
            tilesSliced: 0,
            // Player physics
            pos: new THREE.Vector3(0, 24 + ARENA.EYE_HEIGHT, 0),
            vel: new THREE.Vector3(0, 0, 0),
            yaw: 0,
            pitch: 0,
            isGrounded: true,
            jumpsRemaining: 1,
            // Combat & Katana animation
            slashCooldown: 0,
            cleaveCooldown: 0,
            dashTimer: 0,
            dashCooldown: 0,
            dashDir: new THREE.Vector3(),
            swingTimer: 0,
            swingDuration: 0.24,
            swingType: 'SLASH', // SLASH or CLEAVE
            swingDir: 1,
            lastDamagedBy: null,
            lastDamagedTimer: 0,
            // Active Power-Up
            activePowerup: null,
            powerupTimer: 0,
            powerupMax: 1,
            // Camera shake
            shakeTime: 0,
            shakeAmp: 0
        };

        // ==========================================
        // 3. THREE.JS SCENE, KATANA VIEWMODEL & HEX ARENA
        // ==========================================
        let scene, camera, renderer;
        let katanaGroup, bladeMesh, bladeAuraMesh, guardMesh;
        let hexTiles = [];       // All hexagonal floor tiles across 3 tiers
        let energyWaves = [];    // Flying katana energy slashes
        let bots = [];           // 14 AI Samurai Bots
        let powerups = [];       // Floating power-up crystals
        let particles = [];      // Spark & shatter bursts
        let powerupSpawnTimer = 2.0;

        const sharedGeo = {};
        const sharedMat = {};

        function initThree() {
            const container = document.getElementById('game-container');

            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x03040a);
            scene.fog = new THREE.FogExp2(0x050714, 0.0055);

            camera = new THREE.PerspectiveCamera(76, window.innerWidth / window.innerHeight, 0.1, 320);
            camera.rotation.order = 'YXZ';
            scene.add(camera);

            renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.2;
            container.appendChild(renderer.domElement);

            buildSharedAssets();
            setupLighting();
            buildVoidBackdrop();
            buildHexArena();
            buildFirstPersonKatana();

            window.addEventListener('resize', onResize);
        }

        function buildSharedAssets() {
            // Hexagonal prism tile geometry
            sharedGeo.hexTile = new THREE.CylinderGeometry(ARENA.HEX_RADIUS * 0.94, ARENA.HEX_RADIUS * 0.9, 0.55, 6);
            sharedGeo.hexEdges = new THREE.EdgesGeometry(sharedGeo.hexTile);
            sharedGeo.shard = new THREE.TetrahedronGeometry(0.32, 0);
            sharedGeo.crystal = new THREE.OctahedronGeometry(0.85, 0);

            sharedMat.crackedTile = new THREE.MeshStandardMaterial({
                color: 0x3b0712,
                emissive: 0xff2a55,
                emissiveIntensity: 0.9,
                roughness: 0.3,
                metalness: 0.7
            });
            sharedMat.crackedEdge = new THREE.LineBasicMaterial({ color: 0xff99aa });
        }

        function setupLighting() {
            const hemi = new THREE.HemisphereLight(0x38bdf8, 0x1e1b4b, 0.95);
            scene.add(hemi);

            const dir = new THREE.DirectionalLight(0xe0f2fe, 1.15);
            dir.position.set(25, 65, 30);
            scene.add(dir);

            // Upward glow from the digital void abyss below
            const voidLight = new THREE.PointLight(0xff007f, 2.2, 95);
            voidLight.position.set(0, -10, 0);
            scene.add(voidLight);
        }

        function buildVoidBackdrop() {
            // Glowing digital grid floor far below in the abyss
            const voidGrid = new THREE.GridHelper(240, 48, 0xff007f, 0x1e1b4b);
            voidGrid.position.y = ARENA.VOID_Y - 2;
            scene.add(voidGrid);

            // Vertical neon data pillars surrounding the arena in the distance
            const pillarGeo = new THREE.BoxGeometry(0.6, 140, 0.6);
            for (let i = 0; i < 16; i++) {
                const ang = (i / 16) * Math.PI * 2;
                const dist = 78;
                const mat = new THREE.MeshBasicMaterial({
                    color: i % 2 === 0 ? 0x00f3ff : 0xff007f,
                    transparent: true,
                    opacity: 0.25
                });
                const p = new THREE.Mesh(pillarGeo, mat);
                p.position.set(Math.cos(ang) * dist, 15, Math.sin(ang) * dist);
                scene.add(p);
            }

            // Starfield
            const starCount = 1200;
            const starGeo = new THREE.BufferGeometry();
            const pos = new Float32Array(starCount * 3);
            for (let i = 0; i < starCount; i++) {
                const ang = Math.random() * Math.PI * 2;
                const r = 65 + Math.random() * 140;
                pos[i * 3] = Math.cos(ang) * r;
                pos[i * 3 + 1] = -25 + Math.random() * 130;
                pos[i * 3 + 2] = Math.sin(ang) * r;
            }
            starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.7, fog: false })));
        }

        function buildHexArena() {
            // Clear existing tiles if rebuilding
            hexTiles.forEach(t => scene.remove(t.group));
            hexTiles = [];

            const r = ARENA.HEX_RADIUS;
            const hexW = Math.sqrt(3) * r;
            const hexH = 1.5 * r;

            ARENA.TIER_CONFIGS.forEach((tier, tierIdx) => {
                const baseMat = new THREE.MeshStandardMaterial({
                    color: 0x0a0f26,
                    emissive: tier.color,
                    emissiveIntensity: 0.22,
                    roughness: 0.22,
                    metalness: 0.82
                });
                const edgeMat = new THREE.LineBasicMaterial({ color: tier.border });

                const N = tier.ringRadius;
                for (let q = -N; q <= N; q++) {
                    const r1 = Math.max(-N, -q - N);
                    const r2 = Math.min(N, -q + N);
                    for (let s = r1; s <= r2; s++) {
                        // Leave strategic central light-well shafts on Top and Mid tiers for dynamic multi-level drops!
                        const distFromCenter = (Math.abs(q) + Math.abs(q + s) + Math.abs(s)) / 2;
                        if (tierIdx === 0 && distFromCenter <= 1) continue;
                        if (tierIdx === 1 && distFromCenter === 0) continue;

                        const x = hexW * (q + s * 0.5);
                        const z = hexH * s;

                        const group = new THREE.Group();
                        const mesh = new THREE.Mesh(sharedGeo.hexTile, baseMat);
                        const edges = new THREE.LineSegments(sharedGeo.hexEdges, edgeMat);
                        group.add(mesh, edges);
                        group.position.set(x, tier.y, z);
                        scene.add(group);

                        hexTiles.push({
                            group,
                            mesh,
                            edges,
                            baseMat,
                            edgeMat,
                            x,
                            y: tier.y,
                            baseY: tier.y,
                            z,
                            tierIdx,
                            state: 'SOLID', // SOLID, CRACKED, FALLING, GONE
                            timer: 0,
                            fallVel: 0,
                            rotVel: (Math.random() - 0.5) * 3
                        });
                    }
                }
            });
        }

        function buildFirstPersonKatana() {
            katanaGroup = new THREE.Group();
            // Positioned on the right side in classic first-person melee stance
            katanaGroup.position.set(0.56, -0.44, -0.78);
            katanaGroup.rotation.set(0.18, -0.25, 0.22);

            // Cybernetic Hilt / Tsuka
            const hiltGeo = new THREE.CylinderGeometry(0.032, 0.036, 0.42, 8);
            const hiltMat = new THREE.MeshStandardMaterial({
                color: 0x0f172a,
                emissive: 0x38bdf8,
                emissiveIntensity: 0.25,
                metalness: 0.9,
                roughness: 0.2
            });
            const hilt = new THREE.Mesh(hiltGeo, hiltMat);
            hilt.position.set(0, -0.22, 0);
            katanaGroup.add(hilt);

            // Hexagonal Neon Tsuba (Handguard)
            const guardGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.025, 6);
            const guardMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
            guardMesh = new THREE.Mesh(guardGeo, guardMat);
            guardMesh.position.set(0, 0, 0);
            katanaGroup.add(guardMesh);

            // Sleek Glowing Plasma Katana Blade
            const bladeGeo = new THREE.BoxGeometry(0.022, 1.38, 0.068);
            const bladeMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
            bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);
            bladeMesh.position.set(0, 0.7, 0);
            katanaGroup.add(bladeMesh);

            // Outer Neon Energy Sheath Aura
            const auraGeo = new THREE.BoxGeometry(0.042, 1.42, 0.095);
            const auraMat = new THREE.MeshBasicMaterial({
                color: 0x00f3ff,
                transparent: true,
                opacity: 0.48
            });
            bladeAuraMesh = new THREE.Mesh(auraGeo, auraMat);
            bladeAuraMesh.position.set(0, 0.7, 0);
            katanaGroup.add(bladeAuraMesh);

            camera.add(katanaGroup);
        }

        // ==========================================
        // 4. SPLEEF TILE DAMAGE, REPAIR & ENERGY WAVES
        // ==========================================
        function damageTile(tile, instantDrop = false, creditPlayer = false) {
            if (tile.state === 'GONE' || tile.state === 'FALLING') return;

            if (instantDrop || tile.state === 'CRACKED') {
                tile.state = 'FALLING';
                tile.fallVel = -4.0;
                tile.mesh.material = sharedMat.crackedTile;
                tile.edges.material = sharedMat.crackedEdge;
                if (creditPlayer) STATE.tilesSliced++;
            } else if (tile.state === 'SOLID') {
                tile.state = 'CRACKED';
                tile.timer = 0.72; // Shakes & glows crimson for 0.72s before dropping!
                tile.mesh.material = sharedMat.crackedTile;
                tile.edges.material = sharedMat.crackedEdge;
                if (creditPlayer) STATE.tilesSliced++;
            }
        }

        function repairTile(tile) {
            if (tile.state === 'CRACKED') {
                tile.state = 'SOLID';
                tile.timer = 0;
                tile.group.position.set(tile.x, tile.baseY, tile.z);
                tile.mesh.material = tile.baseMat;
                tile.edges.material = tile.edgeMat;
            }
        }

        function damageTilesInRadius(cx, cy, cz, radius, instantDrop = false, creditPlayer = false) {
            let hitAny = false;
            const rSq = radius * radius;
            for (let i = 0; i < hexTiles.length; i++) {
                const t = hexTiles[i];
                if (t.state === 'GONE' || t.state === 'FALLING') continue;
                if (Math.abs(t.y - cy) > 3.2) continue;

                const dx = t.x - cx;
                const dz = t.z - cz;
                if (dx * dx + dz * dz <= rSq) {
                    damageTile(t, instantDrop, creditPlayer);
                    hitAny = true;
                }
            }
            if (hitAny && creditPlayer) audio.playTileCrack();
        }

        function spawnEnergyWave(origin, dir, ownerId, isTitan = false, isCleave = false) {
            const width = isCleave ? 5.6 : (isTitan ? 4.8 : 2.9);
            const color = isCleave ? 0xffb703 : (isTitan ? 0xffb703 : (ownerId === 'PLAYER' ? 0x00f3ff : 0xff2a85));

            // Curved crescent energy slash mesh
            const arcGeo = new THREE.TorusGeometry(width * 0.5, isCleave ? 0.22 : 0.13, 6, 20, Math.PI * 0.85);
            arcGeo.rotateX(Math.PI / 2);
            arcGeo.rotateY(-Math.PI * 0.425);

            const mat = new THREE.MeshBasicMaterial({
                color: color,
                transparent: true,
                opacity: 0.92
            });
            const mesh = new THREE.Mesh(arcGeo, mat);
            mesh.position.copy(origin);
            mesh.lookAt(origin.clone().add(dir));
            scene.add(mesh);

            energyWaves.push({
                mesh,
                dir: dir.clone().normalize(),
                ownerId,
                speed: isCleave ? 38 : 44,
                life: isCleave ? 0.52 : (isTitan ? 0.46 : 0.34),
                maxLife: isCleave ? 0.52 : (isTitan ? 0.46 : 0.34),
                radius: width * 0.55,
                knockback: isCleave ? 34 : (isTitan ? 29 : 21),
                instantDrop: isCleave || isTitan,
                hitTargets: new Set()
            });
        }

        // ==========================================
        // 5. PLAYER COMBAT ACTIONS (SLASH, CLEAVE, DASH)
        // ==========================================
        function performPlayerSlash() {
            if (STATE.slashCooldown > 0) return;
            const isOverdrive = STATE.activePowerup === 'OVERDRIVE';
            const isTitan = STATE.activePowerup === 'TITAN_CLEAVE';

            STATE.slashCooldown = isOverdrive ? 0.18 : 0.34;
            STATE.swingTimer = isOverdrive ? 0.16 : 0.24;
            STATE.swingDuration = STATE.swingTimer;
            STATE.swingType = 'SLASH';
            STATE.swingDir *= -1;

            audio.playSlash(isTitan);

            const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
            const origin = camera.position.clone().addScaledVector(forward, 1.6).add(new THREE.Vector3(0, -0.25, 0));

            spawnEnergyWave(origin, forward, 'PLAYER', isTitan, false);

            // Also slice tiles directly beneath the swing arc in front of player
            const floorTarget = STATE.pos.clone().addScaledVector(forward, 3.4);
            damageTilesInRadius(floorTarget.x, STATE.pos.y - ARENA.EYE_HEIGHT, floorTarget.z, isTitan ? 4.4 : 2.7, isTitan, true);
        }

        function performShockwaveCleave() {
            if (STATE.cleaveCooldown > 0) return;
            const isTitan = STATE.activePowerup === 'TITAN_CLEAVE';

            STATE.cleaveCooldown = ARENA.CLEAVE_COOLDOWN;
            STATE.swingTimer = 0.34;
            STATE.swingDuration = 0.34;
            STATE.swingType = 'CLEAVE';

            audio.playCleaveSlam();
            triggerShake(0.45, 0.25);

            const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
            const horizForward = new THREE.Vector3(forward.x, 0, forward.z).normalize();
            const origin = camera.position.clone().addScaledVector(forward, 1.8).add(new THREE.Vector3(0, -0.35, 0));

            // Launch wide Shockwave Cleave arc
            spawnEnergyWave(origin, forward, 'PLAYER', true, true);

            // Shatter a large cluster of tiles directly ahead of the player!
            const slamCenter = STATE.pos.clone().addScaledVector(horizForward, 5.2);
            const shatterRadius = isTitan ? 7.8 : 5.6;
            damageTilesInRadius(slamCenter.x, STATE.pos.y - ARENA.EYE_HEIGHT, slamCenter.z, shatterRadius, true, true);
            spawnBurst(slamCenter.x, STATE.pos.y - ARENA.EYE_HEIGHT + 0.4, slamCenter.z, 0xffb703, 24);
        }

        function performShadowDash() {
            if (STATE.dashCooldown > 0 || STATE.dashTimer > 0) return;
            const hasJetWings = STATE.activePowerup === 'JET_WINGS';

            const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), STATE.yaw);
            const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), STATE.yaw);

            const wish = new THREE.Vector3();
            if (keys.w) wish.add(forward);
            if (keys.s) wish.sub(forward);
            if (keys.d) wish.add(right);
            if (keys.a) wish.sub(right);
            if (wish.lengthSq() > 0) wish.normalize();
            else wish.copy(forward);

            STATE.dashDir.copy(wish);
            STATE.dashTimer = ARENA.DASH_DURATION;
            STATE.dashCooldown = hasJetWings ? 0.85 : ARENA.DASH_COOLDOWN;
            audio.playDash();
        }

        // ==========================================
        // 6. 14 AI CYBER-SAMURAI BOTS (FREE-FOR-ALL)
        // ==========================================
        function spawnAllBots() {
            // Clean up old labels & meshes
            bots.forEach(b => {
                scene.remove(b.mesh);
                if (b.labelEl && b.labelEl.parentNode) b.labelEl.parentNode.removeChild(b.labelEl);
            });
            bots = [];

            const labelsLayer = document.getElementById('world-labels');

            BOT_ROSTER.forEach((cfg, idx) => {
                // Distribute bots across Top and Middle decks so action starts immediately everywhere!
                const startTier = idx < 10 ? ARENA.TIER_CONFIGS[0] : ARENA.TIER_CONFIGS[1];
                const angle = (idx / BOT_ROSTER.length) * Math.PI * 2;
                const dist = 12 + (idx % 4) * 4.5;
                const bx = Math.cos(angle) * dist;
                const bz = Math.sin(angle) * dist;

                const group = new THREE.Group();

                // Cyber-Samurai Armor Torso
                const bodyMat = new THREE.MeshStandardMaterial({
                    color: 0x0f172a,
                    emissive: cfg.color,
                    emissiveIntensity: 0.45,
                    metalness: 0.85,
                    roughness: 0.2
                });
                const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.42, 1.5, 6), bodyMat);
                torso.position.y = 1.05;

                // Samurai Kabuto Helmet + Glowing Neon Visor
                const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), bodyMat);
                head.position.y = 2.08;

                const visorMat = new THREE.MeshBasicMaterial({ color: cfg.color });
                const visor = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.35), visorMat);
                visor.position.set(0, 2.08, 0.28);

                // Shoulder Pauldrons
                const pauldronGeo = new THREE.BoxGeometry(0.35, 0.28, 0.45);
                const leftP = new THREE.Mesh(pauldronGeo, bodyMat);
                leftP.position.set(-0.68, 1.62, 0);
                const rightP = new THREE.Mesh(pauldronGeo, bodyMat);
                rightP.position.set(0.68, 1.62, 0);

                // Glowing Bot Katana
                const swordPivot = new THREE.Group();
                swordPivot.position.set(0.75, 1.35, 0.2);
                const botBlade = new THREE.Mesh(
                    new THREE.BoxGeometry(0.06, 1.45, 0.12),
                    new THREE.MeshBasicMaterial({ color: cfg.color })
                );
                botBlade.position.set(0, 0.65, 0.35);
                botBlade.rotation.x = 0.55;
                swordPivot.add(botBlade);

                group.add(torso, head, visor, leftP, rightP, swordPivot);
                group.position.set(bx, startTier.y + 0.3, bz);
                scene.add(group);

                // Floating 3D-to-2D Nameplate
                const tag = document.createElement('div');
                tag.className = 'bot-tag';
                tag.style.color = `#${cfg.color.toString(16).padStart(6, '0')}`;
                tag.style.borderColor = `#${cfg.color.toString(16).padStart(6, '0')}66`;
                tag.textContent = cfg.name;
                labelsLayer.appendChild(tag);

                bots.push({
                    id: cfg.name,
                    name: cfg.name,
                    color: cfg.color,
                    mesh: group,
                    swordPivot,
                    labelEl: tag,
                    pos: new THREE.Vector3(bx, startTier.y + 0.3, bz),
                    vel: new THREE.Vector3(0, 0, 0),
                    isGrounded: true,
                    slashCooldown: 0.6 + Math.random() * 1.2,
                    swingTimer: 0,
                    aiTimer: Math.random() * 0.5,
                    targetEntity: null,
                    wanderAngle: Math.random() * Math.PI * 2,
                    lastHitBy: null,
                    lastHitTimer: 0,
                    alive: true
                });
            });
        }

        function findNearestSafeTile(x, y, z, maxSearchRadius = 18) {
            let bestTile = null;
            let bestDistSq = maxSearchRadius * maxSearchRadius;
            for (let i = 0; i < hexTiles.length; i++) {
                const t = hexTiles[i];
                if (t.state !== 'SOLID') continue;
                if (Math.abs(t.y - y) > 2.5) continue;
                const dSq = (t.x - x) * (t.x - x) + (t.z - z) * (t.z - z);
                if (dSq < bestDistSq) {
                    bestDistSq = dSq;
                    bestTile = t;
                }
            }
            return bestTile;
        }

        function hasSolidGroundAt(x, y, z) {
            const rCheck = ARENA.HEX_RADIUS * 1.05;
            const rSq = rCheck * rCheck;
            for (let i = 0; i < hexTiles.length; i++) {
                const t = hexTiles[i];
                if (t.state === 'GONE' || t.state === 'FALLING') continue;
                if (Math.abs(t.y - y) > 1.8) continue;
                const dx = t.x - x;
                const dz = t.z - z;
                if (dx * dx + dz * dz <= rSq) return true;
            }
            return false;
        }

        function updateBots(dt) {
            for (let i = bots.length - 1; i >= 0; i--) {
                const b = bots[i];
                if (!b.alive) continue;

                if (b.slashCooldown > 0) b.slashCooldown -= dt;
                if (b.lastHitTimer > 0) {
                    b.lastHitTimer -= dt;
                    if (b.lastHitTimer <= 0) b.lastHitBy = null;
                }

                // Animate bot katana swing
                if (b.swingTimer > 0) {
                    b.swingTimer -= dt;
                    b.swordPivot.rotation.x = 1.4;
                } else {
                    b.swordPivot.rotation.x = THREE.MathUtils.lerp(b.swordPivot.rotation.x, 0, dt * 12);
                }

                // AI Target Selection: Pick nearest rival (either another bot OR the player!)
                b.aiTimer -= dt;
                if (b.aiTimer <= 0) {
                    b.aiTimer = 0.35 + Math.random() * 0.25;
                    let closestDist = 36;
                    let chosen = null;

                    // Consider Player
                    if (STATE.mode === 'PLAYING' && Math.abs(STATE.pos.y - ARENA.EYE_HEIGHT - b.pos.y) < 5) {
                        const dPlayer = b.pos.distanceTo(new THREE.Vector3(STATE.pos.x, b.pos.y, STATE.pos.z));
                        if (dPlayer < closestDist) {
                            closestDist = dPlayer;
                            chosen = { type: 'PLAYER', pos: STATE.pos };
                        }
                    }

                    // Consider Other Bots (Free-For-All!)
                    for (let j = 0; j < bots.length; j++) {
                        if (i === j || !bots[j].alive) continue;
                        const other = bots[j];
                        if (Math.abs(other.pos.y - b.pos.y) > 5) continue;
                        const dBot = b.pos.distanceTo(other.pos);
                        if (dBot < closestDist) {
                            closestDist = dBot;
                            chosen = { type: 'BOT', bot: other, pos: other.pos };
                        }
                    }

                    b.targetEntity = chosen;
                    b.wanderAngle += (Math.random() - 0.5) * 1.4;
                }

                // Compute desired movement vector with Spleef Hole-Avoidance!
                const moveDir = new THREE.Vector3();
                const onSolid = hasSolidGroundAt(b.pos.x, b.pos.y, b.pos.z);

                if (!onSolid && b.isGrounded) {
                    // Panic! Seek nearest solid hex tile immediately!
                    const safe = findNearestSafeTile(b.pos.x, b.pos.y, b.pos.z, 22);
                    if (safe) {
                        moveDir.set(safe.x - b.pos.x, 0, safe.z - b.pos.z).normalize();
                        if (Math.random() < 0.15) {
                            b.vel.y = ARENA.JUMP_VEL * 0.92;
                            b.isGrounded = false;
                        }
                    }
                } else if (b.targetEntity) {
                    const toTarget = new THREE.Vector3(
                        b.targetEntity.pos.x - b.pos.x,
                        0,
                        b.targetEntity.pos.z - b.pos.z
                    );
                    const dist = toTarget.length() || 0.001;
                    toTarget.divideScalar(dist);

                    // Strafe slightly while approaching
                    const strafe = new THREE.Vector3(-toTarget.z, 0, toTarget.x).multiplyScalar(Math.sin(b.wanderAngle) * 0.45);
                    if (dist > 4.2) {
                        moveDir.copy(toTarget).add(strafe).normalize();
                    } else {
                        moveDir.copy(strafe).normalize();
                    }

                    // Look ahead 2.6 units: if there is a hole in front of the bot, jump over it!
                    const aheadX = b.pos.x + moveDir.x * 2.8;
                    const aheadZ = b.pos.z + moveDir.z * 2.8;
                    if (b.isGrounded && !hasSolidGroundAt(aheadX, b.pos.y, aheadZ)) {
                        const landingTile = findNearestSafeTile(aheadX + moveDir.x * 3.2, b.pos.y, aheadZ + moveDir.z * 3.2, 8);
                        if (landingTile) {
                            b.vel.y = ARENA.JUMP_VEL;
                            b.isGrounded = false;
                        } else {
                            // Turn back toward arena center if near outer edge!
                            moveDir.set(-b.pos.x, 0, -b.pos.z).normalize();
                        }
                    }

                    // Slash at rival OR slice floor tiles beneath them!
                    if (dist < 11.5 && b.slashCooldown <= 0) {
                        b.slashCooldown = 1.05 + Math.random() * 0.65;
                        b.swingTimer = 0.22;
                        const slashOrigin = b.pos.clone().add(new THREE.Vector3(0, 1.35, 0)).addScaledVector(toTarget, 1.2);
                        spawnEnergyWave(slashOrigin, toTarget, b.id, false, false);

                        // Also slice floor tiles near target!
                        const slicePos = b.pos.clone().addScaledVector(toTarget, Math.min(dist, 4.5));
                        damageTilesInRadius(slicePos.x, b.pos.y, slicePos.z, 2.5, false, false);
                    }
                } else {
                    // Patrol toward center
                    moveDir.set(-b.pos.x, 0, -b.pos.z).normalize();
                }

                // Apply horizontal velocity + gravity
                const botSpeed = 11.5;
                b.vel.x = THREE.MathUtils.lerp(b.vel.x, moveDir.x * botSpeed, Math.min(1, dt * 8));
                b.vel.z = THREE.MathUtils.lerp(b.vel.z, moveDir.z * botSpeed, Math.min(1, dt * 8));
                b.vel.y += ARENA.GRAVITY * dt;

                b.pos.addScaledVector(b.vel, dt);

                // Floor collision against all 3 hexagonal decks
                b.isGrounded = false;
                if (b.vel.y <= 0) {
                    for (let tIdx = 0; tIdx < hexTiles.length; tIdx++) {
                        const t = hexTiles[tIdx];
                        if (t.state === 'GONE' || t.state === 'FALLING') continue;
                        const topY = t.y + 0.28;
                        if (b.pos.y >= topY - 0.7 && b.pos.y <= topY + 0.35) {
                            const dx = t.x - b.pos.x;
                            const dz = t.z - b.pos.z;
                            if (dx * dx + dz * dz <= (ARENA.HEX_RADIUS * 1.02) ** 2) {
                                b.pos.y = topY;
                                b.vel.y = 0;
                                b.isGrounded = true;
                                break;
                            }
                        }
                    }
                }

                b.mesh.position.copy(b.pos);
                if (moveDir.lengthSq() > 0.01) {
                    const targetYaw = Math.atan2(moveDir.x, moveDir.z);
                    b.mesh.rotation.y = targetYaw;
                }

                // Check Void Ring-Out Elimination!
                if (b.pos.y < ARENA.VOID_Y) {
                    b.alive = false;
                    scene.remove(b.mesh);
                    if (b.labelEl && b.labelEl.parentNode) b.labelEl.parentNode.removeChild(b.labelEl);
                    spawnBurst(b.pos.x, ARENA.VOID_Y + 2, b.pos.z, b.color, 22);

                    const killer = b.lastHitBy || 'THE VOID';
                    const isPlayerKill = killer === 'PLAYER';
                    if (isPlayerKill) {
                        STATE.playerKills++;
                        showCallout(`RING OUT! ELIMINATED ${b.name}`, 'text-pink-400 neon-pink');
                    }
                    audio.playElimination(isPlayerKill);
                    addKillFeed(isPlayerKill ? 'YOU' : killer, b.name, isPlayerKill);
                    updateAliveHUD();
                }
            }
        }

        // ==========================================
        // 7. FLOATING POWER-UP CRYSTALS
        // ==========================================
        function spawnPowerUp() {
            if (powerups.length >= ARENA.MAX_POWERUPS) return;

            // Pick a random SOLID hex tile to spawn above
            const solidTiles = hexTiles.filter(t => t.state === 'SOLID');
            if (solidTiles.length === 0) return;
            const tile = solidTiles[Math.floor(Math.random() * solidTiles.length)];

            const typeKeys = Object.keys(POWERUP_TYPES);
            const pType = POWERUP_TYPES[typeKeys[Math.floor(Math.random() * typeKeys.length)]];

            const group = new THREE.Group();
            const crystalMat = new THREE.MeshStandardMaterial({
                color: pType.color,
                emissive: pType.color,
                emissiveIntensity: 0.95,
                roughness: 0.1,
                metalness: 0.2
            });
            const crystal = new THREE.Mesh(sharedGeo.crystal, crystalMat);

            const ring = new THREE.Mesh(
                new THREE.TorusGeometry(1.25, 0.07, 8, 24),
                new THREE.MeshBasicMaterial({ color: pType.color })
            );
            ring.rotation.x = Math.PI / 2;

            group.add(crystal, ring);
            group.position.set(tile.x, tile.y + 1.65, tile.z);
            scene.add(group);

            powerups.push({
                type: pType,
                mesh: group,
                ring,
                x: tile.x,
                baseY: tile.y + 1.65,
                z: tile.z,
                phase: Math.random() * Math.PI * 2
            });
        }

        function activatePowerUp(pType) {
            STATE.activePowerup = pType.id;
            STATE.powerupTimer = pType.duration;
            STATE.powerupMax = pType.duration;

            if (pType.id === 'JET_WINGS') {
                STATE.jumpsRemaining = 2;
            }

            // Tint player katana aura to match power-up
            bladeAuraMesh.material.color.setHex(pType.color);
            guardMesh.material.color.setHex(pType.color);

            audio.playPowerUp();
            showCallout(pType.name, 'text-amber-300 neon-gold');

            const vig = document.getElementById('screen-vignette');
            vig.classList.add('powerup');
            setTimeout(() => vig.classList.remove('powerup'), 300);

            const hud = document.getElementById('powerup-hud');
            hud.classList.remove('hidden');
            document.getElementById('powerup-name').textContent = pType.name;
            document.getElementById('powerup-name').style.color = pType.hexStr;
        }

        // ==========================================
        // 8. VISUAL EFFECTS, KILL FEED & HUD
        // ==========================================
        function spawnBurst(x, y, z, colorHex, count = 16) {
            const mat = new THREE.MeshBasicMaterial({ color: colorHex });
            for (let i = 0; i < count; i++) {
                const m = new THREE.Mesh(sharedGeo.shard, mat);
                m.position.set(x, y, z);
                const ang = Math.random() * Math.PI * 2;
                const spd = 4 + Math.random() * 11;
                scene.add(m);
                particles.push({
                    mesh: m,
                    vx: Math.cos(ang) * spd,
                    vy: 3 + Math.random() * 9,
                    vz: Math.sin(ang) * spd,
                    life: 0.45 + Math.random() * 0.35,
                    maxLife: 0.8
                });
            }
        }

        let calloutTimer = null;
        function showCallout(text, colorClass = 'text-cyan-300 neon-cyan') {
            const el = document.getElementById('center-callout');
            el.textContent = text;
            el.className = `font-orbitron text-base sm:text-xl font-black tracking-widest uppercase transition-all duration-200 transform scale-100 opacity-100 text-center ${colorClass}`;
            clearTimeout(calloutTimer);
            calloutTimer = setTimeout(() => {
                el.classList.remove('opacity-100', 'scale-100');
                el.classList.add('opacity-0', 'scale-90');
            }, 1450);
        }

        function addKillFeed(killer, victim, highlight = false) {
            const feed = document.getElementById('kill-feed');
            const item = document.createElement('div');
            item.className = `kill-feed-item glass-panel rounded-lg px-3 py-1 text-xs font-orbitron font-bold ${highlight ? 'border-pink-400 text-pink-300' : 'text-cyan-100/85'}`;
            item.innerHTML = `<span class="${highlight ? 'text-amber-300' : 'text-cyan-300'}">${killer}</span> ⚔ <span class="text-pink-400">${victim}</span>`;
            feed.prepend(item);
            while (feed.children.length > 4) {
                feed.removeChild(feed.lastChild);
            }
            setTimeout(() => { if (item.parentNode) item.parentNode.removeChild(item); }, 4500);
        }

        function triggerShake(amp, dur) {
            STATE.shakeAmp = Math.max(STATE.shakeAmp, amp);
            STATE.shakeTime = Math.max(STATE.shakeTime, dur);
        }

        function updateAliveHUD() {
            const aliveBots = bots.filter(b => b.alive).length;
            const playerAlive = STATE.mode === 'PLAYING' ? 1 : 0;
            STATE.aliveCount = aliveBots + playerAlive;

            document.getElementById('hud-alive').textContent = `${STATE.aliveCount} / ${ARENA.BOT_COUNT + 1}`;
            document.getElementById('hud-kills').textContent = STATE.playerKills;

            // Check Victory Royale!
            if (STATE.mode === 'PLAYING' && aliveBots === 0) {
                endMatch(true);
            }
        }

        function updateBotNameplates() {
            const layer = document.getElementById('world-labels');
            if (STATE.mode !== 'PLAYING') {
                bots.forEach(b => { if (b.labelEl) b.labelEl.style.display = 'none'; });
                return;
            }
            const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);

            bots.forEach(b => {
                if (!b.alive || !b.labelEl) return;
                const headPos = b.pos.clone().add(new THREE.Vector3(0, 2.75, 0));
                const toBot = headPos.clone().sub(camera.position);
                const dist = toBot.length();

                if (dist > 48 || toBot.dot(forward) <= 0) {
                    b.labelEl.style.display = 'none';
                    return;
                }

                const proj = headPos.project(camera);
                const x = (proj.x * 0.5 + 0.5) * window.innerWidth;
                const y = (-proj.y * 0.5 + 0.5) * window.innerHeight;
                b.labelEl.style.display = 'block';
                b.labelEl.style.left = `${x}px`;
                b.labelEl.style.top = `${y}px`;
            });
        }

        // ==========================================
        // 9. INPUT & POINTER LOCK CONTROLS
        // ==========================================
        const keys = { w: false, a: false, s: false, d: false };

        function setupControls() {
            const canvas = renderer.domElement;

            document.addEventListener('pointerlockchange', () => {
                const locked = document.pointerLockElement === canvas;
                if (locked && STATE.mode !== 'PLAYING') {
                    if (STATE.mode === 'START') startMatch();
                    else if (STATE.mode === 'PAUSED') {
                        STATE.mode = 'PLAYING';
                        document.getElementById('start-overlay').classList.add('hidden');
                    }
                } else if (!locked && STATE.mode === 'PLAYING') {
                    STATE.mode = 'PAUSED';
                    document.getElementById('start-subtitle').textContent = 'Arena Paused — Click below to re-enter the battle.';
                    document.getElementById('start-btn').textContent = 'RESUME BATTLE';
                    document.getElementById('start-overlay').classList.remove('hidden');
                }
            });

            window.addEventListener('mousemove', (e) => {
                if (document.pointerLockElement === canvas && STATE.mode === 'PLAYING') {
                    STATE.yaw -= e.movementX * 0.0022;
                    STATE.pitch -= e.movementY * 0.0022;
                    STATE.pitch = THREE.MathUtils.clamp(STATE.pitch, -Math.PI * 0.46, Math.PI * 0.46);
                }
            });

            window.addEventListener('keydown', (e) => {
                if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = true;
                if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = true;
                if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = true;
                if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = true;

                if (STATE.mode !== 'PLAYING') return;

                if (e.code === 'Space') {
                    e.preventDefault();
                    if (STATE.isGrounded) {
                        STATE.vel.y = ARENA.JUMP_VEL;
                        STATE.isGrounded = false;
                        STATE.jumpsRemaining = STATE.activePowerup === 'JET_WINGS' ? 1 : 0;
                    } else if (STATE.jumpsRemaining > 0) {
                        // Mid-air Jet-Wings Double Jump!
                        STATE.vel.y = ARENA.JUMP_VEL * 1.05;
                        STATE.jumpsRemaining--;
                        audio.playDash();
                        spawnBurst(STATE.pos.x, STATE.pos.y - 1.8, STATE.pos.z, 0x00f3ff, 12);
                    }
                }
                if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') performShadowDash();
                if (e.code === 'KeyE') performPlayerSlash();
                if (e.code === 'KeyQ') performShockwaveCleave();
            });

            window.addEventListener('keyup', (e) => {
                if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.w = false;
                if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.s = false;
                if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.a = false;
                if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.d = false;
            });

            canvas.addEventListener('mousedown', (e) => {
                if (STATE.mode !== 'PLAYING') return;
                if (document.pointerLockElement !== canvas) {
                    try {
                        if (document.hasFocus()) {
                            canvas.requestPointerLock();
                        }
                    } catch (err) {
                        console.warn('Pointer lock request ignored:', err);
                    }
                    return;
                }
                if (e.button === 0) performPlayerSlash();
                else if (e.button === 2) performShockwaveCleave();
            });

            window.addEventListener('contextmenu', (e) => e.preventDefault());

            document.getElementById('start-btn').addEventListener('click', () => {
                audio.init();
                audio.resume();
                if (STATE.mode === 'PAUSED') {
                    STATE.mode = 'PLAYING';
                    document.getElementById('start-overlay').classList.add('hidden');
                } else {
                    startMatch();
                }
                try {
                    if (document.hasFocus()) {
                        canvas.requestPointerLock();
                    }
                } catch (err) {}
            });

            document.getElementById('restart-btn').addEventListener('click', () => {
                audio.init();
                audio.resume();
                startMatch();
                try {
                    if (document.hasFocus()) {
                        canvas.requestPointerLock();
                    }
                } catch (err) {}
            });

            document.getElementById('mute-btn').addEventListener('click', () => {
                audio.init();
                audio.muted = !audio.muted;
                document.getElementById('icon-sound-on').classList.toggle('hidden', audio.muted);
                document.getElementById('icon-sound-off').classList.toggle('hidden', !audio.muted);
            });
        }

        // ==========================================
        // 10. MATCH LIFECYCLE
        // ==========================================
        function startMatch() {
            energyWaves.forEach(w => scene.remove(w.mesh));
            powerups.forEach(p => scene.remove(p.mesh));
            particles.forEach(pt => scene.remove(pt.mesh));
            energyWaves = [];
            powerups = [];
            particles = [];
            document.getElementById('kill-feed').innerHTML = '';

            buildHexArena();
            spawnAllBots();

            STATE.mode = 'PLAYING';
            STATE.playerKills = 0;
            STATE.tilesSliced = 0;
            STATE.pos.set(0, 24 + ARENA.EYE_HEIGHT + 0.5, 14);
            STATE.vel.set(0, 0, 0);
            STATE.yaw = 0;
            STATE.pitch = 0;
            STATE.isGrounded = true;
            STATE.jumpsRemaining = 1;
            STATE.slashCooldown = 0;
            STATE.cleaveCooldown = 0;
            STATE.dashTimer = 0;
            STATE.dashCooldown = 0;
            STATE.activePowerup = null;
            STATE.powerupTimer = 0;
            STATE.lastDamagedBy = null;

            bladeAuraMesh.material.color.setHex(0x00f3ff);
            guardMesh.material.color.setHex(0x00f3ff);
            document.getElementById('powerup-hud').classList.add('hidden');
            document.getElementById('start-overlay').classList.add('hidden');
            document.getElementById('gameover-overlay').classList.add('hidden');
            document.getElementById('gameover-overlay').classList.remove('flex');

            for (let i = 0; i < 5; i++) spawnPowerUp();
            updateAliveHUD();
        }

        function endMatch(isVictory) {
            STATE.mode = 'GAMEOVER';
            if (document.pointerLockElement) {
                try { document.exitPointerLock(); } catch (e) {}
            }

            const aliveBots = bots.filter(b => b.alive).length;
            const placement = isVictory ? 1 : aliveBots + 1;

            audio.playElimination(isVictory);

            const badge = document.getElementById('end-badge');
            const title = document.getElementById('end-title');
            const desc = document.getElementById('end-desc');

            if (isVictory) {
                badge.textContent = '★ APEX CYBER-SAMURAI ★';
                badge.className = 'inline-block px-4 py-1 rounded-full bg-amber-400/20 border border-amber-300 text-amber-300 font-orbitron text-xs font-bold tracking-widest uppercase mb-3';
                title.textContent = 'VICTORY ROYALE!';
                title.className = 'font-orbitron text-3xl sm:text-5xl font-black text-cyan-300 neon-cyan mb-2';
                desc.textContent = 'Every rival samurai fell into the void. You rule the citadel!';
            } else {
                badge.textContent = 'VOID ELIMINATION';
                badge.className = 'inline-block px-4 py-1 rounded-full bg-pink-500/20 border border-pink-400 text-pink-300 font-orbitron text-xs font-bold tracking-widest uppercase mb-3';
                title.textContent = 'RING OUT!';
                title.className = 'font-orbitron text-3xl sm:text-5xl font-black text-pink-400 neon-pink mb-2';
                desc.textContent = STATE.lastDamagedBy
                    ? `Knocked into the abyss by ${STATE.lastDamagedBy}!`
                    : 'You fell through the shattered floor into the void.';
            }

            document.getElementById('final-place').textContent = `#${placement}`;
            document.getElementById('final-kills').textContent = STATE.playerKills;
            document.getElementById('final-tiles').textContent = STATE.tilesSliced;

            const go = document.getElementById('gameover-overlay');
            go.classList.remove('hidden');
            go.classList.add('flex');
        }

        // ==========================================
        // 11. MAIN SIMULATION & RENDER LOOP
        // ==========================================
        let lastTime = 0;

        function update(dt, elapsed) {
            // Update Hexagonal Floor Tiles (cracked shudder -> falling into void)
            for (let i = 0; i < hexTiles.length; i++) {
                const t = hexTiles[i];
                if (t.state === 'CRACKED') {
                    t.timer -= dt;
                    t.group.position.x = t.x + (Math.random() - 0.5) * 0.14;
                    t.group.position.z = t.z + (Math.random() - 0.5) * 0.14;
                    if (t.timer <= 0) {
                        t.state = 'FALLING';
                        t.fallVel = -3.5;
                    }
                } else if (t.state === 'FALLING') {
                    t.fallVel -= 26 * dt;
                    t.y += t.fallVel * dt;
                    t.group.position.y = t.y;
                    t.group.rotation.x += t.rotVel * dt;
                    t.group.rotation.z += t.rotVel * dt;
                    if (t.y < ARENA.VOID_Y - 6) {
                        t.state = 'GONE';
                        t.group.visible = false;
                    }
                }
            }

            // Update Particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const pt = particles[i];
                pt.life -= dt;
                if (pt.life <= 0) {
                    scene.remove(pt.mesh);
                    particles.splice(i, 1);
                    continue;
                }
                pt.vy -= 20 * dt;
                pt.mesh.position.x += pt.vx * dt;
                pt.mesh.position.y += pt.vy * dt;
                pt.mesh.position.z += pt.vz * dt;
                pt.mesh.rotation.x += dt * 8;
                pt.mesh.scale.setScalar(pt.life / pt.maxLife);
            }

            if (STATE.mode !== 'PLAYING') {
                if (STATE.mode === 'START') {
                    camera.position.set(Math.sin(elapsed * 0.2) * 38, 34, Math.cos(elapsed * 0.2) * 38);
                    camera.lookAt(0, 14, 0);
                }
                updateBotNameplates();
                return;
            }

            // --- PLAYING STATE ---
            // Cooldowns & Power-up Timer
            if (STATE.slashCooldown > 0) STATE.slashCooldown -= dt;
            if (STATE.cleaveCooldown > 0) STATE.cleaveCooldown -= dt;
            if (STATE.dashCooldown > 0) STATE.dashCooldown -= dt;
            if (STATE.lastDamagedTimer > 0) {
                STATE.lastDamagedTimer -= dt;
                if (STATE.lastDamagedTimer <= 0) STATE.lastDamagedBy = null;
            }

            if (STATE.activePowerup) {
                STATE.powerupTimer -= dt;
                const pct = Math.max(0, (STATE.powerupTimer / STATE.powerupMax) * 100);
                document.getElementById('powerup-bar').style.width = `${pct}%`;
                document.getElementById('powerup-time').textContent = `${Math.max(0, STATE.powerupTimer).toFixed(1)}s`;

                if (STATE.powerupTimer <= 0) {
                    STATE.activePowerup = null;
                    bladeAuraMesh.material.color.setHex(0x00f3ff);
                    guardMesh.material.color.setHex(0x00f3ff);
                    document.getElementById('powerup-hud').classList.add('hidden');
                }
            }

            // Spawn Power-ups periodically
            powerupSpawnTimer -= dt;
            if (powerupSpawnTimer <= 0) {
                powerupSpawnTimer = 4.5;
                spawnPowerUp();
            }

            // Animate & Check Power-Up Pickups
            for (let i = powerups.length - 1; i >= 0; i--) {
                const p = powerups[i];
                p.phase += dt * 3;
                p.mesh.position.y = p.baseY + Math.sin(p.phase) * 0.25;
                p.mesh.rotation.y += dt * 2.2;
                p.ring.rotation.x = Math.PI / 2 + Math.sin(p.phase) * 0.35;

                if (p.mesh.position.distanceTo(STATE.pos) < 2.4) {
                    activatePowerUp(p.type);
                    spawnBurst(p.x, p.baseY, p.z, p.type.color, 18);
                    scene.remove(p.mesh);
                    powerups.splice(i, 1);
                }
            }

            // Player Movement & Gravity
            const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), STATE.yaw);
            const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), STATE.yaw);
            const moveMult = STATE.activePowerup === 'OVERDRIVE' ? 1.42 : 1.0;

            if (STATE.dashTimer > 0) {
                STATE.dashTimer -= dt;
                STATE.pos.addScaledVector(STATE.dashDir, ARENA.DASH_SPEED * dt);
            } else {
                const wish = new THREE.Vector3();
                if (keys.w) wish.add(forward);
                if (keys.s) wish.sub(forward);
                if (keys.d) wish.add(right);
                if (keys.a) wish.sub(right);
                if (wish.lengthSq() > 0) wish.normalize();

                STATE.vel.x = THREE.MathUtils.lerp(STATE.vel.x, wish.x * ARENA.MOVE_SPEED * moveMult, Math.min(1, dt * 13));
                STATE.vel.z = THREE.MathUtils.lerp(STATE.vel.z, wish.z * ARENA.MOVE_SPEED * moveMult, Math.min(1, dt * 13));
                STATE.vel.y += ARENA.GRAVITY * dt;
                STATE.pos.addScaledVector(STATE.vel, dt);
            }

            // Floor Collision against 3-Tier Hexagonal Arena
            const footY = STATE.pos.y - ARENA.EYE_HEIGHT;
            STATE.isGrounded = false;
            if (STATE.vel.y <= 0) {
                for (let i = 0; i < hexTiles.length; i++) {
                    const t = hexTiles[i];
                    if (t.state === 'GONE' || t.state === 'FALLING') continue;
                    const topY = t.y + 0.28;
                    if (footY >= topY - 0.75 && footY <= topY + 0.35) {
                        const dx = t.x - STATE.pos.x;
                        const dz = t.z - STATE.pos.z;
                        if (dx * dx + dz * dz <= (ARENA.HEX_RADIUS * 1.02) ** 2) {
                            STATE.pos.y = topY + ARENA.EYE_HEIGHT;
                            STATE.vel.y = 0;
                            STATE.isGrounded = true;
                            STATE.jumpsRemaining = STATE.activePowerup === 'JET_WINGS' ? 2 : 1;

                            // Grav-Anchor Power-Up repairs cracked tiles beneath your feet!
                            if (STATE.activePowerup === 'GRAV_ANCHOR' && t.state === 'CRACKED') {
                                repairTile(t);
                            }
                            break;
                        }
                    }
                }
            }

            // Check Void Elimination for Player
            if (STATE.pos.y < ARENA.VOID_Y) {
                endMatch(false);
                return;
            }

            // Update Deck Indicator HUD
            const deckEl = document.getElementById('hud-deck');
            if (footY > 18) deckEl.textContent = 'TOP DECK';
            else if (footY > 6) deckEl.textContent = 'MID DECK';
            else deckEl.textContent = 'LOW DECK';

            // Apply Camera Transform + Shake
            camera.position.copy(STATE.pos);
            if (STATE.shakeTime > 0) {
                STATE.shakeTime -= dt;
                camera.position.x += (Math.random() - 0.5) * STATE.shakeAmp;
                camera.position.y += (Math.random() - 0.5) * STATE.shakeAmp;
            }
            camera.rotation.y = STATE.yaw;
            camera.rotation.x = STATE.pitch;

            // Animate First-Person Cyber-Katana Viewmodel
            const horizSpd = Math.hypot(STATE.vel.x, STATE.vel.z);
            const bobY = STATE.isGrounded ? Math.sin(elapsed * 11) * 0.018 * (horizSpd / ARENA.MOVE_SPEED) : 0;
            const bobX = STATE.isGrounded ? Math.cos(elapsed * 5.5) * 0.018 * (horizSpd / ARENA.MOVE_SPEED) : 0;

            if (STATE.swingTimer > 0) {
                STATE.swingTimer -= dt;
                const progress = 1 - Math.max(0, STATE.swingTimer / STATE.swingDuration);
                const swingCurve = Math.sin(progress * Math.PI);

                if (STATE.swingType === 'CLEAVE') {
                    // Overhead downward slam animation
                    katanaGroup.position.set(0.25, -0.35 - swingCurve * 0.25, -0.95 - swingCurve * 0.2);
                    katanaGroup.rotation.set(0.18 + swingCurve * 1.45, -0.1, 0.05);
                } else {
                    // Sweeping horizontal energy slash animation
                    katanaGroup.position.set(0.56 - swingCurve * 0.75, -0.44 - swingCurve * 0.12, -0.78 - swingCurve * 0.28);
                    katanaGroup.rotation.set(0.18 + swingCurve * 0.75, -0.25 + swingCurve * 1.35 * STATE.swingDir, 0.22 + swingCurve * 1.1 * STATE.swingDir);
                }
            } else {
                katanaGroup.position.x = THREE.MathUtils.lerp(katanaGroup.position.x, 0.56 + bobX, dt * 15);
                katanaGroup.position.y = THREE.MathUtils.lerp(katanaGroup.position.y, -0.44 + bobY, dt * 15);
                katanaGroup.position.z = THREE.MathUtils.lerp(katanaGroup.position.z, -0.78, dt * 15);
                katanaGroup.rotation.x = THREE.MathUtils.lerp(katanaGroup.rotation.x, 0.18, dt * 15);
                katanaGroup.rotation.y = THREE.MathUtils.lerp(katanaGroup.rotation.y, -0.25, dt * 15);
                katanaGroup.rotation.z = THREE.MathUtils.lerp(katanaGroup.rotation.z, 0.22, dt * 15);
            }

            // Update Katana Energy Waves (Slice Floor Tiles + Knockback Bots/Player!)
            for (let i = energyWaves.length - 1; i >= 0; i--) {
                const w = energyWaves[i];
                w.life -= dt;
                w.mesh.position.addScaledVector(w.dir, w.speed * dt);
                w.mesh.material.opacity = Math.max(0, w.life / w.maxLife);

                // Slice floor tiles along the wave's path
                damageTilesInRadius(
                    w.mesh.position.x,
                    w.mesh.position.y - 1.2,
                    w.mesh.position.z,
                    w.radius * 0.85,
                    w.instantDrop,
                    w.ownerId === 'PLAYER'
                );

                // Check knockback vs Bots
                for (let j = 0; j < bots.length; j++) {
                    const b = bots[j];
                    if (!b.alive || b.id === w.ownerId || w.hitTargets.has(b.id)) continue;

                    const botCenter = b.pos.clone().add(new THREE.Vector3(0, 1.1, 0));
                    if (w.mesh.position.distanceTo(botCenter) < w.radius + 1.15) {
                        w.hitTargets.add(b.id);
                        b.vel.x += w.dir.x * w.knockback;
                        b.vel.z += w.dir.z * w.knockback;
                        b.vel.y = Math.max(b.vel.y, 9.5);
                        b.isGrounded = false;
                        b.lastHitBy = w.ownerId;
                        b.lastHitTimer = 5.0;

                        spawnBurst(botCenter.x, botCenter.y, botCenter.z, b.color, 14);
                        if (w.ownerId === 'PLAYER') {
                            audio.playBladeHit();
                        }
                    }
                }

                // Check knockback vs Player (from rival bot slashes)
                if (w.ownerId !== 'PLAYER' && !w.hitTargets.has('PLAYER')) {
                    if (w.mesh.position.distanceTo(STATE.pos) < w.radius + 1.0) {
                        w.hitTargets.add('PLAYER');
                        if (STATE.activePowerup !== 'GRAV_ANCHOR') {
                            STATE.vel.x += w.dir.x * (w.knockback * 0.85);
                            STATE.vel.z += w.dir.z * (w.knockback * 0.85);
                            STATE.vel.y = Math.max(STATE.vel.y, 8.5);
                            STATE.isGrounded = false;
                            STATE.lastDamagedBy = w.ownerId;
                            STATE.lastDamagedTimer = 5.0;

                            audio.playBladeHit();
                            triggerShake(0.32, 0.18);
                            const vig = document.getElementById('screen-vignette');
                            vig.classList.add('hit');
                            setTimeout(() => vig.classList.remove('hit'), 200);
                        }
                    }
                }

                if (w.life <= 0) {
                    scene.remove(w.mesh);
                    energyWaves.splice(i, 1);
                }
            }

            // Update 14 AI Bots & Floating Nameplates
            updateBots(dt);
            updateBotNameplates();

            // Update Bottom Cooldown HUD Bars
            const cleaveBar = document.getElementById('hud-cleave-bar');
            const cleaveTxt = document.getElementById('hud-cleave-text');
            if (STATE.cleaveCooldown <= 0) {
                cleaveBar.style.width = '100%';
                cleaveTxt.textContent = 'READY';
            } else {
                cleaveBar.style.width = `${Math.max(0, (1 - STATE.cleaveCooldown / ARENA.CLEAVE_COOLDOWN) * 100)}%`;
                cleaveTxt.textContent = `${STATE.cleaveCooldown.toFixed(1)}s`;
            }

            const dashBar = document.getElementById('hud-dash-bar');
            const dashTxt = document.getElementById('hud-dash-text');
            const maxDash = STATE.activePowerup === 'JET_WINGS' ? 0.85 : ARENA.DASH_COOLDOWN;
            if (STATE.dashCooldown <= 0) {
                dashBar.style.width = '100%';
                dashTxt.textContent = 'READY';
            } else {
                dashBar.style.width = `${Math.max(0, (1 - STATE.dashCooldown / maxDash) * 100)}%`;
                dashTxt.textContent = `${STATE.dashCooldown.toFixed(1)}s`;
            }
        }

        function animate(now) {
            requestAnimationFrame(animate);
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            update(dt, now / 1000);
            renderer.render(scene, camera);
        }

        function onResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        window.onload = function () {
            initThree();
            setupControls();
            lastTime = performance.now();
            requestAnimationFrame(animate);
        };
    </script>
</body>
</html>
