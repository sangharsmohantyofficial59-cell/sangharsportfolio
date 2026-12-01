import React from 'react';
import { motion } from 'framer-motion';

interface InsightArticle {
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  href: string;
}

const articles: InsightArticle[] = [];

const topics = [
  'Fintech Project Management',
  'Prepaid Card Implementation',
  'Banking Technology',
  'Agency Banking',
  'Agile Project Management',
  'Jira Ticket Management',
  'Business Analysis',
  'API Integration',
  'UAT & Testing',
  'Production Deployment',
];

export const BlogSection: React.FC = () => (
  <section
    id="blog"
    aria-labelledby="blog-heading"
    className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black py-20 px-6 sm:px-12 lg:px-20 overflow-hidden"
  >
    <div className="absolute top-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#D4AF37]/[0.04] rounded-full blur-[160px] pointer-events-none" />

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
          INSIGHTS / FIELD NOTES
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
          id="blog-heading"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            FINTECH DELIVERY.
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
            PRACTICAL INSIGHTS.
          </span>
        </h2>
        <p
          className="mt-5 text-xs sm:text-sm text-[#A8988B] font-light max-w-2xl leading-relaxed"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Notes and articles on project delivery, fintech, banking technology and related practices.
        </p>
      </motion.div>

      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article, index) => (
            <motion.article
              key={article.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="relative p-7 sm:p-8 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 transition-colors duration-500 hover:border-[#D4AF37]/80 group"
            >
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37]">
                {article.category}
              </span>
              <h3
                className="mt-3 text-3xl sm:text-4xl tracking-wide text-white group-hover:text-[#F7E7C4] transition-colors"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {article.title}
              </h3>
              <p
                className="mt-3 text-xs sm:text-sm text-[#A8988B] font-light leading-relaxed"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {article.description}
              </p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#8C6D4F]/25 pt-4 text-[10px] font-mono text-[#A8988B]">
                <time dateTime={article.date}>{article.date}</time>
                <span>{article.readTime}</span>
                <a
                  href={article.href}
                  className="text-[#D4AF37] hover:text-[#F7E7C4] transition-colors"
                >
                  READ ARTICLE ↗
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="p-6 sm:p-8 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85">
          <p
            className="text-xs sm:text-sm text-[#A8988B] font-light leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            No articles have been published here yet. Article entries can be added to the section data when ready.
          </p>
          <div className="mt-6 pt-5 border-t border-[#8C6D4F]/25">
            <span className="block text-[10px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] mb-3">
              AREAS OF INTEREST
            </span>
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 text-[9px] sm:text-[10px] font-medium tracking-[0.12em] uppercase rounded-sm border border-[#8C6D4F]/35 bg-[#171310] text-[#E8D7C5]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  </section>
);

export default BlogSection;
