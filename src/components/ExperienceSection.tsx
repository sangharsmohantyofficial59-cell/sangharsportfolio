// src/components/ExperienceSection.tsx
import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ProjectNode {
  id: string;
  title: string;
  description: string;
  details: string[];
  tech?: string[];
  metrics?: { label: string; value: string }[];
}

interface RouteStop {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  projects?: ProjectNode[];
}

const journey: RouteStop[] = [
  {
    id: '01',
    year: '2025 - PRESENT',
    title: 'PROJECT MANAGER',
    organization: 'ISERVEU TECHNOLOGIES PVT. LTD.',
    description: 'Managing delivery across agency banking, prepaid card and access server control projects.',
    projects: [
      {
        id: 'nsdl-agency-banking',
        title: 'NSDL AGENCY BANKING',
        description:
          'End-to-end ownership of NSDL Agency Banking delivery — coordinating Tech, Product, QA and Implementation teams through daily Agile ceremonies to take the product from requirement to a 7-month production go-live across five core services.',
        details: [],
        tech: ['Agile / Scrum', 'Jira', 'AEPS', 'Core banking', 'DMT', 'UPI Cashpoint', 'Stakeholder Mgmt'],
        metrics: [
          { label: 'TIMELINE', value: '7-Month Go-Live' },
          { label: 'SCOPE', value: '5 Core Products' },
          { label: 'TEAM', value: '10-12 Members' },
        ],
      },
      {
        id: 'prepaid-card',
        title: 'PREPAID CARD PRODUCT IMPLEMENTATION & INTEGRATION',
        description:
          'Project management of prepaid card product implementation for new clients, coordinating integration requirements, existing product capabilities, newly developed modules and cross-functional delivery activities.',
        details: [
          'Managing implementation and integration of the existing prepaid card product for new clients.',
          'Coordinating client implementation requirements and integration activities.',
          'Coordinating newly developed product modules and enhancements with product teams.',
          'Coordinating product, development and stakeholders; tracking tickets, progress, dependencies and blockers.',
          'Managing Jira-based ticket analysis, cross-functional release cycles and defect resolution ahead of deployment windows.',
          'Coordinating testing, release readiness and production deployment.',
        ],
        tech: [
          'Project Management',
          'Fintech',
          'Prepaid Card',
          'Client Implementation',
          'Product Integration',
          'Module Coordination',
          'Ticket Tracking',
          'Testing',
          'Release Management',
          'Jira',
          'QA Coordination',
          'Defect Tracking',
        ],
      },
      {
        id: 'acs',
        title: 'ACS — ACCESS SERVER CONTROL',
        description: 'Project execution and delivery coordination across the delivery lifecycle.',
        details: [
          'Managing ticket tracking, follow-ups, prioritization and progress.',
          'Coordinating with product, development and testing teams.',
          'Managing requirements, blockers, risks and dependencies.',
          'Coordinating testing, deployment readiness and production releases.',
          'Taking project ownership across the delivery lifecycle.',
        ],
      },
    ],
  },
  {
    id: '02',
    year: '2023 - 2025',
    title: 'SME - VOICE PROCESS',
    organization: 'CONCENTRIX DAKSH',
    description: 'Handled escalations and process quality as a subject-matter expert, building the structured communication and stakeholder-handling discipline behind current PM work.',
  },
  {
    id: '03',
    year: '2018 - 2021',
    title: 'MANAGEMENT EXECUTIVE - PRODUCTION',
    organization: 'CEAT TYRES',
    description: 'Coordinated production-floor operations and cross-team execution, an early grounding in process ownership and on-ground delivery discipline.',
  },
  {
    id: '04',
    year: '2014 - 2018',
    title: 'DIPLOMA IN MECHATRONICS ENGINEERING',
    organization: 'CTTC, BHUBANESWAR',
    description: 'Built a technical foundation spanning mechanical, electronics, and control systems — the engineering base that now informs a structured, systems-first approach to product delivery.',
  },
];

