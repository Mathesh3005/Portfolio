import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  Workflow,
  Database,
  Container,
  Activity,
  Table2,
} from 'lucide-react';
import { PROFILE, SHELF_COMPONENTS, ShelfComponentItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CardPreviewGraphic: React.FC<{ item: ShelfComponentItem }> = ({ item }) => {
  switch (item.previewType) {
    case 'auth':
      return (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0b0b0c] rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <Lock size={14} className="text-neutral-300" />
            <span className="font-mono-tech text-[9px] text-emerald-400">
              200 OK
            </span>
          </div>
          <div className="space-y-2 my-auto">
            <div className="h-2 w-3/4 rounded bg-white/15" />
            <div className="h-2 w-1/2 rounded bg-white/10" />
            <div className="mt-3 px-2.5 py-1.5 rounded bg-white/10 font-mono-tech text-[9px] text-neutral-300">
              Bearer eyJhbGciOi...
            </div>
          </div>
        </div>
      );
    case 'pipeline':
      return (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0b0b0c] rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <Workflow size={14} className="text-neutral-300" />
            <span className="font-mono-tech text-[9px] text-[#d4cfc4]">
              DAG
            </span>
          </div>
          <div className="flex items-center justify-between gap-1.5 my-auto">
            <span className="w-8 h-8 rounded-md bg-white/15 border border-white/20" />
            <span className="flex-1 h-[1px] bg-white/25" />
            <span className="w-8 h-8 rounded-md bg-[#d4cfc4]/25 border border-[#d4cfc4]/40" />
            <span className="flex-1 h-[1px] bg-white/25" />
            <span className="w-8 h-8 rounded-md bg-white/10 border border-white/15" />
          </div>
        </div>
      );
    case 'query':
      return (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0b0b0c] rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <Database size={14} className="text-neutral-300" />
            <span className="font-mono-tech text-[9px] text-neutral-400">
              JPA / SQL
            </span>
          </div>
          <div className="font-mono-tech text-[10px] text-neutral-300 space-y-1 my-auto">
            <p className="text-neutral-500">@Entity</p>
            <p>@Table(name = &quot;drives&quot;)</p>
            <p className="text-[#d4cfc4]">JOIN FETCH candidates</p>
          </div>
        </div>
      );
    case 'container':
      return (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0b0b0c] rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <Container size={14} className="text-neutral-300" />
            <span className="font-mono-tech text-[9px] text-neutral-400">
              COMPOSE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            {['api:8080', 'web:5173', 'postgres:5432', 'redis:6379'].map(
              (svc) => (
                <div
                  key={svc}
                  className="px-2 py-1.5 rounded bg-white/5 border border-white/10 font-mono-tech text-[9px] text-neutral-300 text-center"
                >
                  {svc}
                </div>
              )
            )}
          </div>
        </div>
      );
    case 'api':
      return (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0b0b0c] rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <Activity size={14} className="text-neutral-300" />
            <span className="font-mono-tech text-[9px] text-emerald-400">
              REST
            </span>
          </div>
          <div className="font-mono-tech text-[9px] text-neutral-400 space-y-1 my-auto">
            <p>{`{`}</p>
            <p className="pl-2 text-white">&quot;status&quot;: &quot;SUCCESS&quot;,</p>
            <p className="pl-2">&quot;page&quot;: 1</p>
            <p>{`}`}</p>
          </div>
        </div>
      );
    case 'grid':
      return (
        <div className="w-full h-full flex flex-col justify-between p-4 bg-[#0b0b0c] rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <Table2 size={14} className="text-neutral-300" />
            <span className="font-mono-tech text-[9px] text-neutral-400">
              UI GRID
            </span>
          </div>
          <div className="space-y-1.5 my-auto">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center gap-2 px-2 py-1 rounded bg-white/5"
              >
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span className="h-1.5 flex-1 rounded bg-white/15" />
                <span className="h-1.5 w-8 rounded bg-[#d4cfc4]/40" />
              </div>
            ))}
          </div>
        </div>
      );
  }
};

export const ComponentShelf: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastWheelRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.shelf-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const container = shelfRef.current;
    const card = cardRefs.current[activeIndex];
    if (!container || !card) return;
    const targetLeft =
      card.offsetLeft - container.clientWidth / 2 + card.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % SHELF_COMPONENTS.length);
  };

  const prevCard = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SHELF_COMPONENTS.length) % SHELF_COMPONENTS.length
    );
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastWheelRef.current < 160) return;
    if (Math.abs(e.deltaX) > 15 || Math.abs(e.deltaY) > 25) {
      lastWheelRef.current = now;
      if (e.deltaY > 0 || e.deltaX > 0) {
        nextCard();
      } else {
        prevCard();
      }
    }
  };

  return (
    <section
      id="components"
      ref={sectionRef}
      className="py-24 md:py-32 bg-black border-t border-white/10 overflow-hidden"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column matching 00:41 - 00:48 */}
          <div className="lg:col-span-4 shelf-reveal">
            <h2 className="text-4xl sm:text-5xl leading-[1.02] tracking-tight mb-5">
              <span className="font-serif-italic font-normal text-white text-5xl sm:text-6xl">
                Interface{' '}
              </span>
              <span className="font-bold text-white block mt-1">
                parts that behave under pressure.
              </span>
            </h2>

            <p className="text-sm text-neutral-400 leading-relaxed mb-7 max-w-sm">
              {SHELF_COMPONENTS.length} core engineering modules across Spring
              Boot, Hibernate, Docker, and React.js — built for clean
              composition and dependable production behavior.
            </p>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-square-dark w-full sm:w-auto lg:w-52 justify-between"
              >
                <span>BROWSE REPOSITORIES</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-square-dark w-full sm:w-auto lg:w-52 justify-between"
              >
                <span>MESSAGE ME</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Horizontal Card Shelf */}
          <div className="lg:col-span-8 shelf-reveal">
            <div
              ref={shelfRef}
              onWheel={handleWheel}
              className="relative flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth"
            >
              {SHELF_COMPONENTS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 w-[230px] sm:w-[255px] rounded-2xl border p-4 cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-[#141416] border-white/35 scale-[1.02] shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
                        : 'bg-[#0b0b0c] border-white/10 opacity-65 hover:opacity-90'
                    }`}
                  >
                    {/* Preview Box */}
                    <div className="h-[190px] w-full mb-4">
                      <CardPreviewGraphic item={item} />
                    </div>

                    {/* Title & Tag */}
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-bold text-white">
                        {item.name}
                      </h3>
                      <span className="font-mono-tech text-[10px] text-[#d4cfc4]">
                        {item.tag}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-400 leading-relaxed mb-4 line-clamp-2">
                      {item.summary}
                    </p>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500">
                        {item.category}
                      </span>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-white hover:text-[#d4cfc4] transition-colors"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Shelf Controls matching "1 — SCROLL TO SPIN THE SHELF" & "1 / 6" */}
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevCard}
                  aria-label="Previous component"
                  className="p-1.5 rounded border border-white/15 text-neutral-400 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={nextCard}
                  aria-label="Next component"
                  className="p-1.5 rounded border border-white/15 text-neutral-400 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-neutral-500 hidden sm:inline">
                  <ArrowLeft size={10} className="inline mr-1" />
                  CLICK OR SCROLL TO SPIN THE SHELF
                </span>
              </div>

              <span className="font-mono-tech text-xs text-neutral-400">
                {activeIndex + 1} / {SHELF_COMPONENTS.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
