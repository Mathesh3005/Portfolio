import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight, FolderKanban } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>('01');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.services-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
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

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="service"
      ref={sectionRef}
      className="py-24 md:py-32 bg-black"
    >
      <div className="site-container">
        {/* Right-aligned giant stacked display heading matching 00:22 */}
        <div className="services-reveal flex justify-end mb-14 md:mb-16">
          <h2 className="font-display uppercase text-right text-5xl sm:text-7xl md:text-8xl leading-[0.88] tracking-[-0.04em] metallic-text select-none">
            WHAT WE
            <br />
            CAN DO
          </h2>
        </div>

        {/* Accordion List */}
        <div className="services-reveal border-t border-white/15">
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            const isHighlighted = isOpen || hoveredId === service.id;

            return (
              <div
                key={service.id}
                data-open={isOpen}
                className="accordion-item border-b border-white/15"
              >
                {/* Header Row */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(service.id)}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`w-full flex items-center justify-between px-4 sm:px-6 py-5 sm:py-6 text-left transition-colors duration-200 cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#d4cfc4] text-black'
                      : 'bg-black text-white'
                  }`}
                >
                  <div className="flex items-center gap-5 sm:gap-10">
                    <span
                      className={`font-mono-tech text-xs sm:text-sm font-medium ${
                        isHighlighted ? 'text-neutral-800' : 'text-neutral-500'
                      }`}
                    >
                      {service.id}
                    </span>
                    <span className="text-base sm:text-xl md:text-2xl font-bold uppercase tracking-tight">
                      {service.title}
                    </span>
                  </div>

                  <ArrowDownRight
                    size={22}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    } ${isHighlighted ? 'text-black' : 'text-neutral-400'}`}
                  />
                </button>

                {/* Expandable 2-Column Detail Panel */}
                <div className="accordion-content bg-[#060606]">
                  <div className="accordion-inner">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-4 sm:px-6 py-8 md:py-10">
                      {/* Left Bullet List */}
                      <div className="md:col-span-6 space-y-3">
                        {service.bullets.map((bullet, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 text-xs sm:text-sm text-neutral-400"
                          >
                            <ArrowRight
                              size={14}
                              className="mt-1 shrink-0 text-neutral-500"
                            />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      {/* Right Description & CTA */}
                      <div className="md:col-span-6 flex flex-col justify-between gap-6">
                        <p className="text-sm sm:text-base leading-relaxed text-[#a8a296]">
                          {service.description}
                        </p>
                        <div>
                          <a
                            href="#project"
                            onClick={(e) => {
                              e.preventDefault();
                              document
                                .getElementById('project')
                                ?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="btn-square-dark"
                          >
                            <FolderKanban size={15} />
                            <span>VIEW PROJECTS</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
