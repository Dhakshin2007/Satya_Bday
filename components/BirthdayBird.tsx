import React, { useRef, useEffect, useState, useCallback } from 'react';
import { GameState } from '../types';
import { FLAPPY_FACE_IMAGE_URL, PIPE_LABELS, FALLBACK_IMAGE_URL } from '../constants';
import { playJumpSound, playScoreSound, playDieSound } from '../utils/audio';

const CANVAS_WIDTH = 320;
const CANVAS_HEIGHT = 480;

// GAME BALANCING - TURBO MODE
// Speed is doubled, but gaps are wider and gravity is snappier to keep it playable.
const GRAVITY = 0.25;       // Heavier gravity for snappier feeling
const JUMP = -4.6;          // Stronger jump to fight gravity
const PIPE_SPEED = 3.0;     // 2x Speed (was 1.5)
const PIPE_SPAWN_RATE = 90; // Spawn more often (was 200) to match speed
const PIPE_GAP = 195;       // Wider gap (was 170) to be fair at high speed

interface Pipe {
  x: number;
  y: number;
  width: number;
  gap: number;
  passed: boolean;
  label: string;
}

const INSULTS_LOW = [
  "my toaster plays better than this.",
  "did you forget to turn on your brain?",
  "that performance was legally actionable.",
  "reflexes of a sedated sloth.",
  "just embarrassing. delete the browser."
];

const INSULTS_MID = [
  "mediocrity is your passion, isn't it?",
  "wow, you did the bare minimum. congrats.",
  "impressive... for a toddler.",
  "you're trying so hard, it's cute.",
  "consistently average. just like your gpa."
];

const INSULTS_HIGH = [
  "go touch grass, you have no life.",
  "finally, a skill that pays $0.",
  "imagine being this good at a bird game.",
  "main character energy (derogatory).",
  "you peaked here. it's all downhill now."
];

