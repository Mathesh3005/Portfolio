import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Braces,
  Code2,
  Container,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Server,
  Terminal,
} from 'lucide-react';
import { SKILLS_ROWS, SkillItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const getSkillIcon = (skill: SkillItem) => {
  const name = skill.name.toLowerCase();
  if (name.includes('docker')) return <Container size={14} className="text-neutral-400" />;
  if (name.includes('git')) return <GitBranch size={14} className="text-neutral-400" />;
  if (name.includes('mysql') || name.includes('postgres'))
    return <Database size={14} className="text-neutral-400" />;
  if (name.includes('spring') || name.includes('hibernate') || name.includes('rest'))
    return <Server size={14} className="text-neutral-400" />;
  if (name.includes('react') || name.includes('html') || name.includes('css'))
    return <Globe size={14} className="text-neutral-400" />;
  if (name.includes('data structures'))
    return <Cpu size={14} className="text-neutral-400" />;
  if (name.includes('javascript'))
    return <Braces size={14} className="text-neutral-400" />;
  if (name === 'c' || name === 'c++')
    return <Terminal size={14} className="text-neutral-400" />;
  if (name === 'java') return <Layers size={14} className="text-neutral-400" />;
  return <Code2 size={14} className="text-neutral-400" />;
};

export const StackMarquee: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stack-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-14 md:py-20 bg-black overflow-hidden">
      <div className="site-container mb-7 stack-reveal">
        <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-neutral-500">
          THE STACK
        </p>
      </div>

      {/* 4 Alternating Infinite Marquee Rows matching 00:19 - 00:22 */}
      <div className="stack-reveal marquee-wrapper marquee-fade-mask flex flex-col gap-3.5">
        {SKILLS_ROWS.map((row, rowIndex) => {
          const isEven = rowIndex % 2 === 0;
          // Duplicate items enough times for seamless infinite scroll
          const loopItems = [...row, ...row, ...row, ...row];

          return (
            <div key={rowIndex} className="w-full overflow-hidden">
              <div
                className={
                  isEven ? 'animate-marquee-left' : 'animate-marquee-right'
                }
              >
                {loopItems.map((skill, idx) => (
                  <div
                    key={`${rowIndex}-${idx}`}
                    className="mx-1.5 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#111111] border border-white/10 hover:border-white/30 hover:bg-[#181818] transition-colors shrink-0"
                  >
                    {getSkillIcon(skill)}
                    <span className="text-xs sm:text-sm font-medium text-neutral-200 whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
