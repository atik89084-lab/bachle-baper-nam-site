import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Gamepad2,
  Heart,
  Home,
  Play,
  RotateCcw,
  Skull,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface PlayableMiniDemoProps {
  t: TranslationContent;
}

type GameState = 'TITLE' | 'PLAYING' | 'LEVEL_CLEAR' | 'VICTORY' | 'GAME_OVER';

interface PlatformDef {
  x: number;
  y: number;
  w: number;
  h: number;
  falling?: boolean;
}

interface PlatformRuntime extends PlatformDef {
  vy: number;
  triggered: boolean;
  triggerTimer: number;
  fallen: boolean;
}

interface HangingSpikeDef {
  x: number;
  y: number;
  w: number;
  h: number;
  triggerX: number;
  targetY: number;
}

interface HangingSpikeRuntime extends HangingSpikeDef {
  triggered: boolean;
  vy: number;
  settled: boolean;
}

interface LaserDef {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PopSpikeDef {
  x: number;
  baseY: number;
  w: number;
  maxH: number;
  triggerX: number;
}

interface PopSpikeRuntime extends PopSpikeDef {
  currentH: number;
  triggered: boolean;
}

interface DoorRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

interface LevelBlueprint {
  spawn: { x: number; y: number };
  platforms: PlatformDef[];
  hangingSpikes: HangingSpikeDef[];
  lasers: LaserDef[];
  popSpikes: PopSpikeDef[];
  door: DoorRect;
  trollDoorTarget?: DoorRect & { triggerX: number };
  borderColor: string;
}

const LOGICAL_W = 720;
const LOGICAL_H = 400;
const PLAYER_W = 24;
const PLAYER_H = 32;
const GRAVITY = 1480;
const MOVE_SPEED = 235;
const JUMP_VELOCITY = -560;
const MAX_LIVES = 10;

const LEVELS: LevelBlueprint[] = [
  {
    spawn: { x: 48, y: 298 },
    borderColor: '#FACC15',
    platforms: [
      { x: 0, y: 330, w: 230, h: 70 },
      { x: 282, y: 318, w: 102, h: 16, falling: true },
      { x: 440, y: 330, w: 280, h: 70 },
    ],
    hangingSpikes: [],
    lasers: [],
    popSpikes: [{ x: 525, baseY: 330, w: 36, maxH: 22, triggerX: 455 }],
    door: { x: 645, y: 270, w: 36, h: 60 },
  },
  {
    spawn: { x: 42, y: 298 },
    borderColor: '#EF4444',
    platforms: [
      { x: 0, y: 330, w: 465, h: 70 },
      { x: 545, y: 330, w: 175, h: 70 },
    ],
    hangingSpikes: [
      { x: 190, y: 120, w: 58, h: 36, triggerX: 138, targetY: 294 },
    ],
    lasers: [{ x: 350, y: 266, w: 16, h: 64 }],
    popSpikes: [],
    door: { x: 645, y: 270, w: 36, h: 60 },
  },
  {
    spawn: { x: 42, y: 298 },
    borderColor: '#FACC15',
    platforms: [
      { x: 0, y: 330, w: 190, h: 70 },
      { x: 245, y: 294, w: 96, h: 16 },
      { x: 392, y: 268, w: 96, h: 16 },
      { x: 534, y: 310, w: 186, h: 90 },
    ],
    hangingSpikes: [],
    lasers: [{ x: 432, y: 214, w: 14, h: 54 }],
    popSpikes: [{ x: 644, baseY: 310, w: 34, maxH: 20, triggerX: 575 }],
    door: { x: 644, y: 250, w: 36, h: 60 },
    trollDoorTarget: { x: 275, y: 234, w: 36, h: 60, triggerX: 575 },
  },
];

export const PlayableMiniDemo: React.FC<PlayableMiniDemoProps> = ({ t }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [levelIndex, setLevelIndex] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [deaths, setDeaths] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const gameStateRef = useRef<GameState>('TITLE');
  const levelIndexRef = useRef(0);
  const livesRef = useRef(MAX_LIVES);
  const deathsRef = useRef(0);
  const soundEnabledRef = useRef(true);
  const toastTimeoutRef = useRef<number | null>(null);

  const inputRef = useRef({ left: false, right: false, jumpPressed: false });

  const simRef = useRef<{
    px: number;
    py: number;
    vx: number;
    vy: number;
    facing: 1 | -1;
    onGround: boolean;
    coyoteTimer: number;
    jumpBuffer: number;
    walkCycle: number;
    deadTimer: number;
    doorMoved: boolean;
    door: DoorRect;
    platforms: PlatformRuntime[];
    hangingSpikes: HangingSpikeRuntime[];
    lasers: LaserDef[];
    popSpikes: PopSpikeRuntime[];
    particles: Particle[];
  } | null>(null);

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'square', endFreq?: number) => {
      if (!soundEnabledRef.current) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        if (endFreq) {
          osc.frequency.exponentialRampToValueAtTime(
            Math.max(40, endFreq),
            ctx.currentTime + duration
          );
        }
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch {
        // Ignore audio playback errors in restricted browsers
      }
    },
    []
  );

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 1500);
  }, []);

  const initLevelRuntime = useCallback((idx: number) => {
    const bp = LEVELS[idx];
    simRef.current = {
      px: bp.spawn.x,
      py: bp.spawn.y,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: false,
      coyoteTimer: 0,
      jumpBuffer: 0,
      walkCycle: 0,
      deadTimer: 0,
      doorMoved: false,
      door: { ...bp.door },
      platforms: bp.platforms.map((p) => ({
        ...p,
        vy: 0,
        triggered: false,
        triggerTimer: 0,
        fallen: false,
      })),
      hangingSpikes: bp.hangingSpikes.map((s) => ({
        ...s,
        triggered: false,
        vy: 0,
        settled: false,
      })),
      lasers: bp.lasers.map((l) => ({ ...l })),
      popSpikes: bp.popSpikes.map((ps) => ({
        ...ps,
        currentH: 0,
        triggered: false,
      })),
      particles: [],
    };
  }, []);

  const syncState = useCallback((next: GameState) => {
    gameStateRef.current = next;
    setGameState(next);
  }, []);

  const startFreshRun = useCallback(() => {
    levelIndexRef.current = 0;
    livesRef.current = MAX_LIVES;
    deathsRef.current = 0;
    setLevelIndex(0);
    setLives(MAX_LIVES);
    setDeaths(0);
    setToastMsg(null);
    initLevelRuntime(0);
    syncState('PLAYING');
    playTone(440, 0.12, 'triangle', 660);
  }, [initLevelRuntime, playTone, syncState]);

  const restartCurrentLevel = useCallback(() => {
    setToastMsg(null);
    initLevelRuntime(levelIndexRef.current);
    syncState('PLAYING');
  }, [initLevelRuntime, syncState]);

  const goToNextLevel = useCallback(() => {
    const nextIdx = levelIndexRef.current + 1;
    if (nextIdx >= LEVELS.length) {
      syncState('VICTORY');
      return;
    }
    levelIndexRef.current = nextIdx;
    setLevelIndex(nextIdx);
    setToastMsg(null);
    initLevelRuntime(nextIdx);
    syncState('PLAYING');
    playTone(520, 0.14, 'triangle', 780);
  }, [initLevelRuntime, playTone, syncState]);

  useEffect(() => {
    initLevelRuntime(0);
    return () => {
      if (toastTimeoutRef.current) {
        window.clearTimeout(toastTimeoutRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [initLevelRuntime]);

  // Keyboard bindings (active during PLAYING without interfering with form inputs)
  useEffect(() => {
    const isTyping = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isTyping(e.target)) return;
      if (gameStateRef.current !== 'PLAYING') return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        inputRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        inputRef.current.right = true;
      } else if (
        e.key === 'ArrowUp' ||
        e.key === 'w' ||
        e.key === 'W' ||
        e.key === ' '
      ) {
        e.preventDefault();
        inputRef.current.jumpPressed = true;
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        restartCurrentLevel();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        inputRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        inputRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [restartCurrentLevel]);

  // Main Canvas Game Loop (60Hz-independent delta-time physics + crisp rendering)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const triggerDeath = (sim: NonNullable<typeof simRef.current>) => {
      if (sim.deadTimer > 0) return;
      sim.deadTimer = 0.52;
      playTone(190, 0.22, 'sawtooth', 75);
      for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14;
        const spd = 90 + Math.random() * 140;
        sim.particles.push({
          x: sim.px + PLAYER_W / 2,
          y: sim.py + PLAYER_H / 2,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 60,
          life: 0.45,
          color: i % 2 === 0 ? '#EF4444' : '#FACC15',
        });
      }

      const nextDeaths = deathsRef.current + 1;
      const nextLives = Math.max(0, livesRef.current - 1);
      deathsRef.current = nextDeaths;
      livesRef.current = nextLives;
      setDeaths(nextDeaths);
      setLives(nextLives);
      showToast(t.demo.trapCaughtToast);
    };

    const rectsOverlap = (
      ax: number,
      ay: number,
      aw: number,
      ah: number,
      bx: number,
      by: number,
      bw: number,
      bh: number
    ) => ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;

    const drawPixelPlayer = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      facing: 1 | -1,
      walkCycle: number,
      onGround: boolean
    ) => {
      ctx.save();
      ctx.translate(x + PLAYER_W / 2, y + PLAYER_H / 2);
      if (facing === -1) ctx.scale(-1, 1);

      // Feet / shoes
      const stride = onGround ? Math.sin(walkCycle * 16) * 3 : 2;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-9 + stride, 11, 7, 5);
      ctx.fillRect(2 - stride, 11, 7, 5);

      // Blue shorts
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(-9, 5, 18, 7);

      // Red t-shirt
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(-10, -4, 20, 10);

      // Hands
      ctx.fillStyle = '#FDBA74';
      ctx.fillRect(-12, -2, 3, 6);
      ctx.fillRect(9, -2, 3, 6);

      // Head
      ctx.fillStyle = '#FED7AA';
      ctx.fillRect(-9, -15, 18, 12);

      // Hair
      ctx.fillStyle = '#171717';
      ctx.fillRect(-10, -17, 20, 5);
      ctx.fillRect(-10, -14, 3, 5);

      // Eyes
      ctx.fillStyle = '#111827';
      ctx.fillRect(-1, -11, 3, 3);
      ctx.fillRect(4, -11, 3, 3);

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      const sim = simRef.current;
      const canvas = canvasRef.current;
      if (sim && canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const targetW = Math.round(LOGICAL_W * dpr);
          const targetH = Math.round(LOGICAL_H * dpr);
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // Step Physics only during active PLAYING state
          if (gameStateRef.current === 'PLAYING') {
            if (sim.deadTimer > 0) {
              sim.deadTimer -= dt;
              if (sim.deadTimer <= 0) {
                if (livesRef.current <= 0) {
                  syncState('GAME_OVER');
                } else {
                  initLevelRuntime(levelIndexRef.current);
                }
              }
            } else {
              const inp = inputRef.current;
              if (inp.jumpPressed) {
                sim.jumpBuffer = 0.11;
                inp.jumpPressed = false;
              } else if (sim.jumpBuffer > 0) {
                sim.jumpBuffer -= dt;
              }

              if (inp.left && !inp.right) {
                sim.vx = -MOVE_SPEED;
                sim.facing = -1;
              } else if (inp.right && !inp.left) {
                sim.vx = MOVE_SPEED;
                sim.facing = 1;
              } else {
                sim.vx *= Math.pow(0.001, dt);
                if (Math.abs(sim.vx) < 8) sim.vx = 0;
              }

              if (sim.onGround) {
                sim.coyoteTimer = 0.09;
              } else if (sim.coyoteTimer > 0) {
                sim.coyoteTimer -= dt;
              }

              if (sim.jumpBuffer > 0 && sim.coyoteTimer > 0) {
                sim.vy = JUMP_VELOCITY;
                sim.onGround = false;
                sim.coyoteTimer = 0;
                sim.jumpBuffer = 0;
                playTone(340, 0.09, 'triangle', 580);
              }

              sim.vy = Math.min(900, sim.vy + GRAVITY * dt);

              // Horizontal move + clamp
              sim.px = Math.max(0, Math.min(LOGICAL_W - PLAYER_W, sim.px + sim.vx * dt));
              if (Math.abs(sim.vx) > 20) {
                sim.walkCycle += dt;
              } else {
                sim.walkCycle = 0;
              }

              for (const plat of sim.platforms) {
                if (plat.fallen) continue;
                if (rectsOverlap(sim.px, sim.py, PLAYER_W, PLAYER_H, plat.x, plat.y, plat.w, plat.h)) {
                  if (sim.vx > 0) sim.px = plat.x - PLAYER_W;
                  else if (sim.vx < 0) sim.px = plat.x + plat.w;
                }
              }

              // Vertical move + platform landing
              const prevBottom = sim.py + PLAYER_H;
              sim.py += sim.vy * dt;
              sim.onGround = false;

              for (const plat of sim.platforms) {
                if (plat.fallen) continue;
                if (rectsOverlap(sim.px, sim.py, PLAYER_W, PLAYER_H, plat.x, plat.y, plat.w, plat.h)) {
                  if (sim.vy >= 0 && prevBottom <= plat.y + 14) {
                    sim.py = plat.y - PLAYER_H;
                    sim.vy = 0;
                    sim.onGround = true;
                    if (plat.falling && !plat.triggered) {
                      plat.triggered = true;
                      plat.triggerTimer = 0.24;
                      playTone(260, 0.07, 'square', 200);
                    }
                  } else if (sim.vy < 0) {
                    sim.py = plat.y + plat.h;
                    sim.vy = 0;
                  }
                }
              }

              // Update falling platforms
              for (const plat of sim.platforms) {
                if (plat.triggered && !plat.fallen) {
                  if (plat.triggerTimer > 0) {
                    plat.triggerTimer -= dt;
                  } else {
                    plat.vy += 980 * dt;
                    plat.y += plat.vy * dt;
                    if (plat.y > LOGICAL_H + 40) plat.fallen = true;
                  }
                }
              }

              // Update hanging spike blocks
              for (const hs of sim.hangingSpikes) {
                if (!hs.triggered && sim.px + PLAYER_W > hs.triggerX) {
                  hs.triggered = true;
                  playTone(300, 0.08, 'sawtooth', 160);
                }
                if (hs.triggered && !hs.settled) {
                  hs.vy += 1200 * dt;
                  hs.y += hs.vy * dt;
                  if (hs.y >= hs.targetY) {
                    hs.y = hs.targetY;
                    hs.settled = true;
                  }
                }
                if (
                  rectsOverlap(
                    sim.px + 3,
                    sim.py + 3,
                    PLAYER_W - 6,
                    PLAYER_H - 4,
                    hs.x + 2,
                    hs.y + 2,
                    hs.w - 4,
                    hs.h + 4
                  )
                ) {
                  triggerDeath(sim);
                }
              }

              // Update pop-up spikes
              for (const ps of sim.popSpikes) {
                if (!ps.triggered && sim.px + PLAYER_W > ps.triggerX) {
                  ps.triggered = true;
                  playTone(420, 0.07, 'square', 280);
                }
                if (ps.triggered && ps.currentH < ps.maxH) {
                  ps.currentH = Math.min(ps.maxH, ps.currentH + 170 * dt);
                }
                if (
                  ps.currentH > 5 &&
                  rectsOverlap(
                    sim.px + 4,
                    sim.py + 4,
                    PLAYER_W - 8,
                    PLAYER_H - 4,
                    ps.x + 3,
                    ps.baseY - ps.currentH + 3,
                    ps.w - 6,
                    ps.currentH - 3
                  )
                ) {
                  triggerDeath(sim);
                }
              }

              // Check lasers
              for (const laser of sim.lasers) {
                if (
                  rectsOverlap(
                    sim.px + 4,
                    sim.py + 3,
                    PLAYER_W - 8,
                    PLAYER_H - 4,
                    laser.x + 2,
                    laser.y + 2,
                    laser.w - 4,
                    laser.h - 4
                  )
                ) {
                  triggerDeath(sim);
                }
              }

              // Check pitfall
              if (sim.py > LOGICAL_H + 10) {
                triggerDeath(sim);
              }

              // Level 3 Troll Door Twist
              const bp = LEVELS[levelIndexRef.current];
              if (
                bp.trollDoorTarget &&
                !sim.doorMoved &&
                sim.px + PLAYER_W > bp.trollDoorTarget.triggerX
              ) {
                sim.doorMoved = true;
                sim.door = {
                  x: bp.trollDoorTarget.x,
                  y: bp.trollDoorTarget.y,
                  w: bp.trollDoorTarget.w,
                  h: bp.trollDoorTarget.h,
                };
                playTone(580, 0.12, 'triangle', 320);
                showToast(t.demo.doorRanAwayToast);
              }

              // Check Exit Door Victory
              if (
                sim.deadTimer <= 0 &&
                rectsOverlap(
                  sim.px,
                  sim.py,
                  PLAYER_W,
                  PLAYER_H,
                  sim.door.x + 4,
                  sim.door.y + 4,
                  sim.door.w - 8,
                  sim.door.h - 4
                )
              ) {
                playTone(523, 0.12, 'triangle', 784);
                window.setTimeout(() => playTone(784, 0.18, 'triangle', 1046), 110);
                if (levelIndexRef.current >= LEVELS.length - 1) {
                  syncState('VICTORY');
                } else {
                  syncState('LEVEL_CLEAR');
                }
              }
            }
          }

          // Update particles
          for (let i = sim.particles.length - 1; i >= 0; i--) {
            const p = sim.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 500 * dt;
            p.life -= dt;
            if (p.life <= 0) sim.particles.splice(i, 1);
          }

          // ==================== RENDER CANVAS ====================
          ctx.fillStyle = '#131722';
          ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

          // Subtle grid matching real Android game
          ctx.strokeStyle = '#1D2333';
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let gx = 0; gx <= LOGICAL_W; gx += 24) {
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, LOGICAL_H);
          }
          for (let gy = 0; gy <= LOGICAL_H; gy += 24) {
            ctx.moveTo(0, gy);
            ctx.lineTo(LOGICAL_W, gy);
          }
          ctx.stroke();

          // Render Exit Door
          ctx.fillStyle = '#064E3B';
          ctx.fillRect(sim.door.x, sim.door.y, sim.door.w, sim.door.h);
          ctx.strokeStyle = '#10B981';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(sim.door.x, sim.door.y, sim.door.w, sim.door.h);
          ctx.fillStyle = '#34D399';
          ctx.fillRect(sim.door.x + 6, sim.door.y + 8, sim.door.w - 12, sim.door.h - 14);
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.arc(sim.door.x + sim.door.w - 10, sim.door.y + sim.door.h / 2, 3, 0, Math.PI * 2);
          ctx.fill();

          // Render Platforms (Slate body + Yellow top strip)
          for (const plat of sim.platforms) {
            if (plat.fallen) continue;
            const shakeX =
              plat.triggered && plat.triggerTimer > 0
                ? (Math.random() - 0.5) * 4
                : 0;
            ctx.fillStyle = '#2D3748';
            ctx.fillRect(plat.x + shakeX, plat.y, plat.w, plat.h);
            ctx.fillStyle = plat.triggered ? '#FB923C' : '#FACC15';
            ctx.fillRect(plat.x + shakeX, plat.y, plat.w, 4);
          }

          // Render Red Laser Pillars
          for (const laser of sim.lasers) {
            ctx.fillStyle = '#991B1B';
            ctx.fillRect(laser.x, laser.y, laser.w, laser.h);
            ctx.fillStyle = '#EF4444';
            ctx.fillRect(laser.x + 4, laser.y + 4, laser.w - 8, laser.h - 8);
            ctx.fillStyle = '#64748B';
            ctx.fillRect(laser.x - 3, laser.y, laser.w + 6, 5);
            ctx.fillRect(laser.x - 3, laser.y + laser.h - 5, laser.w + 6, 5);
          }

          // Render Pop-Up Floor Spikes
          for (const ps of sim.popSpikes) {
            if (ps.currentH <= 0.5) continue;
            const count = 3;
            const toothW = ps.w / count;
            ctx.fillStyle = '#EF4444';
            for (let k = 0; k < count; k++) {
              const sx = ps.x + k * toothW;
              ctx.beginPath();
              ctx.moveTo(sx, ps.baseY);
              ctx.lineTo(sx + toothW / 2, ps.baseY - ps.currentH);
              ctx.lineTo(sx + toothW, ps.baseY);
              ctx.closePath();
              ctx.fill();
            }
          }

          // Render Hanging Spike Blocks
          for (const hs of sim.hangingSpikes) {
            ctx.strokeStyle = '#64748B';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(hs.x + hs.w / 2, 0);
            ctx.lineTo(hs.x + hs.w / 2, hs.y);
            ctx.stroke();

            ctx.fillStyle = '#2D3748';
            ctx.fillRect(hs.x, hs.y, hs.w, hs.h);
            ctx.strokeStyle = '#EF4444';
            ctx.lineWidth = 2;
            ctx.strokeRect(hs.x, hs.y, hs.w, hs.h);

            // Red spikes along bottom edge
            const teeth = 4;
            const tw = hs.w / teeth;
            ctx.fillStyle = '#EF4444';
            for (let k = 0; k < teeth; k++) {
              const sx = hs.x + k * tw;
              ctx.beginPath();
              ctx.moveTo(sx, hs.y + hs.h);
              ctx.lineTo(sx + tw / 2, hs.y + hs.h + 8);
              ctx.lineTo(sx + tw, hs.y + hs.h);
              ctx.closePath();
              ctx.fill();
            }
          }

          // Render Player
          if (sim.deadTimer <= 0) {
            drawPixelPlayer(
              ctx,
              sim.px,
              sim.py,
              sim.facing,
              sim.walkCycle,
              sim.onGround
            );
          }

          // Render Death Particles
          for (const p of sim.particles) {
            ctx.globalAlpha = Math.max(0, p.life / 0.45);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
          }
          ctx.globalAlpha = 1;

          // Subtle red flash on death
          if (sim.deadTimer > 0.3) {
            ctx.fillStyle = 'rgba(229, 57, 53, 0.22)';
            ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [initLevelRuntime, playTone, showToast, syncState, t.demo.doorRanAwayToast, t.demo.trapCaughtToast]);

  const toggleSound = () => {
    const next = !soundEnabled;
    soundEnabledRef.current = next;
    setSoundEnabled(next);
  };

  const activeBorder = LEVELS[levelIndex]?.borderColor || '#FACC15';

  return (
    <section
      id="demo"
      className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-[#0B0B0B] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
            <Gamepad2 className="w-3.5 h-3.5 text-[#E53935]" aria-hidden="true" />
            <span>{t.demo.kicker}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {t.demo.heading}
          </h2>
          <p className="text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
            {t.demo.subheading}
          </p>
        </div>

        {/* Playable Arcade Frame */}
        <div className="rounded-2xl bg-[#131722] border border-neutral-800 dark:border-white/[0.12] p-3 sm:p-5 shadow-md space-y-4">
          {/* Game Top HUD */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => syncState('TITLE')}
                aria-label="Demo Home"
                className="w-9 h-9 rounded-lg bg-[#1F2536] hover:bg-[#2A3248] border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="px-3 py-1.5 rounded-lg bg-[#FACC15]/15 border border-[#FACC15]/40 text-xs sm:text-sm font-bold text-[#FACC15] tabular-nums">
                {t.demo.levelPrefix} {levelIndex + 1}/{LEVELS.length} ·{' '}
                {t.demo.levelNames[levelIndex]}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E53935]/15 border border-[#E53935]/35 text-xs font-bold text-white tabular-nums">
                <Heart className="w-3.5 h-3.5 text-[#EF4444] fill-[#EF4444]" aria-hidden="true" />
                <span>
                  {lives}/{MAX_LIVES}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E53935]/15 border border-[#E53935]/35 text-xs font-bold text-white tabular-nums">
                <Skull className="w-3.5 h-3.5 text-neutral-200" aria-hidden="true" />
                <span>{deaths}</span>
              </div>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? t.demo.soundOn : t.demo.soundOff}
                title={soundEnabled ? t.demo.soundOn : t.demo.soundOff}
                className="w-9 h-9 rounded-lg bg-[#1F2536] hover:bg-[#2A3248] border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={restartCurrentLevel}
                aria-label={t.demo.restartLabel}
                title={t.demo.restartLabel}
                className="w-9 h-9 rounded-lg bg-[#1F2536] hover:bg-[#2A3248] border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-sky-400" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Canvas Viewport + Overlays */}
          <div
            className="relative rounded-xl overflow-hidden border-2 bg-[#131722]"
            style={{ borderColor: activeBorder }}
          >
            <canvas
              ref={canvasRef}
              className="w-full h-auto block aspect-[9/5] touch-none select-none"
            />

            {/* Live Trap Toast */}
            {toastMsg && gameState === 'PLAYING' && (
              <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-lg bg-[#E53935] text-white text-xs sm:text-sm font-bold shadow-md whitespace-nowrap">
                {toastMsg}
              </div>
            )}

            {/* TITLE OVERLAY */}
            {gameState === 'TITLE' && (
              <div className="absolute inset-0 bg-[#0B0E17]/88 backdrop-blur-[2px] flex items-center justify-center p-4">
                <div className="max-w-md w-full rounded-2xl bg-[#181D2B] border border-white/12 p-6 text-center space-y-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {t.demo.titleOverlayHeading}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {t.demo.titleOverlayDesc}
                  </p>
                  <button
                    type="button"
                    onClick={startFreshRun}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-neutral-950 font-bold text-sm sm:text-base transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-neutral-950" aria-hidden="true" />
                    <span>{t.demo.startDemoBtn}</span>
                  </button>
                </div>
              </div>
            )}

            {/* LEVEL CLEAR OVERLAY */}
            {gameState === 'LEVEL_CLEAR' && (
              <div className="absolute inset-0 bg-[#0B0E17]/88 backdrop-blur-[2px] flex items-center justify-center p-4">
                <div className="max-w-md w-full rounded-2xl bg-[#181D2B] border border-emerald-400/35 p-6 text-center space-y-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-400">
                    {t.demo.levelClearTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {t.demo.levelClearSub}
                  </p>
                  <button
                    type="button"
                    onClick={goToNextLevel}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#01875F] hover:bg-[#016D4D] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer"
                  >
                    <span>{t.demo.nextLevelBtn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* VICTORY OVERLAY */}
            {gameState === 'VICTORY' && (
              <div className="absolute inset-0 bg-[#0B0E17]/90 backdrop-blur-[2px] flex items-center justify-center p-4">
                <div className="max-w-md w-full rounded-2xl bg-[#181D2B] border border-[#FACC15]/40 p-6 text-center space-y-4">
                  <Trophy className="w-9 h-9 mx-auto text-[#FACC15]" aria-hidden="true" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {t.demo.victoryTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {t.demo.victorySub}
                  </p>
                  <div className="flex items-center justify-center gap-4 text-xs font-semibold text-neutral-200 tabular-nums">
                    <span>
                      {t.demo.livesLabel}: {lives}/{MAX_LIVES}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.demo.deathsLabel}: {deaths}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={startFreshRun}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-neutral-950 font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>{t.demo.playAgainBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('reviews')
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#01875F] hover:bg-[#016D4D] text-white font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      <Star className="w-4 h-4 fill-white" aria-hidden="true" />
                      <span>{t.demo.rateAfterDemoBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* GAME OVER OVERLAY */}
            {gameState === 'GAME_OVER' && (
              <div className="absolute inset-0 bg-[#0B0E17]/90 backdrop-blur-[2px] flex items-center justify-center p-4">
                <div className="max-w-md w-full rounded-2xl bg-[#181D2B] border border-[#E53935]/45 p-6 text-center space-y-4">
                  <Skull className="w-9 h-9 mx-auto text-[#EF4444]" aria-hidden="true" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {t.demo.gameOverTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {t.demo.gameOverSub}
                  </p>
                  <button
                    type="button"
                    onClick={startFreshRun}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-bold text-sm cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.demo.playAgainBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Authentic Android Touch Controls + Hint */}
          <div className="flex items-center justify-between gap-4 pt-1 select-none">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Move Left"
                onPointerDown={() => {
                  inputRef.current.left = true;
                }}
                onPointerUp={() => {
                  inputRef.current.left = false;
                }}
                onPointerLeave={() => {
                  inputRef.current.left = false;
                }}
                onPointerCancel={() => {
                  inputRef.current.left = false;
                }}
                className="w-16 h-13 sm:w-20 sm:h-14 rounded-xl bg-[#1E2436] active:bg-[#2F3954] border border-white/15 flex items-center justify-center text-white touch-none cursor-pointer"
              >
                <ArrowLeft className="w-6 h-6" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Move Right"
                onPointerDown={() => {
                  inputRef.current.right = true;
                }}
                onPointerUp={() => {
                  inputRef.current.right = false;
                }}
                onPointerLeave={() => {
                  inputRef.current.right = false;
                }}
                onPointerCancel={() => {
                  inputRef.current.right = false;
                }}
                className="w-16 h-13 sm:w-20 sm:h-14 rounded-xl bg-[#1E2436] active:bg-[#2F3954] border border-white/15 flex items-center justify-center text-white touch-none cursor-pointer"
              >
                <ArrowRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <p className="hidden md:block text-xs text-neutral-400 text-center px-2">
              {t.demo.controlsHint}
            </p>

            <button
              type="button"
              aria-label="Jump"
              onPointerDown={() => {
                if (gameStateRef.current === 'TITLE') {
                  startFreshRun();
                } else {
                  inputRef.current.jumpPressed = true;
                }
              }}
              className="w-24 h-13 sm:w-28 sm:h-14 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] active:scale-[0.97] text-neutral-950 font-bold flex items-center justify-center shadow-md touch-none cursor-pointer transition-transform"
            >
              <ArrowUp className="w-7 h-7 stroke-[2.75]" aria-hidden="true" />
            </button>
          </div>

          <p className="md:hidden text-[11px] text-neutral-400 text-center">
            {t.demo.controlsHint}
          </p>
        </div>

        <p className="text-xs text-neutral-500 dark:text-[#8E8E8E] text-center">
          {t.demo.playStoreSoonHint}
        </p>
      </div>
    </section>
  );
};
