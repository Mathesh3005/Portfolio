import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ProjectDeviceMockup: React.FC<{ project: ProjectItem }> = ({ project }) => {
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl bg-[#070707] border border-white/10 overflow-hidden p-5 sm:p-8 flex items-center justify-center group">
      {/* Studio spotlight glow matching 00:33 - 00:41 */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-80 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.11) 0%, rgba(20,20,20,0.4) 45%, #050505 80%)',
        }}
      />

      {/* Sleek Laptop / App Frame */}
      <div className="relative z-10 w-full max-w-[440px] rounded-xl bg-[#0f0f10] border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.85)] overflow-hidden transform transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#161618] border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
          </div>
          <span className="font-mono-tech text-[10px] tracking-wider uppercase text-neutral-400">
            {project.titleMain}
            {project.titleAccent}
          </span>
          <span className="w-8" />
        </div>

        {/* Project-Specific UI Preview */}
        <div className="p-4 sm:p-5 bg-[#0c0c0d] min-h-[215px] flex flex-col justify-between gap-4">
          {project.mockupType === 'campusflow' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono-tech uppercase text-neutral-500">
                    Placement Portal
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Campus Recruitment Drives
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-mono-tech text-neutral-200">
                  Spring Boot API
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {['Eligibility', 'Shortlist', 'Interviews'].map((stage, i) => (
                  <div
                    key={stage}
                    className="rounded-lg bg-[#151517] border border-white/10 p-2.5"
                  >
                    <p className="text-[10px] text-neutral-500">{stage}</p>
                    <div className="mt-2 h-1.5 w-full rounded bg-neutral-800 overflow-hidden">
                      <div
                        className="h-full bg-white/80 rounded"
                        style={{ width: `${80 - i * 18}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg bg-[#141416] border border-white/10 p-3 flex items-center justify-between">
                <span className="text-xs text-neutral-300">
                  Student Profile & Drive Tracker
                </span>
                <span className="text-[10px] font-mono-tech text-[#d4cfc4]">
                  ACTIVE
                </span>
              </div>
            </>
          )}

          {project.mockupType === 'flowforge' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono-tech uppercase text-neutral-500">
                    Automation Engine
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Workflow Orchestration
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#d4cfc4]/15 text-[10px] font-mono-tech text-[#d4cfc4]">
                  PIPELINE
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 py-3">
                {['Trigger', 'Rule Engine', 'Action Node'].map((node, i) => (
                  <React.Fragment key={node}>
                    <div className="flex-1 rounded-lg bg-[#151517] border border-white/15 p-2.5 text-center">
                      <p className="text-[10px] font-mono-tech text-neutral-400">
                        0{i + 1}
                      </p>
                      <p className="text-xs font-medium text-white mt-0.5">
                        {node}
                      </p>
                    </div>
                    {i < 2 && (
                      <div className="w-4 h-[1px] bg-neutral-600 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="rounded-lg bg-[#141416] border border-white/10 p-3 flex items-center justify-between">
                <span className="text-xs text-neutral-300">
                  PostgreSQL State Persistence
                </span>
                <span className="text-[10px] font-mono-tech text-neutral-400">
                  DOCKERIZED
                </span>
              </div>
            </>
          )}

          {project.mockupType === 'cpms' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono-tech uppercase text-neutral-500">
                    Enterprise Workspace
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Project &amp; Milestone Board
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-mono-tech text-neutral-200">
                  Hibernate ORM
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { title: 'Backend Service Layer', tag: 'IN PROGRESS' },
                  { title: 'Role & Team Assignment', tag: 'VERIFIED' },
                  { title: 'Sprint Delivery Matrix', tag: 'TRACKED' },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between rounded-lg bg-[#151517] border border-white/10 px-3 py-2"
                  >
                    <span className="text-xs text-neutral-200">{row.title}</span>
                    <span className="font-mono-tech text-[10px] text-neutral-400">
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {project.mockupType === 'nirai' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono-tech uppercase text-neutral-500">
                    Dispatch Console
                  </p>
                  <p className="text-sm font-semibold text-white">
                    First Response Ecosystem
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-mono-tech text-white">
                  LIVE SYNC
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg bg-[#151517] border border-white/10 p-3">
                  <p className="text-[10px] font-mono-tech text-neutral-500">
                    INCIDENT INTAKE
                  </p>
                  <p className="text-xs text-neutral-200 mt-1">
                    Structured Alert Routing
                  </p>
                </div>
                <div className="rounded-lg bg-[#151517] border border-white/10 p-3">
                  <p className="text-[10px] font-mono-tech text-neutral-500">
                    RESPONDER VIEW
                  </p>
                  <p className="text-xs text-neutral-200 mt-1">
                    Status &amp; Coordination
                  </p>
                </div>
              </div>
              <div className="rounded-lg bg-[#141416] border border-white/10 p-3 flex items-center justify-between">
                <span className="text-xs text-neutral-300">
                  Spring Boot + PostgreSQL Core
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-header-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.project-header-reveal',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.project-row-reveal').forEach((row) => {
        gsap.fromTo(
          row,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="project" ref={sectionRef} className="py-24 md:py-32 bg-black">
      <div className="site-container">
        {/* Top Asymmetric Section Header matching 00:32 - 00:33 */}
        <div className="project-header-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 md:pb-20 border-b border-white/10">
          <div className="lg:col-span-6">
            <h2 className="leading-[0.92] tracking-[-0.04em] select-none">
              <span className="font-display uppercase text-5xl sm:text-7xl md:text-8xl metallic-text">
                SELECTED{' '}
              </span>
              <span className="font-serif-italic text-5xl sm:text-7xl md:text-8xl text-neutral-200 font-normal">
                work
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-5">
            <p className="text-sm sm:text-base text-neutral-400 max-w-md lg:text-right leading-relaxed">
              Full-stack platforms and backend-driven systems built with Java,
              Spring Boot, React.js, and relational databases—engineered for
              clarity and real-world workflows.
            </p>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn-pill-outline"
            >
              <span>View GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Alternating 2-Column Project Showcases matching 00:33 - 00:41 */}
        <div className="divide-y divide-white/10">
          {PROJECTS.map((project, index) => {
            const imageFirst = index % 2 === 0;

            return (
              <div
                key={project.id}
                className="project-row-reveal py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Visual Mockup Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ProjectDeviceMockup project={project} />
                </div>

                {/* Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-neutral-500 block mb-3">
                    {project.id}
                  </span>

                  <h3 className="text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tight mb-2">
                    <span className="font-display uppercase text-white">
                      {project.titleMain}{' '}
                    </span>
                    <span className="font-serif-italic text-neutral-300 font-normal">
                      {project.titleAccent}
                    </span>
                  </h3>

                  <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-neutral-400 mb-5">
                    {project.subtitle}
                  </p>

                  <p className="text-sm sm:text-base leading-relaxed text-neutral-400 mb-6 max-w-xl">
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-xs text-neutral-300 font-mono-tech"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill-outline"
                    >
                      <Github size={15} />
                      <span>GitHub</span>
                      <ArrowUpRight size={14} className="opacity-70" />
                    </a>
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
