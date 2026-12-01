import React from 'react';
import { motion } from 'framer-motion';

interface ToolkitResource {
  number: string;
  title: string;
  description: string;
  downloadUrl: string | null;
}

const resources: ToolkitResource[] = [
  {
    number: '01',
    title: 'PROJECT STATUS REPORT',
    description: 'A project update format for progress, milestones, risks and upcoming work.',
    downloadUrl: null,
  },
  {
    number: '02',
    title: 'RAID LOG',
    description: 'A register structure for risks, assumptions, issues and dependencies.',
    downloadUrl: null,
  },
  {
    number: '03',
    title: 'UAT TRACKER',
    description: 'A place to track test scenarios, execution outcomes and defects.',
    downloadUrl: null,
  },
  {
    number: '04',
    title: 'SPRINT TRACKER',
    description: 'A sprint-level view of work items, ownership and delivery status.',
    downloadUrl: null,
  },
  {
    number: '05',
    title: 'PROJECT PLAN',
    description: 'A planning structure for tasks, owners, dates and dependencies.',
    downloadUrl: null,
  },
  {
    number: '06',
    title: 'MEETING MINUTES',
    description: 'A meeting record format for discussion points, decisions and actions.',
    downloadUrl: null,
  },
];

export const ToolkitSection: React.FC = () => (
  <section
    id="toolkit"
    aria-labelledby="toolkit-heading"
    className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black py-20 px-6 sm:px-12 lg:px-20 overflow-hidden"
  >
    <div className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/[0.04] rounded-full blur-[160px] pointer-events-none" />

    <div className="max-w-7xl mx-auto w-full relative z-10">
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
          PROJECT MANAGEMENT TOOLKIT
        </span>
        <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10"
      >
        <h2
          id="toolkit-heading"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            DELIVERY TOOLS.
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
            READY WHEN THEY ARE.
          </span>
        </h2>
        <p
          className="mt-5 text-xs sm:text-sm text-[#A8988B] font-light max-w-2xl leading-relaxed"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Downloadable templates will be linked here when the files are available.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {resources.map((resource, index) => (
          <motion.article
            key={resource.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.06 }}
            className="relative p-6 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="inline-flex w-7 h-7 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#17130F] text-[9px] font-mono text-[#D4AF37]">
                {resource.number}
              </span>
              {resource.downloadUrl ? (
                <a
                  href={resource.downloadUrl}
                  download
                  className="text-[9px] font-mono tracking-[0.16em] uppercase text-[#D4AF37] hover:text-[#F7E7C4] transition-colors text-right"
                >
                  DOWNLOAD TEMPLATE ↗
                </a>
              ) : (
                <span className="text-[9px] font-mono tracking-[0.16em] uppercase text-[#8C6D4F] text-right">
                  FILE NOT AVAILABLE
                </span>
              )}
            </div>
            <h3
              className="text-2xl sm:text-3xl tracking-wide text-white mb-2"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {resource.title}
            </h3>
            <p
              className="text-xs text-[#A8988B] font-light leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {resource.description}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ToolkitSection;
