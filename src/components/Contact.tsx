import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-[#050505] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Flowing Dark Liquid Wave Background matching 00:54 - 00:58 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-45">
        <svg
          className="liquid-bg-layer w-[115%] h-[115%] -left-[7%] -top-[7%] absolute"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <radialGradient id="smoke1" cx="30%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#262626" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="smoke2" cx="75%" cy="60%" r="55%">
              <stop offset="0%" stopColor="#1f1f1f" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="800" fill="#050505" />
          <path
            d="M-80 320 C 260 140, 560 480, 920 260 C 1180 100, 1340 280, 1520 200 L 1520 820 L -80 820 Z"
            fill="url(#smoke1)"
          />
          <path
            d="M-60 540 C 320 380, 680 680, 1080 420 C 1280 290, 1400 440, 1520 380 L 1520 820 L -60 820 Z"
            fill="url(#smoke2)"
          />
        </svg>
      </div>

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 contact-reveal">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 mb-7">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-300">
                AVAILABLE FOR WORK
              </span>
            </div>

            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-tight text-white mb-6">
              Get in touch
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-md mb-8">
              Open for Java Full Stack Developer roles, backend engineering
              opportunities, and collaborative software projects. Connect with me
              directly on LinkedIn or explore my code on GitHub.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-pill-light"
              >
                <Linkedin size={16} />
                <span>Message on LinkedIn</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-pill-outline"
              >
                <Github size={16} />
                <span>GitHub Profile</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right Column: Dark Info Card matching 00:55 - 00:58 */}
          <div className="lg:col-span-6 contact-reveal">
            <div className="rounded-2xl bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 p-7 sm:p-9 divide-y divide-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
              <div className="pb-5">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                  EDUCATION
                </p>
                <p className="text-base sm:text-lg font-medium text-white">
                  {PROFILE.education}
                </p>
              </div>

              <div className="py-5">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                  INSTITUTION
                </p>
                <p className="text-base sm:text-lg font-medium text-white">
                  {PROFILE.college}
                </p>
              </div>

              <div className="py-5">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-1.5">
                  BASED IN
                </p>
                <p className="text-base sm:text-lg font-medium text-white">
                  {PROFILE.location}
                </p>
              </div>

              <div className="pt-5">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-3">
                  ELSEWHERE
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-neutral-300 hover:bg-white hover:text-black transition-all"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center text-neutral-300 hover:bg-white hover:text-black transition-all"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