const BirthdayBird: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [shakeScreen, setShakeScreen] = useState(false);
  
  // Player Name Logic
  const [playerName, setPlayerName] = useState('');
  const [isNameEntered, setIsNameEntered] = useState(false);
  const [insult, setInsult] = useState('');

  // Game Mutable State
  const birdY = useRef(CANVAS_HEIGHT / 2);
  const birdVelocity = useRef(0);
  const pipes = useRef<Pipe[]>([]);
  const frameCount = useRef(0);
  const requestRef = useRef<number>(0);
  const faceImage = useRef<HTMLImageElement | null>(null);

  // Load Image
  useEffect(() => {
    const img = new Image();
    img.src = FLAPPY_FACE_IMAGE_URL;
    img.onload = () => { faceImage.current = img; };
    img.onerror = () => {
        const fallback = new Image();
        fallback.src = FALLBACK_IMAGE_URL;
        fallback.onload = () => { faceImage.current = fallback; };
    }
  }, []);

  const resetGame = () => {
    birdY.current = CANVAS_HEIGHT / 2;
    birdVelocity.current = 0;
    pipes.current = [];
    frameCount.current = 0;
    setScore(0);
    setGameState(GameState.PLAYING);
    setShakeScreen(false);
    playJumpSound();
  };

  const jump = useCallback(() => {
    if (gameState === GameState.PLAYING) {
      birdVelocity.current = JUMP;
      playJumpSound();
    }
  }, [gameState]);

  const generateInsult = (finalScore: number) => {
    let text = "";
    if (finalScore < 5) text = INSULTS_LOW[Math.floor(Math.random() * INSULTS_LOW.length)];
    else if (finalScore < 15) text = INSULTS_MID[Math.floor(Math.random() * INSULTS_MID.length)];
    else text = INSULTS_HIGH[Math.floor(Math.random() * INSULTS_HIGH.length)];
    setInsult(text);
  };

  const handleGameOver = () => {
    setGameState(GameState.GAME_OVER);
    playDieSound();
    setShakeScreen(true);
    generateInsult(score);
    setTimeout(() => setShakeScreen(false), 500);
  };

  const handleStartGame = () => {
    if (!playerName.trim()) return;
    setIsNameEntered(true);
    resetGame();
  };

  // Main Game Loop
  const loop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear Screen - Deep Navy
    ctx.fillStyle = '#020617'; 
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Draw Stars
    ctx.fillStyle = '#ffffff';
    for(let i=0; i<20; i++) {
        const x = (i * 37 + frameCount.current * 0.2) % CANVAS_WIDTH;
        const y = (i * 91) % CANVAS_HEIGHT;
        ctx.globalAlpha = Math.sin(frameCount.current * 0.05 + i) * 0.5 + 0.5;
        ctx.fillRect(x, y, 2, 2);
    }
    ctx.globalAlpha = 1.0;

    if (gameState === GameState.PLAYING) {
      birdVelocity.current += GRAVITY;
      birdY.current += birdVelocity.current;

      // Spawn Pipes
      if (frameCount.current % PIPE_SPAWN_RATE === 0) {
        const minPipeHeight = 60;
        const maxPipeY = CANVAS_HEIGHT - minPipeHeight - PIPE_GAP;
        const pipeY = Math.floor(Math.random() * (maxPipeY - minPipeHeight + 1)) + minPipeHeight;
        
        pipes.current.push({
          x: CANVAS_WIDTH,
          y: pipeY,
          width: 60,
          gap: PIPE_GAP,
          passed: false,
          label: PIPE_LABELS[Math.floor(Math.random() * PIPE_LABELS.length)]
        });
      }

      // Move Pipes
      pipes.current.forEach(pipe => { pipe.x -= PIPE_SPEED; });
      if (pipes.current.length > 0 && pipes.current[0].x < -65) pipes.current.shift();

      // Collision
      const birdRadius = 20; 
      const birdTop = birdY.current - birdRadius + 8;
      const birdBottom = birdY.current + birdRadius - 8;
      const birdLeft = 50 - birdRadius + 8;
      const birdRight = 50 + birdRadius - 8;

      if (birdBottom >= CANVAS_HEIGHT || birdTop <= 0) handleGameOver();

      pipes.current.forEach(pipe => {
        if (birdRight > pipe.x && birdLeft < pipe.x + pipe.width && (birdTop < pipe.y || birdBottom > pipe.y + pipe.gap)) {
          handleGameOver();
        }
        if (!pipe.passed && birdLeft > pipe.x + pipe.width) {
          pipe.passed = true;
          setScore(prev => {
            const newScore = prev + 1;
            setHighScore(h => Math.max(h, newScore));
            return newScore;
          });
          playScoreSound();
        }
      });
      frameCount.current++;
    }

    // DRAWING PIPES
    pipes.current.forEach(pipe => {
      const gradient = ctx.createLinearGradient(pipe.x, 0, pipe.x + pipe.width, 0);
      gradient.addColorStop(0, '#0e7490');
      gradient.addColorStop(0.5, '#22d3ee');
      gradient.addColorStop(1, '#0e7490');

      ctx.fillStyle = gradient;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#06b6d4';
      
      ctx.fillRect(pipe.x, 0, pipe.width, pipe.y);
      ctx.fillRect(pipe.x, pipe.y + pipe.gap, pipe.width, CANVAS_HEIGHT - (pipe.y + pipe.gap));
      
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#cffafe';
      ctx.lineWidth = 1;
      ctx.strokeRect(pipe.x, 0, pipe.width, pipe.y);
      ctx.strokeRect(pipe.x, pipe.y + pipe.gap, pipe.width, CANVAS_HEIGHT - (pipe.y + pipe.gap));

      ctx.fillStyle = '#cffafe';
      ctx.font = 'bold 10px "Space Grotesk"';
      ctx.textAlign = 'center';
      ctx.fillText(pipe.label, pipe.x + pipe.width/2, pipe.y + pipe.gap + 25);
    });

    // Draw Bird
    ctx.save();
    ctx.translate(50, birdY.current);
    const rotation = Math.min(Math.PI / 4, Math.max(-Math.PI / 4, (birdVelocity.current * 0.05)));
    ctx.rotate(rotation);
    ctx.shadowBlur = 25;
    ctx.shadowColor = '#facc15';
    
    if (faceImage.current) {
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.fillStyle = '#facc15';
        ctx.fill();
        ctx.clip();
        ctx.drawImage(faceImage.current, -24, -24, 48, 48);
    } else {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    requestRef.current = requestAnimationFrame(loop);
  }, [gameState, isNameEntered]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(loop);
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  }, [loop]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') { 
        e.preventDefault(); 
        if (gameState === GameState.PLAYING) jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump, gameState]);

  return (
    <div className="flex flex-col items-center w-full px-4">
        <h2 className="text-2xl md:text-3xl font-god font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-cyan-400 animate-shine text-center">
            FLAPPY SATYA
        </h2>
        
        <div ref={containerRef} className={`relative rounded-xl overflow-hidden border-2 border-cyan-500/30 shadow-[0_0_40px_rgba(6,182,212,0.15)] ${shakeScreen ? 'animate-shake-hard' : ''}`} style={{ maxWidth: '320px', width: '100%' }}>
            
            <div style={{ paddingBottom: '150%' }}></div>
            
            <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                onClick={jump}
                className="absolute inset-0 w-full h-full bg-slate-950 cursor-pointer touch-manipulation"
            />
            
            <div className="absolute top-4 left-4 font-god text-3xl text-white drop-shadow-md z-10 pointer-events-none">
                {score}
            </div>

            {/* NAME INPUT OVERLAY */}
            {!isNameEntered && (
              <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-30">
                <div className="mb-6">
                  <div className="w-16 h-16 rounded-full bg-slate-800 mx-auto mb-4 border border-cyan-500 flex items-center justify-center">
                    <span className="text-2xl">🔒</span>
                  </div>
                  <h3 className="text-xl font-god font-bold text-cyan-400">SECURITY CHECK</h3>
                  <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest">Identify Yourself</p>
                </div>
                <input 
                  type="text" 
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="ENTER NAME..."
                  maxLength={12}
                  className="bg-slate-900 border border-slate-700 text-white text-center py-3 px-4 rounded-sm w-full mb-4 focus:border-cyan-500 focus:outline-none font-mono uppercase tracking-widest"
                />
                <button 
                  onClick={handleStartGame}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-sm uppercase tracking-widest text-xs transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!playerName.trim()}
                >
                  Access System
                </button>
              </div>
            )}

            {/* START SCREEN OVERLAY */}
            {isNameEntered && gameState === GameState.START && (
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
                  <h2 className="text-3xl font-god text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] animate-pulse mb-2">ASCEND</h2>
                  <p className="text-slate-400 font-mono text-xs tracking-widest bg-slate-950/50 px-3 py-1 rounded">TAP TO EVADE REALITY</p>
               </div>
            )}

            {/* GAME OVER SCREEN */}
            {gameState === GameState.GAME_OVER && (
                <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-30 animate-in fade-in zoom-in duration-300">
                    <h3 className="text-3xl font-god font-bold text-red-500 mb-1">WASTED</h3>
                    <p className="text-[10px] text-red-400/70 uppercase tracking-[0.3em] mb-6">System Failure</p>
                    
                    <div className="bg-slate-900/80 border border-red-900/50 p-4 rounded-sm mb-6 w-full">
                      <p className="text-slate-300 font-mono text-sm leading-relaxed">
                        "Hey <span className="text-white font-bold">{playerName}</span>, {insult} Your score is <span className="text-red-400 font-bold">{score}</span>."
                      </p>
                    </div>

                    <div className="flex gap-4 w-full justify-center mb-8">
                        <div className="text-center">
                             <p className="text-[10px] text-slate-500 uppercase tracking-widest">Score</p>
                             <p className="text-2xl font-bold text-white font-god">{score}</p>
                        </div>
                        <div className="w-[1px] bg-slate-800"></div>
                        <div className="text-center">
                             <p className="text-[10px] text-amber-500 uppercase tracking-widest">Best</p>
                             <p className="text-2xl font-bold text-amber-400 font-god">{highScore}</p>
                        </div>
                    </div>
                    <button 
                        onClick={(e) => { e.stopPropagation(); resetGame(); }}
                        className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-8 rounded-none border border-red-400 transition-all hover:shadow-[0_0_20px_rgba(248,113,113,0.6)] font-god tracking-widest text-sm"
                    >
                        TRY AGAIN (WHY?)
                    </button>
                </div>
            )}
        </div>
        <p className="mt-6 text-slate-600 text-[10px] tracking-[0.3em] uppercase">
          {isNameEntered ? `Logged in as: ${playerName}` : "System Locked"}
        </p>
    </div>
  );
};

export default BirthdayBird;