import { useState } from 'react';
import { Check, Copy, Layers, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HOBBIES, Language, SKILLS } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface SkillsLifestyleSectionProps {
  lang: Language;
}

type SkillFilter = 'all' | 'core' | 'tool';

const WATERCOLOR_SWATCHES = [
  { name: 'Peony Milk', hex: '#FCEBF0' },
  { name: 'Blush Petal', hex: '#F7C6D7' },
  { name: 'Berry Rose', hex: '#C73E73' },
  { name: 'Matcha Cream', hex: '#DCE7D5' },
];

export function SkillsLifestyleSection({ lang }: SkillsLifestyleSectionProps) {
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);
  const [selectedHobbyId, setSelectedHobbyId] = useState<string>(HOBBIES[0].id);
  const [showSynergy, setShowSynergy] = useState<boolean>(true);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [legoBricks, setLegoBricks] = useState<number>(3);

  const visibleSkills =
    skillFilter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.type === skillFilter);

  const activeSkill =
    visibleSkills.find((s) => s.id === selectedSkillId) ??
    visibleSkills[0] ??
    SKILLS[0];

  const activeHobby =
    HOBBIES.find((h) => h.id === selectedHobbyId) ?? HOBBIES[0];

  const skillTabs: { id: SkillFilter; label: Record<Language, string> }[] = [
    { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
    { id: 'core', label: { vi: 'Chuyên môn', en: 'Core Expertise' } },
    { id: 'tool', label: { vi: 'Công cụ', en: 'Tools' } },
  ];

  const legoSteps: Record<Language, string[]> = {
    vi: ['Ý tưởng', 'Nghiên cứu', 'Cấu trúc', 'Thực thi', 'Tối ưu'],
    en: ['Concept', 'Research', 'Structure', 'Execution', 'Refine'],
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1800);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <>
      {/* 03. Skills & Toolkit Interactive Matrix */}
      <section
        id="skills"
        className="py-14 sm:py-20 border-t border-[var(--border-rose)] bg-[var(--bg-surface)]/35"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] mb-2">
                {lang === 'vi' ? '03. Năng lực & Công cụ' : '03. Skills & Toolkit'}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-ink)] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'vi'
                  ? 'Kỹ năng Chuyên môn & Nền tảng Công cụ'
                  : 'Marketing Expertise & Creative Software'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter skills and tools"
              className="no-print inline-flex items-center gap-1 p-1 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-lg"
            >
              {skillTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === tab.id}
                  onClick={() => {
                    setSkillFilter(tab.id);
                    const nextList =
                      tab.id === 'all'
                        ? SKILLS
                        : SKILLS.filter((s) => s.type === tab.id);
                    if (nextList.length > 0) {
                      setSelectedSkillId(nextList[0].id);
                    }
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    skillFilter === tab.id
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Skill Selector Grid */}
            <div className="lg:col-span-7 flex flex-wrap gap-2.5">
              {visibleSkills.map((skill) => {
                const isSelected = activeSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-canvas)] text-[var(--text-ink)] border-[var(--border-rose)] hover:bg-[var(--bg-tint)]'
                    }`}
                  >
                    {skill.name[lang]}
                  </button>
                );
              })}
            </div>

            {/* Live Contextual Application Card */}
            <div className="lg:col-span-5 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)]">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  {activeSkill.type === 'core'
                    ? lang === 'vi'
                      ? 'Kỹ năng chuyên môn'
                      : 'Core Skill'
                    : lang === 'vi'
                      ? 'Công cụ thực hành'
                      : 'Operational Tool'}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  {lang === 'vi' ? 'Nhấn chọn để xem ứng dụng' : 'Click any item to inspect'}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[var(--text-ink)]">
                {activeSkill.name[lang]}
              </h3>
              <p className="mt-3 text-sm text-[var(--text-ink)]/90 leading-relaxed">
                {activeSkill.application[lang]}
              </p>

              <div className="mt-5 pt-4 border-t border-[var(--border-rose)]">
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1.5">
                  {lang === 'vi' ? 'Áp dụng tại' : 'Applied In'}
                </p>
                <p className="text-xs font-medium text-[var(--text-ink)]">
                  {activeSkill.relatedContexts[lang].join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Hobbies & Personal Activities Interactive Moodboard */}
      <section id="lifestyle" className="py-14 sm:py-20 border-t border-[var(--border-rose)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] mb-2">
                {lang === 'vi'
                  ? '04. Sở thích & Hoạt động cá nhân'
                  : '04. Personal Passions & Lifestyle'}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-ink)] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'vi'
                  ? 'Thẩm mỹ, Nhịp điệu & Tư duy Cấu trúc'
                  : 'Aesthetics, Discipline & Structural Thinking'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowSynergy((prev) => !prev)}
              aria-pressed={showSynergy}
              className={`no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                showSynergy
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-primary)] border-[var(--accent-primary)]'
                  : 'bg-[var(--bg-canvas)] text-[var(--text-muted)] border-[var(--border-rose)] hover:text-[var(--text-ink)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {lang === 'vi'
                  ? showSynergy
                    ? 'Đang hiện: Kết nối công việc'
                    : 'Hiện kết nối công việc'
                  : showSynergy
                    ? 'Showing: Career Synergy'
                    : 'Show Career Synergy'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: 4 Interactive Hobby Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HOBBIES.map((hobby, index) => {
                const isActive = hobby.id === activeHobby.id;
                return (
                  <button
                    key={hobby.id}
                    type="button"
                    onClick={() => setSelectedHobbyId(hobby.id)}
                    className={`text-left p-5 rounded-2xl border transition-colors duration-150 flex flex-col justify-between cursor-pointer ${
                      isActive
                        ? 'bg-[var(--bg-surface)] border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-canvas)] border-[var(--border-rose)] hover:bg-[var(--bg-surface)]/50'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-[var(--accent-primary)] tabular-nums mb-2">
                        0{index + 1}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-ink)] leading-snug">
                        {hobby.title[lang]}
                      </h3>
                      <p className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
                        {hobby.subtitle[lang]}
                      </p>
                    </div>

                    <p className="mt-4 pt-3 border-t border-[var(--border-rose)] text-xs font-medium text-[var(--accent-primary)]">
                      {isActive
                        ? lang === 'vi'
                          ? 'Đang xem chi tiết'
                          : 'Selected'
                        : lang === 'vi'
                          ? 'Khám phá thêm'
                          : 'Explore'}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Hobby Interactive Feature Card */}
            <div className="lg:col-span-6 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl overflow-hidden flex flex-col">
              <div className="w-full h-64 sm:h-72 bg-[var(--bg-surface)] overflow-hidden border-b border-[var(--border-rose)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHobby.id}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.18 }}
                    className="w-full h-full"
                  >
                    <EditorialImage
                      src={activeHobby.image}
                      alt={activeHobby.imageAlt[lang]}
                      fallbackTitle={activeHobby.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5">
                    {activeHobby.traits[lang].join(' · ')}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[var(--text-ink)]">
                    {activeHobby.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--text-ink)]/90 leading-relaxed">
                    {activeHobby.description[lang]}
                  </p>
                </div>

                {/* Interactive Micro-Widget per Hobby */}
                {activeHobby.id === 'watercolor' && (
                  <div className="no-print bg-[var(--bg-surface)]/70 border border-[var(--border-rose)] rounded-xl p-4">
                    <p className="text-xs font-semibold text-[var(--text-ink)] mb-2.5">
                      {lang === 'vi'
                        ? 'Bảng màu Canva yêu thích (nhấn để sao chép mã màu):'
                        : 'Signature Canva Palette (click to copy hex):'}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {WATERCOLOR_SWATCHES.map((sw) => (
                        <button
                          key={sw.hex}
                          type="button"
                          onClick={() => handleCopyHex(sw.hex)}
                          className="flex items-center gap-2 p-2 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-rose)] hover:border-[var(--accent-primary)] transition-colors text-left cursor-pointer"
                        >
                          <span
                            className="w-4 h-4 rounded-sm shrink-0 border border-black/10"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <span className="text-[11px] font-medium text-[var(--text-ink)] truncate">
                            {copiedHex === sw.hex ? (
                              <span className="inline-flex items-center gap-1 text-[var(--accent-primary)]">
                                <Check className="w-3 h-3" /> Copied
                              </span>
                            ) : (
                              sw.hex
                            )}
                          </span>
                          <Copy className="w-3 h-3 text-[var(--text-muted)] ml-auto shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeHobby.id === 'lego' && (
                  <div className="no-print bg-[var(--bg-surface)]/70 border border-[var(--border-rose)] rounded-xl p-4">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <p className="text-xs font-semibold text-[var(--text-ink)]">
                        {lang === 'vi'
                          ? 'Mô hình tư duy cấu trúc LEGO (nhấn thêm khối):'
                          : 'LEGO Structural Mindset Builder (click to stack):'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setLegoBricks((prev) => (prev >= 5 ? 1 : prev + 1))}
                        className="text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                      >
                        {legoBricks >= 5
                          ? lang === 'vi'
                            ? 'Lắp lại'
                            : 'Reset'
                          : lang === 'vi'
                            ? '+ Thêm khối'
                            : '+ Add Block'}
                      </button>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {legoSteps[lang].map((stepLabel, idx) => {
                        const built = idx < legoBricks;
                        return (
                          <button
                            key={stepLabel}
                            type="button"
                            onClick={() => setLegoBricks(idx + 1)}
                            className={`py-2 px-1.5 rounded-lg text-[11px] font-medium border text-center transition-colors cursor-pointer ${
                              built
                                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                                : 'bg-[var(--bg-canvas)] text-[var(--text-muted)] border-[var(--border-rose)]'
                            }`}
                          >
                            {stepLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {showSynergy && (
                  <div className="pt-4 border-t border-[var(--border-rose)]">
                    <p className="text-xs font-semibold text-[var(--accent-primary)] mb-1">
                      {lang === 'vi'
                        ? 'Giá trị bổ trợ cho Marketing & Giảng dạy'
                        : 'How this elevates Marketing & Teaching'}
                    </p>
                    <p className="text-sm text-[var(--text-ink)] leading-relaxed">
                      {activeHobby.workSynergy[lang]}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