export const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isCurrentRoleExpanded, setIsCurrentRoleExpanded] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 90%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-4 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#D4AF37]/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / EXPERIENCE
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              EXPERIENCE &amp;
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              MILESTONES.
            </span>
          </h2>
        </motion.div>

        {/* Minimalist Route Map */}
        <div className="relative w-full">
          
          {/* Background Track */}
          <div className="absolute left-[19px] md:left-[140px] top-4 bottom-8 w-[1px] bg-[#8C6D4F]/20" />
          
          {/* Animated Gold Track */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[19px] md:left-[140px] top-4 w-[2px] bg-gradient-to-b from-[#D4AF37] via-[#C99E5D] to-[#8C6D4F]/10 shadow-[0_0_10px_#D4AF37] origin-top"
          />

          <div className="space-y-12">
            {journey.map((stop, idx) => (
              <motion.div
                key={stop.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="relative flex flex-col md:flex-row items-start group"
              >
                {/* Desktop Year (Left side of track) */}
                <div className="hidden md:block w-[140px] shrink-0 pr-8 pt-0.5 text-right">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#8C6D4F] group-hover:text-[#D4AF37] transition-colors">
                    {stop.year}
                  </span>
                </div>

                {/* Route Node */}
                <div className="absolute left-[19px] md:left-[140px] top-1.5 -translate-x-1/2 flex items-center justify-center">
                  <div className="absolute w-6 h-6 rounded-full border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/40 group-hover:scale-150 transition-all duration-700 ease-out" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#120F0C] border border-[#8C6D4F] group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] group-hover:shadow-[0_0_12px_#D4AF37] transition-colors duration-300" />
                </div>

                {/* Content (Right side of track) */}
                <div className="ml-14 md:ml-12 pl-2">
                  {/* Mobile Year */}
                  <div className="md:hidden mb-1.5">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#D4AF37]">
                      {stop.year}
                    </span>
                  </div>

                  {stop.projects ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={isCurrentRoleExpanded}
                        aria-controls={`experience-details-${stop.id}`}
                        onClick={() => setIsCurrentRoleExpanded((expanded) => !expanded)}
                        className="w-full text-left rounded-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4"
                      >
                        <span
                          className="block text-3xl sm:text-4xl tracking-wide text-white group-hover:text-[#F7E7C4] transition-colors mb-1 leading-none"
                          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                          {stop.title}
                        </span>
                        <span
                          className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#8C6D4F] mb-2"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {stop.organization}
                        </span>
                        <span className="flex items-start justify-between gap-4">
                          <span
                            className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-[1.7] max-w-lg group-hover:text-[#D5CBC0] transition-colors"
                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                          >
                            {stop.description}
                          </span>
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-lg leading-none text-[#D4AF37]"
                          >
                            {isCurrentRoleExpanded ? '−' : '+'}
                          </span>
                        </span>
                      </button>

                      <motion.div
                        id={`experience-details-${stop.id}`}
                        initial={false}
                        animate={{
                          height: isCurrentRoleExpanded ? 'auto' : 0,
                          opacity: isCurrentRoleExpanded ? 1 : 0,
                        }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                        aria-hidden={!isCurrentRoleExpanded}
                        inert={!isCurrentRoleExpanded}
                      >
                        <div className="relative mt-5 ml-1 sm:ml-3 pl-5 sm:pl-7 border-l border-[#8C6D4F]/40 space-y-4 max-w-2xl">
                          {stop.projects.map((project) => {
                            const isProjectExpanded = Boolean(expandedProjects[project.id]);
                            const projectPanelId = `project-details-${project.id}`;

                            return (
                              <div key={project.id} className="relative">
                                <span className="absolute -left-[1.35rem] sm:-left-[1.85rem] top-3 w-2 h-2 rounded-full bg-[#120F0C] border border-[#8C6D4F]" />
                                <button
                                  type="button"
                                  aria-expanded={isProjectExpanded}
                                  aria-controls={projectPanelId}
                                  onClick={() =>
                                    setExpandedProjects((current) => ({
                                      ...current,
                                      [project.id]: !current[project.id],
                                    }))
                                  }
                                  className="w-full flex items-start justify-between gap-4 text-left px-4 py-3 rounded-sm border border-[#8C6D4F]/30 bg-[#100D0B]/70 hover:border-[#D4AF37]/70 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-2"
                                >
                                  <span>
                                    <span
                                      className="block text-xl sm:text-2xl tracking-wide text-white group-hover:text-[#F7E7C4] leading-tight"
                                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                                    >
                                      {project.title}
                                    </span>
                                    <span
                                      className="block mt-1 text-[11px] sm:text-xs font-light text-[#A8988B] leading-relaxed"
                                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                                    >
                                      {project.description}
                                    </span>
                                  </span>
                                  <span aria-hidden="true" className="shrink-0 text-lg leading-none text-[#D4AF37]">
                                    {isProjectExpanded ? '−' : '+'}
                                  </span>
                                </button>

                                <motion.div
                                  id={projectPanelId}
                                  initial={false}
                                  animate={{
                                    height: isProjectExpanded ? 'auto' : 0,
                                    opacity: isProjectExpanded ? 1 : 0,
                                  }}
                                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                  className="overflow-hidden"
                                  aria-hidden={!isProjectExpanded}
                                  inert={!isProjectExpanded}
                                >
                                  <div className="ml-3 sm:ml-5 pl-4 py-4 border-l border-[#8C6D4F]/25 space-y-4">
                                    {project.details.length > 0 && (
                                      <ul className="space-y-1.5">
                                        {project.details.map((detail) => (
                                          <li
                                            key={detail}
                                            className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-[1.7]"
                                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                                          >
                                            <span className="mr-2 text-[#8C6D4F]">—</span>
                                            {detail}
                                          </li>
                                        ))}
                                      </ul>
                                    )}

                                    {project.metrics && (
                                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        {project.metrics.map((metric) => (
                                          <div
                                            key={metric.label}
                                            className="p-3 rounded-sm border border-[#8C6D4F]/25 bg-[#050403]"
                                          >
                                            <span className="block text-[9px] font-mono text-[#A8988B]">
                                              {metric.label}
                                            </span>
                                            <span className="block mt-1 text-[10px] font-mono font-medium text-[#F7E7C4]">
                                              {metric.value}
                                            </span>
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {project.tech && (
                                      <div className="flex flex-wrap gap-2 pt-3 border-t border-[#8C6D4F]/25">
                                        {project.tech.map((item) => (
                                          <span
                                            key={item}
                                            className="px-2.5 py-1 text-[9px] font-medium tracking-[0.12em] uppercase rounded-sm border border-[#8C6D4F]/35 bg-[#171310] text-[#E8D7C5]"
                                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                                          >
                                            {item}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    </>
                  ) : (
                    <>
                      <h3
                        className="text-3xl sm:text-4xl tracking-wide text-white group-hover:text-[#F7E7C4] transition-colors mb-1 leading-none"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {stop.title}
                      </h3>
                      <span
                        className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#8C6D4F] mb-2"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {stop.organization}
                      </span>
                      <p
                        className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-[1.7] max-w-lg group-hover:text-[#D5CBC0] transition-colors"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {stop.description}
                      </p>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;