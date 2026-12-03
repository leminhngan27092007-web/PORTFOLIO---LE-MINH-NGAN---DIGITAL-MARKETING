import { useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Printer } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HERO_SLIDES,
  Language,
  PinkTheme,
  PROFILE,
  PROOF_METRICS,
  UI_COPY,
} from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  pinkTheme: PinkTheme;
  onChangePinkTheme: (theme: PinkTheme) => void;
}

export function HeroSection({
  lang,
  onChangeLang,
  pinkTheme,
  onChangePinkTheme,
}: HeroSectionProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const activeSlide = HERO_SLIDES[activeSlideIdx];

  const handleNext = () => {
    setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setActiveSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const pinkThemes: { id: PinkTheme; label: Record<Language, string>; swatch: string }[] = [
    { id: 'milk', label: { vi: 'Hồng sữa', en: 'Milk Pink' }, swatch: '#FCEBF0' },
    { id: 'strawberry', label: { vi: 'Dâu kem', en: 'Strawberry' }, swatch: '#FFD1E1' },
    { id: 'ballet', label: { vi: 'Ballet', en: 'Ballet' }, swatch: '#F1DAE3' },
  ];

  return (
    <section id="about" className="pt-8 sm:pt-12 pb-6">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Typographic Hierarchy, Mood Switcher & Career Objective */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--bg-surface)]/70 border border-[var(--border-rose)] rounded-2xl p-6 sm:p-10">
            <div>
              {/* Kicker + Interactive Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <p className="text-xs sm:text-sm font-medium tracking-wide text-[var(--text-muted)]">
                  {UI_COPY.hero.kicker[lang]}
                </p>

                <div className="no-print flex flex-wrap items-center gap-2">
                  {/* Pink Vibe Switcher */}
                  <div
                    role="group"
                    aria-label="Pink palette switcher"
                    className="inline-flex items-center gap-1 p-1 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-lg"
                  >
                    {pinkThemes.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onChangePinkTheme(t.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          pinkTheme === t.id
                            ? 'bg-[var(--accent-primary)] text-white'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: t.swatch }}
                        />
                        <span>{t.label[lang]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Language Switcher */}
                  <div
                    role="group"
                    aria-label="Language switcher"
                    className="inline-flex items-center p-1 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-lg"
                  >
                    <button
                      type="button"
                      onClick={() => onChangeLang('vi')}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === 'vi'
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      VI
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeLang('en')}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        lang === 'en'
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>
              </div>

              {/* Balanced Editorial Display Headline */}
              <h1
                className="font-display font-semibold text-[var(--text-ink)] tracking-tight leading-[1.12] mb-6"
                style={{
                  fontSize: 'clamp(2.1rem, 3.7vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                {UI_COPY.hero.headline[lang]}
              </h1>

              {/* Career Objective */}
              <div className="pt-5 border-t border-[var(--border-rose)]">
                <h2 className="font-sans text-xs font-semibold tracking-wider text-[var(--accent-primary)] mb-2.5">
                  {UI_COPY.hero.objectiveTitle[lang]}
                </h2>
                <p className="text-[15px] sm:text-base leading-[1.7] text-[var(--text-ink)]/90 max-w-[66ch]">
                  {UI_COPY.hero.objective[lang]}
                </p>
              </div>
            </div>

            {/* Primary Actions & Unboxed Focus Metadata */}
            <div className="mt-8 pt-6 border-t border-[var(--border-rose)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="no-print flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <span>{UI_COPY.hero.primaryBtn[lang]}</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-tint)] border border-[var(--border-rose)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <Printer className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{UI_COPY.hero.secondaryBtn[lang]}</span>
                </button>
              </div>

              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {UI_COPY.hero.focusAreas[lang]}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive 35mm Film Lookbook Deck */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-4 sm:p-5">
            {/* Film Frame Viewport */}
            <div className="relative flex-1 min-h-[360px] rounded-xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-rose)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <EditorialImage
                    src={activeSlide.image}
                    alt={activeSlide.alt[lang]}
                    fallbackTitle={PROFILE.name}
                    className="w-full h-full min-h-[360px] max-h-[500px] lg:max-h-none object-cover object-center cursor-pointer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Clickable Caption & Roll Controls Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#2D1821]/85 via-[#2D1821]/40 to-transparent text-white flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#FFE4EE] tracking-wide">
                    {activeSlide.rollLabel}
                  </p>
                  <p className="font-display text-base sm:text-lg font-medium leading-snug mt-0.5">
                    {activeSlide.caption[lang]}
                  </p>
                </div>

                <div className="no-print flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#FFF9FA]/90 text-[#2D1821] hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#FFF9FA]/90 text-[#2D1821] hover:bg-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive 3-Frame Film Strip Selector */}
            <div className="no-print mt-3 grid grid-cols-3 gap-2.5">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeSlideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`group relative rounded-lg overflow-hidden border transition-all duration-150 cursor-pointer text-left ${
                      isSelected
                        ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/25'
                        : 'border-[var(--border-rose)] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="h-14 w-full overflow-hidden bg-[var(--bg-surface)]">
                      <EditorialImage
                        src={slide.image}
                        alt={slide.alt[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PROOF_METRICS.map((metric) => (
            <div
              key={metric.value + metric.label.en}
              className="bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-5 sm:p-6 transition-colors duration-150 hover:bg-[var(--bg-surface)]/55"
            >
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[var(--accent-primary)] tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--text-ink)]">
                {metric.label[lang]}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)] leading-relaxed">
                {metric.detail[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="mt-12 border-y border-[var(--border-rose)] bg-[var(--bg-surface)]/75 py-3 overflow-hidden"
      >
        <div className="animate-editorial-marquee text-xs sm:text-sm font-medium tracking-wide text-[var(--text-muted)]">
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
          <span className="px-6 whitespace-nowrap">·</span>
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
          <span className="px-6 whitespace-nowrap">·</span>
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
          <span className="px-6 whitespace-nowrap">·</span>
          <span className="px-6 whitespace-nowrap">{UI_COPY.marquee[lang]}</span>
        </div>
      </div>
    </section>
  );
}
