import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Github, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  ready: boolean;
}

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  star: boolean;
  color: string;
}

export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: -10000, y: -10000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !section || !ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let disposed = false;
    let particles: Particle[] = [];
    let portraitReady = false;

    const makeStars = () => {
      const stars: Particle[] = [];
      const count = Math.max(140, Math.floor((width * height) / 2600));
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const a = 0.18 + Math.random() * 0.55;
        stars.push({
          x, y, tx: x, ty: y, vx: 0, vy: 0,
          size: Math.random() * 1.35 + 0.35,
          alpha: a,
          star: true,
          color: `rgba(190,210,255,${a})`,
        });
      }
      return stars;
    };

    const buildPortrait = (img: HTMLImageElement) => {
      const sampleW = 220;
      const sampleH = 220;
      const offscreen = document.createElement('canvas');
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const off = offscreen.getContext('2d', { willReadFrequently: true });
      if (!off) return;

      // Keep the complete uploaded portrait. The supplied photo is square.
      off.fillStyle = '#fff';
      off.fillRect(0, 0, sampleW, sampleH);
      off.drawImage(img, 0, 0, sampleW, sampleH);
      const frame = off.getImageData(0, 0, sampleW, sampleH);
      const data = frame.data;

      // Flood-fill only the near-white backdrop connected to the image edges.
      const visited = new Uint8Array(sampleW * sampleH);
      const queue = new Int32Array(sampleW * sampleH);
      let read = 0;
      let write = 0;
      const isWhite = (p: number) => {
        const i = p * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        return r > 238 && g > 238 && b > 238 && Math.max(r, g, b) - Math.min(r, g, b) < 22;
      };
      const add = (p: number) => {
        if (!visited[p] && isWhite(p)) {
          visited[p] = 1;
          queue[write++] = p;
        }
      };
      for (let x = 0; x < sampleW; x++) {
        add(x);
        add((sampleH - 1) * sampleW + x);
      }
      for (let y = 0; y < sampleH; y++) {
        add(y * sampleW);
        add(y * sampleW + sampleW - 1);
      }
      while (read < write) {
        const p = queue[read++];
        const x = p % sampleW;
        const y = Math.floor(p / sampleW);
        if (x > 0) add(p - 1);
        if (x < sampleW - 1) add(p + 1);
        if (y > 0) add(p - sampleW);
        if (y < sampleH - 1) add(p + sampleW);
      }
      for (let p = 0; p < visited.length; p++) {
        if (visited[p]) data[p * 4 + 3] = 0;
      }
      off.putImageData(frame, 0, 0);

      const pixels = off.getImageData(0, 0, sampleW, sampleH).data;
      const portrait: Particle[] = [];
      const step = 2;
      const scale = Math.min(width * 0.62, height * 0.78);
      const left = width * 0.5 - scale * 0.5;
      const top = height * 0.385 - scale * 0.5;

      for (let y = 0; y < sampleH; y += step) {
        for (let x = 0; x < sampleW; x += step) {
          const i = (y * sampleW + x) * 4;
          const a = pixels[i + 3] / 255;
          if (a < 0.5) continue;
          const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
          const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
          // Dark pixels (hair/jacket) are intentionally retained, not discarded.
          const brightness = 0.48 + lum * 0.48;
          const tx = left + (x / sampleW) * scale;
          const ty = top + (y / sampleH) * scale;
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.max(width, height) * (0.25 + Math.random() * 0.7);
          portrait.push({
            x: width * 0.5 + Math.cos(angle) * distance,
            y: height * 0.38 + Math.sin(angle) * distance,
            tx, ty,
            vx: 0, vy: 0,
            size: 0.85 + brightness * 1.35,
            alpha: brightness,
            star: false,
            color: `rgba(${Math.round(135 + brightness * 80)},${Math.round(170 + brightness * 75)},255,${brightness})`,
          });
        }
      }
      particles = particles.filter((p) => p.star).concat(portrait);
      portraitReady = portrait.length > 100;
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const stars = makeStars();
      particles = stars;
      portraitReady = false;
      if (img.complete && img.naturalWidth > 0) buildPortrait(img);
    };

    const img = new Image();
    img.onload = () => {
      if (!disposed) buildPortrait(img);
    };
    img.onerror = () => {
      console.error('Hero portrait failed to load. Check that public/profile.jpg exists.');
    };
    img.src = `${import.meta.env.BASE_URL}profile.jpg`;

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(section);
    window.addEventListener('resize', resize);

    const render = () => {
      if (disposed) return;
      ctx.clearRect(0, 0, width, height);

      // Fine starfield, like the reference hero.
      for (const p of particles) {
        if (p.star) {
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
          continue;
        }

        if (pointer.current.active) {
          const dx = p.x - pointer.current.x;
          const dy = p.y - pointer.current.y;
          const dist = Math.hypot(dx, dy);
          const radius = 125;
          if (dist < radius && dist > 0.01) {
            const force = (radius - dist) / radius;
            p.vx += (dx / dist) * force * 5.8;
            p.vy += (dy / dist) * force * 5.8;
          }
        }

        // Stronger spring makes the scattered particles visibly assemble.
        p.vx += (p.tx - p.x) * 0.055;
        p.vy += (p.ty - p.y) * 0.055;
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.x += p.vx;
        p.y += p.vy;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = 'rgba(120,170,255,0.5)';
        ctx.shadowBlur = 2.5;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      // Keep portrait state available for debugging without blocking the render.
      if (!portraitReady && img.complete && img.naturalWidth > 0) buildPortrait(img);
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (!ready || !heroTextRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-reveal', { y: 36, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out',
      });
    }, heroTextRef);
    return () => ctx.revert();
  }, [ready]);

  const updatePointer = (clientX: number, clientY: number, element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    pointer.current = { x: clientX - rect.left, y: clientY - rect.top, active: true };
  };

  return (
    <section
      id="home"
      onMouseMove={(e) => updatePointer(e.clientX, e.clientY, e.currentTarget)}
      onMouseLeave={() => { pointer.current.active = false; }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) updatePointer(touch.clientX, touch.clientY, e.currentTarget);
      }}
      onTouchEnd={() => { pointer.current.active = false; }}
      className="relative min-h-screen w-full bg-black flex flex-col justify-end overflow-hidden pb-10 md:pb-14 pt-24"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 z-[1] h-56 pointer-events-none" style={{ background: 'linear-gradient(to top, #000 18%, rgba(0,0,0,.58) 62%, transparent 100%)' }} />
      <div ref={heroTextRef} className="site-container relative z-10">
        <h1 className="hero-reveal opacity-0 translate-y-9 font-display uppercase text-[14vw] sm:text-[13vw] lg:text-[11.5rem] leading-[0.86] tracking-[-0.04em] metallic-text select-none text-center md:text-left">PORTFOLIO</h1>
        <div className="hero-reveal opacity-0 translate-y-9 mt-5 md:mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-baseline gap-2.5 text-xl sm:text-2xl md:text-3xl justify-center md:justify-start">
            <span className="font-bold tracking-tight text-white">{PROFILE.rolePrimary}</span>
            <span className="font-serif-italic text-neutral-300 text-2xl sm:text-3xl md:text-4xl">{PROFILE.roleAccent}</span>
          </div>
          <div className="flex items-center justify-center md:justify-end gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub Profile" className="w-10 h-10 rounded-full border border-white/20 bg-[#111]/90 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-200"><Github size={17} /></a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-pill-outline"><Mail size={15} /><span>Contact</span><ArrowUpRight size={14} className="opacity-70" /></a>
          </div>
        </div>
      </div>
    </section>
  );
};
