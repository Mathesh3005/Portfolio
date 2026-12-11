import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const NAME_LETTERS = ['M', 'A', 'T', 'H', 'E', 'S', 'H'];
const PORTFOLIO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const impactFlashRef = useRef<HTMLDivElement>(null);
  const nameGroupRef = useRef<HTMLDivElement>(null);
  const portfolioGroupRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const finish = () => {
      document.body.style.overflow = prevOverflow;
      setDone(true);
      onCompleteRef.current();
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finish,
      });

      // Stage 1: Dark-to-spotlight fade & glowing white horizontal disc near lower center (~0.65s)
      tl.fromTo(
        spotlightRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      ).fromTo(
        discRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.7)' }
      );

      // Stage 2: Rapid vertical metallic bar drop from top center to disc + impact flash (~0.55s)
      tl.fromTo(
        barRef.current,
        { y: -260, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.in' }
      )
        .fromTo(
          impactFlashRef.current,
          { scale: 0.3, opacity: 0.9 },
          { scale: 2.4, opacity: 0, duration: 0.28, ease: 'power2.out' }
        )
        .to(
          [discRef.current, barRef.current],
          { scale: 0.25, opacity: 0, duration: 0.2, ease: 'power2.in' },
          '<'
        );

      // Stage 3: Giant metallic MATHESH letters tumble/rotate in from above with bounce (~0.95s)
      const nameChars = nameGroupRef.current?.querySelectorAll('.preloader-char');
      if (nameChars) {
        tl.fromTo(
          nameChars,
          {
            y: -150,
            opacity: 0,
            rotation: (i) => (i % 2 === 0 ? -42 : 42),
            scale: 0.68,
          },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.045,
            ease: 'back.out(1.55)',
          },
          '-=0.05'
        );
      }

      // Stage 4: Morph MATHESH into giant metallic PORTFOLIO, hold, then slide down into Hero (~1.45s)
      tl.to(nameGroupRef.current, {
        opacity: 0,
        scale: 0.92,
        y: -14,
        duration: 0.28,
        delay: 0.24,
        ease: 'power2.in',
      });

      const portfolioChars =
        portfolioGroupRef.current?.querySelectorAll('.preloader-char');
      if (portfolioChars) {
        tl.fromTo(
          portfolioGroupRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.04 },
          '-=0.08'
        ).fromTo(
          portfolioChars,
          { y: 36, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.42,
            stagger: 0.025,
            ease: 'power3.out',
          }
        );
      }

      tl.to(portfolioGroupRef.current, {
        y: 140,
        opacity: 0,
        duration: 0.48,
        delay: 0.26,
        ease: 'power3.inOut',
      }).to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
        },
        '-=0.25'
      );
    }, containerRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden select-none"
    >
      {/* Subtle center radial spotlight */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.14) 0%, rgba(15,15,15,0.95) 36%, #000000 72%)',
        }}
      />

      {/* Glowing horizontal disc/ellipse near lower center */}
      <div
        ref={discRef}
        className="absolute top-[58%] w-20 h-5 rounded-full bg-gradient-to-b from-white via-neutral-200 to-neutral-500 shadow-[0_0_30px_rgba(255,255,255,0.45)] opacity-0"
      />

      {/* Rapid vertical metallic bar */}
      <div
        ref={barRef}
        className="absolute top-[41%] w-5 h-28 rounded-sm bg-gradient-to-b from-neutral-700 via-neutral-300 to-white shadow-[0_0_18px_rgba(255,255,255,0.25)] opacity-0"
      />

      {/* Impact flash ring on bar-to-disc collision */}
      <div
        ref={impactFlashRef}
        className="absolute top-[56%] w-24 h-8 rounded-full bg-white/70 blur-md pointer-events-none opacity-0"
      />

      {/* MATHESH */}
      <div
        ref={nameGroupRef}
        className="relative z-10 flex items-center justify-center gap-1 sm:gap-2"
      >
        {NAME_LETTERS.map((char, idx) => (
          <span
            key={idx}
            className="preloader-char inline-block font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-none tracking-tight metallic-text opacity-0"
          >
            {char}
          </span>
        ))}
      </div>

      {/* PORTFOLIO */}
      <div
        ref={portfolioGroupRef}
        className="absolute z-10 flex items-center justify-center gap-0.5 sm:gap-1 opacity-0"
      >
        {PORTFOLIO_LETTERS.map((char, idx) => (
          <span
            key={idx}
            className="preloader-char inline-block font-display text-5xl sm:text-7xl md:text-8xl lg:text-[8.5rem] leading-none tracking-tight metallic-text"
          >
            {char}
          </span>
        ))}
      </div>

      {/* Subtle skip control */}
      <button
        type="button"
        onClick={() => {
          document.body.style.overflow = '';
          setDone(true);
          onCompleteRef.current();
        }}
        className="absolute bottom-6 right-6 z-20 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-neutral-500 hover:text-[#d4cfc4] transition-colors cursor-pointer"
      >
        Skip Intro
      </button>
    </div>
  );
};
