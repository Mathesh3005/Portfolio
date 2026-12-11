import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play, RotateCcw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// 5x7 pixel font for HELLO and WORLD
const PIXEL_FONT: Record<string, number[][]> = {
  H: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  E: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  L: [
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  O: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  W: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 1, 1],
    [1, 0, 0, 0, 1],
  ],
  R: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 0, 1],
  ],
  D: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
  ],
};

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
}

export const HelloWorldGame: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const [remainingBricks, setRemainingBricks] = useState(0);

  const gameState = useRef<{
    bricks: Brick[];
    paddleX: number;
    paddleW: number;
    paddleH: number;
    ballX: number;
    ballY: number;
    vx: number;
    vy: number;
    radius: number;
    isRunning: boolean;
  }>({
    bricks: [],
    paddleX: 350,
    paddleW: 110,
    paddleH: 10,
    ballX: 405,
    ballY: 360,
    vx: 3.4,
    vy: -3.8,
    radius: 7,
    isRunning: false,
  });

  const buildBricks = useCallback((width: number, height: number) => {
    const bricks: Brick[] = [];
    const lines = ['HELLO', 'WORLD'];
    const colsPerWord = 5 * 5 + 4; // 5 letters * 5 cols + 4 spaces
    const blockSize = Math.max(8, Math.min(18, Math.floor(width / 46)));
    const gap = Math.max(2, Math.floor(blockSize * 0.25));
    const cell = blockSize + gap;
    const totalWordW = colsPerWord * cell - gap;
    const startX = (width - totalWordW) / 2;
    const startY = height * 0.16;

    lines.forEach((word, lineIdx) => {
      const yOffset = startY + lineIdx * (7 * cell + blockSize * 1.8);
      word.split('').forEach((char, charIdx) => {
        const matrix = PIXEL_FONT[char];
        if (!matrix) return;
        const xOffset = startX + charIdx * (6 * cell);
        matrix.forEach((row, r) => {
          row.forEach((val, c) => {
            if (val === 1) {
              bricks.push({
                x: xOffset + c * cell,
                y: yOffset + r * cell,
                w: blockSize,
                h: blockSize,
                alive: true,
              });
            }
          });
        });
      });
    });

    gameState.current.bricks = bricks;
    gameState.current.paddleW = Math.max(84, width * 0.13);
    gameState.current.paddleX = width / 2 - gameState.current.paddleW / 2;
    gameState.current.ballX = width / 2;
    gameState.current.ballY = height - 68;
    gameState.current.vx = 3.5;
    gameState.current.vy = -4.0;
    setRemainingBricks(bricks.length);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastWidth = 0;

    const handleResize = () => {
      const nextWidth = canvas.offsetWidth;
      if (lastWidth > 0 && Math.abs(nextWidth - lastWidth) < 2) return;
      lastWidth = nextWidth;
      canvas.width = nextWidth;
      canvas.height = canvas.offsetHeight;
      buildBricks(canvas.width, canvas.height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let animId: number;

    const loop = () => {
      const s = gameState.current;
      const w = canvas.width;
      const h = canvas.height;
      const paddleY = h - 38;

      ctx.clearRect(0, 0, w, h);

      // Update physics only when playing
      if (s.isRunning) {
        s.ballX += s.vx;
        s.ballY += s.vy;

        // Wall collisions
        if (s.ballX - s.radius < 0) {
          s.ballX = s.radius;
          s.vx = Math.abs(s.vx);
        } else if (s.ballX + s.radius > w) {
          s.ballX = w - s.radius;
          s.vx = -Math.abs(s.vx);
        }
        if (s.ballY - s.radius < 0) {
          s.ballY = s.radius;
          s.vy = Math.abs(s.vy);
        }

        // Paddle collision
        if (
          s.ballY + s.radius >= paddleY &&
          s.ballY - s.radius <= paddleY + s.paddleH &&
          s.ballX >= s.paddleX - s.radius &&
          s.ballX <= s.paddleX + s.paddleW + s.radius &&
          s.vy > 0
        ) {
          const hitPos =
            (s.ballX - (s.paddleX + s.paddleW / 2)) / (s.paddleW / 2);
          s.vx = hitPos * 5.2;
          s.vy = -Math.abs(s.vy);
        }

        // Brick collisions
        let hitCount = 0;
        for (let i = 0; i < s.bricks.length; i++) {
          const b = s.bricks[i];
          if (!b.alive) continue;
          if (
            s.ballX + s.radius > b.x &&
            s.ballX - s.radius < b.x + b.w &&
            s.ballY + s.radius > b.y &&
            s.ballY - s.radius < b.y + b.h
          ) {
            b.alive = false;
            s.vy = -s.vy;
            hitCount++;
            break;
          }
        }
        if (hitCount > 0) {
          const left = s.bricks.filter((b) => b.alive).length;
          setRemainingBricks(left);
          if (left === 0) {
            s.isRunning = false;
            setPlaying(false);
          }
        }

        // Bottom reset (no game over frustration — bounces or resets cleanly)
        if (s.ballY - s.radius > h) {
          s.ballX = s.paddleX + s.paddleW / 2;
          s.ballY = paddleY - 16;
          s.vy = -Math.abs(s.vy);
        }
      }

      // Draw pixel bricks
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < s.bricks.length; i++) {
        const b = s.bricks[i];
        if (b.alive) {
          ctx.fillRect(b.x, b.y, b.w, b.h);
        }
      }

      // Draw ball
      ctx.beginPath();
      ctx.arc(s.ballX, s.ballY, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Draw paddle pill
      ctx.beginPath();
      ctx.roundRect(s.paddleX, paddleY, s.paddleW, s.paddleH, 999);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [buildBricks]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.game-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if ('touches' in e && e.touches.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const clientX =
      'touches' in e ? e.touches[0].clientX : e.clientX;
    const relX = clientX - rect.left;
    const s = gameState.current;
    s.paddleX = Math.max(
      0,
      Math.min(canvas.width - s.paddleW, relX - s.paddleW / 2)
    );
  };

  const togglePlay = () => {
    const s = gameState.current;
    if (remainingBricks === 0 && canvasRef.current) {
      buildBricks(canvasRef.current.width, canvasRef.current.height);
    }
    s.isRunning = !s.isRunning;
    setPlaying(s.isRunning);
  };

  const handleReset = () => {
    if (!canvasRef.current) return;
    gameState.current.isRunning = false;
    setPlaying(false);
    buildBricks(canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-black border-t border-white/10">
      <div className="site-container">
        {/* Top bar */}
        <div className="game-reveal flex items-center justify-between mb-6">
          <p className="font-mono-tech text-xs text-neutral-400">
            Break it if you can. It still ships.
          </p>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </div>
        </div>

        {/* Game Canvas */}
        <div className="game-reveal relative w-full h-[380px] sm:h-[460px] md:h-[520px] bg-black rounded-2xl border border-white/10 overflow-hidden">
          <canvas
            ref={canvasRef}
            onMouseMove={handlePointerMove}
            onTouchMove={handlePointerMove}
            className="w-full h-full block cursor-ew-resize"
          />

          {/* Bottom-Right Play / Reset Controls */}
          <div className="absolute bottom-5 right-5 flex items-center gap-2.5">
            {playing && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset bricks"
                className="btn-square-dark"
              >
                <RotateCcw size={13} />
                <span>RESET</span>
              </button>
            )}
            <button
              type="button"
              onClick={togglePlay}
              className="btn-square-dark"
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
              <span>
                {playing
                  ? 'PAUSE'
                  : remainingBricks === 0
                  ? 'REPLAY'
                  : 'PLAY'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
