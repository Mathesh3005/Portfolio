import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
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
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black border-t border-white/5"
    >
      <div className="site-container">
        {/* Eyebrow */}
        <p className="about-reveal font-mono-tech text-[11px] tracking-[0.22em] uppercase text-neutral-500 mb-6">
          ABOUT ME
        </p>

        {/* Asymmetric 2-Column Layout matching 00:17 - 00:19 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Giant Intro Display Heading */}
          <div className="lg:col-span-5 about-reveal">
            <h2 className="font-display text-7xl sm:text-8xl md:text-[7rem] lg:text-[8rem] leading-[0.9] tracking-[-0.04em] metallic-text select-none">
              Intro
            </h2>
          </div>

          {/* Right: Rounded Dark Bio Card */}
          <div className="lg:col-span-7 about-reveal">
            <div className="rounded-2xl bg-[#111111] border border-white/10 p-7 sm:p-10 md:p-11 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <p className="text-base sm:text-lg leading-relaxed text-neutral-300 font-normal">
                Hey, I&apos;m <strong className="text-white font-semibold">Mathesh S.</strong>, a{' '}
                <strong className="text-white font-semibold">Java Full Stack Developer</strong>{' '}
                pursuing{' '}
                <strong className="text-white font-semibold">
                  B.E. Computer Science and Engineering (Cyber Security)
                </strong>{' '}
                at{' '}
                <strong className="text-white font-semibold">
                  Sethu Institute of Technology
                </strong>
                . I build end-to-end web applications powered by{' '}
                <strong className="text-white font-semibold">
                  Java, Spring Boot, Spring Framework, Hibernate, and React.js
                </strong>
                , backed by relational databases in{' '}
                <strong className="text-white font-semibold">MySQL and PostgreSQL</strong>. With a
                strong foundation in{' '}
                <strong className="text-white font-semibold">
                  C, C++, Data Structures and Algorithms
                </strong>
                , and containerized workflows using{' '}
                <strong className="text-white font-semibold">Docker</strong>, I focus on writing
                clean, structured, and reliable software from REST API to user interface.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
