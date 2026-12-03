import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { Language, PROJECTS, ProjectItem } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ProjectsBentoSectionProps {
  lang: Language;
}

type ProjectFilter = 'all' | 'strategy' | 'content' | 'model';

function FourPsArchitecturalVisual({ lang }: { lang: Language }) {
  const [activeP, setActiveP] = useState<'P1' | 'P2' | 'P3' | 'P4'>('P1');

  const quadrants: {
    code: 'P1' | 'P2' | 'P3' | 'P4';
    title: string;
    sub: Record<Language, string>;
  }[] = [
    {
      code: 'P1',
      title: 'Product',
      sub: { vi: 'Giá trị sản phẩm & định vị', en: 'Core Offering & Fit' },
    },
    {
      code: 'P2',
      title: 'Price',
      sub: { vi: 'Định giá tối ưu phân khúc', en: 'Segment Pricing' },
    },
    {
      code: 'P3',
      title: 'Place',
      sub: { vi: 'Điểm chạm & phân phối', en: 'Touchpoints & Channels' },
    },
    {
      code: 'P4',
      title: 'Promotion',
      sub: { vi: 'Chiến dịch truyền thông', en: 'Integrated Campaign' },
    },
  ];

  const activeItem = quadrants.find((q) => q.code === activeP) ?? quadrants[0];

  return (
    <div
      className="w-full h-52 sm:h-56 bg-gradient-to-br from-[var(--bg-surface)] via-[var(--bg-canvas)] to-[var(--bg-tint)] border-b border-[var(--border-rose)] p-5 flex flex-col justify-between"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-[var(--accent-primary)]">
        <span>FTU PRINCIPLES OF MARKETING</span>
        <span className="tabular-nums">{activeItem.title.toUpperCase()}</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-auto">
        {quadrants.map((q) => {
          const selected = q.code === activeP;
          return (
            <button
              key={q.code}
              type="button"
              onClick={() => setActiveP(q.code)}
              className={`text-left rounded-xl px-3 py-2.5 border transition-colors cursor-pointer ${
                selected
                  ? 'bg-[var(--bg-canvas)] border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-canvas)]/75 border-[var(--border-rose)] hover:bg-[var(--bg-canvas)]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-sm font-semibold text-[var(--text-ink)]">
                  {q.title}
                </span>
                <span className="text-[11px] font-semibold text-[var(--accent-primary)] tabular-nums">
                  {q.code}
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5 truncate">
                {q.sub[lang]}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectsBentoSection({ lang }: ProjectsBentoSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filterOptions: { id: ProjectFilter; label: Record<Language, string> }[] = [
    { id: 'all', label: { vi: 'Tất cả dự án', en: 'All Works' } },
    { id: 'strategy', label: { vi: 'Chiến lược & Tuyển sinh', en: 'Strategy & Acquisition' } },
    { id: 'content', label: { vi: 'Nội dung & Thiết kế', en: 'Content & Design' } },
    { id: 'model', label: { vi: 'Người mẫu & KOL', en: 'Model & KOL' } },
  ];

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      } else if (e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
        setActiveProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
        setActiveProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const handleStepProject = (direction: -1 | 1) => {
    if (!activeProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    const nextIdx = (idx + direction + PROJECTS.length) % PROJECTS.length;
    setActiveProject(PROJECTS[nextIdx]);
  };

  return (
    <section id="projects" className="py-14 sm:py-20 border-t border-[var(--border-rose)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header + Interactive Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] mb-2">
              {lang === 'vi' ? '02. Dự án & Showcase' : '02. Selected Projects & Showcase'}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-ink)] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'vi'
                ? 'Chiến lược thực chiến, Nội dung & Hình ảnh'
                : 'Applied Strategy, Visual Content & Lookbook'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-print flex flex-wrap items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-rose)] rounded-lg"
          >
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={filter === opt.id}
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === opt.id
                    ? 'bg-[var(--bg-canvas)] text-[var(--text-ink)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                }`}
              >
                {opt.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Media-First Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`group bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60 ${
                filter === 'all' ? project.spanClass : 'md:col-span-1'
              }`}
            >
              {/* Visual Media or Custom Interactive Frame */}
              <div className="w-full overflow-hidden">
                {project.image ? (
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="block w-full h-52 sm:h-56 overflow-hidden bg-[var(--bg-surface)] cursor-pointer"
                  >
                    <EditorialImage
                      src={project.image}
                      alt={project.imageAlt ? project.imageAlt[lang] : project.title[lang]}
                      fallbackTitle={project.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                ) : (
                  <FourPsArchitecturalVisual lang={lang} />
                )}
              </div>

              {/* Clean Unboxed Metadata + Editorial Content */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="p-6 flex-1 flex flex-col justify-between text-left cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-muted)] mb-2">
                    <span className="font-semibold text-[var(--accent-primary)]">
                      {project.categoryLabel[lang]}
                    </span>
                    <span className="tabular-nums">{project.period}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-ink)] tracking-tight leading-snug">
                    {project.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--text-ink)]/85 leading-relaxed line-clamp-3">
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-rose)] w-full flex items-center justify-between gap-4">
                  <span className="text-xs text-[var(--text-muted)] truncate">
                    {project.tools.join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] whitespace-nowrap shrink-0">
                    {lang === 'vi' ? 'Chi tiết' : 'Case Study'}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox / Case Study Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          className="fixed inset-0 z-50 bg-[#2D1821]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Bar */}
            <div className="sticky top-0 z-10 bg-[var(--bg-canvas)]/95 backdrop-blur-sm border-b border-[var(--border-rose)] px-6 py-4 flex items-center justify-between gap-4">
              <div className="text-xs text-[var(--text-muted)] flex items-center gap-2 min-w-0">
                <span className="font-semibold text-[var(--accent-primary)] truncate">
                  {activeProject.categoryLabel[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums shrink-0">{activeProject.period}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStepProject(-1)}
                  aria-label="Previous project"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[var(--border-rose)] text-[var(--text-ink)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepProject(1)}
                  aria-label="Next project"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[var(--border-rose)] text-[var(--text-ink)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[var(--bg-surface)] text-[var(--text-ink)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Media */}
            {activeProject.image ? (
              <div className="w-full h-64 sm:h-80 bg-[var(--bg-surface)] overflow-hidden border-b border-[var(--border-rose)]">
                <EditorialImage
                  src={activeProject.image}
                  alt={
                    activeProject.imageAlt
                      ? activeProject.imageAlt[lang]
                      : activeProject.title[lang]
                  }
                  fallbackTitle={activeProject.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <FourPsArchitecturalVisual lang={lang} />
            )}

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="lightbox-project-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-ink)] tracking-tight"
                >
                  {activeProject.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--accent-primary)]">
                  {activeProject.subtitle[lang]}
                </p>
                <p className="mt-4 text-[15px] text-[var(--text-ink)]/90 leading-relaxed">
                  {activeProject.summary[lang]}
                </p>
              </div>

              <div className="pt-5 border-t border-[var(--border-rose)]">
                <h4 className="font-sans text-xs font-semibold tracking-wider text-[var(--text-muted)] mb-3">
                  {lang === 'vi' ? 'Hoạt động & Triển khai' : 'Execution & Highlights'}
                </h4>
                <div className="space-y-2.5">
                  {activeProject.highlights[lang].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <Check
                        className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-[var(--text-ink)] leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[var(--bg-surface)]/75 border border-[var(--border-rose)] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--accent-primary)] mb-1">
                    {lang === 'vi' ? 'Kết quả & Giá trị' : 'Outcome & Impact'}
                  </p>
                  <p className="text-sm font-medium text-[var(--text-ink)]">
                    {activeProject.outcome[lang]}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-muted)] shrink-0">
                  {activeProject.tools.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
