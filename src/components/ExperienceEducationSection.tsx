import { useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Briefcase,
  Check,
  Heart,
  Megaphone,
} from 'lucide-react';
import {
  CERTIFICATES,
  CHANNELS,
  CONTENT_BULLETS,
  Language,
  PROFILE,
  TEACHING_BULLETS,
  WORKFLOW_STAGES,
} from '../data/portfolioData';

interface ExperienceEducationSectionProps {
  lang: Language;
}

type FilterTab = 'all' | 'teaching' | 'content' | 'education';
type CurrentBand = '4.5' | '5.0' | '5.5' | '6.0';
type TargetBand = '6.5' | '7.0' | '7.5';

export function ExperienceEducationSection({ lang }: ExperienceEducationSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [selectedStageId, setSelectedStageId] = useState<string>(WORKFLOW_STAGES[0].id);
  const [selectedChannelId, setSelectedChannelId] = useState<'threads' | 'tiktok' | 'facebook'>('threads');
  const [slideIdx, setSlideIdx] = useState(0);
  const [likedChannels, setLikedChannels] = useState<Record<string, boolean>>({});
  const [savedChannels, setSavedChannels] = useState<Record<string, boolean>>({});

  // Interactive IELTS Roadmap Builder state
  const [currentBand, setCurrentBand] = useState<CurrentBand>('5.5');
  const [targetBand, setTargetBand] = useState<TargetBand>('7.0');

  const tabs: { id: FilterTab; label: Record<Language, string> }[] = [
    { id: 'all', label: { vi: 'Tất cả hồ sơ', en: 'All Records' } },
    { id: 'teaching', label: { vi: 'IELTS Mentor & Vận hành', en: 'IELTS Mentor & Ops' } },
    { id: 'content', label: { vi: 'Content Marketing', en: 'Content Marketing' } },
    { id: 'education', label: { vi: 'Học vấn & Chứng chỉ', en: 'Education & Certs' } },
  ];

  const activeStage =
    WORKFLOW_STAGES.find((s) => s.id === selectedStageId) ?? WORKFLOW_STAGES[0];
  const activeChannel =
    CHANNELS.find((c) => c.id === selectedChannelId) ?? CHANNELS[0];

  const bandGap = Math.max(0.5, Number(targetBand) - Number(currentBand));
  const durationLabel =
    bandGap <= 1.0
      ? lang === 'vi'
        ? '8 tuần cấp tốc (2 tháng)'
        : '8 Weeks Intensive (2 Months)'
      : lang === 'vi'
        ? '12 tuần bứt phá (3 tháng)'
        : '12 Weeks Intensive (3 Months)';

  const roadmapFocus =
    bandGap <= 1.0
      ? lang === 'vi'
        ? 'Tối ưu tư duy Writing Task 2, phản xạ Speaking Part 2–3 và chiến thuật luyện đề sát đề thật.'
        : 'Refining Writing Task 2 logic, Speaking Part 2–3 fluency, and targeted mock-test drills.'
      : lang === 'vi'
        ? 'Củng cố nền tảng ngữ pháp–từ vựng cốt lõi, xây dựng thói quen nghe đọc chủ động và chấm chữa 1:1 mỗi tuần.'
        : 'Rebuilding core grammar & vocabulary, active Listening/Reading habits, and weekly 1:1 feedback.';

  const showTeaching = activeTab === 'all' || activeTab === 'teaching';
  const showContent = activeTab === 'all' || activeTab === 'content';
  const showEducation = activeTab === 'all' || activeTab === 'education';

  const isLiked = !!likedChannels[activeChannel.id];
  const isSaved = !!savedChannels[activeChannel.id];

  return (
    <section id="experience" className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] mb-2">
              {lang === 'vi' ? '01. Nền tảng & Kinh nghiệm' : '01. Background & Experience'}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-ink)] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'vi'
                ? 'Học vấn, Giảng dạy & Sáng tạo Nội dung'
                : 'Education, Mentoring & Content Creation'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience and education"
            className="no-print flex flex-wrap items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-rose)] rounded-lg"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[var(--bg-canvas)] text-[var(--text-ink)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                }`}
              >
                {tab.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {/* Education & Certificates Block */}
          {showEducation && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* FTU Education */}
              <div className="lg:col-span-7 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)]">
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      {lang === 'vi' ? 'Học vấn' : 'Education'}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)] tabular-nums">
                      {PROFILE.studyPeriod[lang]}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[var(--text-ink)] tracking-tight">
                    {PROFILE.university[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[var(--text-ink)]/90">
                    {lang === 'vi' ? 'Chuyên ngành: ' : 'Major: '}
                    <span className="text-[var(--accent-primary)] font-semibold">
                      {PROFILE.major[lang]}
                    </span>
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-rose)]">
                  <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">
                    {lang === 'vi' ? 'Môn học liên quan' : 'Relevant Coursework'}
                  </p>
                  <p className="text-sm text-[var(--text-ink)] leading-relaxed">
                    {PROFILE.courses.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Certificates */}
              <div className="lg:col-span-5 bg-[var(--bg-surface)]/65 border border-[var(--border-rose)] rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)] mb-5">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Chứng chỉ nổi bật' : 'Certifications'}</span>
                </div>

                <div className="divide-y divide-[var(--border-rose)]">
                  {CERTIFICATES.map((cert) => (
                    <div
                      key={cert.name}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-ink)]">
                          {cert.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">
                          {cert.note[lang]}
                        </p>
                      </div>
                      <span className="font-display text-xl font-semibold text-[var(--accent-primary)] tabular-nums shrink-0">
                        {cert.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Work Experience: IELTS Mentor & Course Operations */}
          {showTeaching && (
            <article className="bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[var(--border-rose)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)] mb-1.5">
                    <Briefcase className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'vi'
                        ? 'Kinh nghiệm làm việc · Tự kinh doanh'
                        : 'Work Experience · Independent Venture'}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[var(--text-ink)] tracking-tight">
                    {lang === 'vi'
                      ? 'IELTS Mentor & Vận hành khóa học'
                      : 'IELTS Mentor & Course Operations'}
                  </h3>
                </div>
                <p className="text-sm font-medium text-[var(--text-muted)] tabular-nums whitespace-nowrap">
                  {lang === 'vi' ? '01/2025 – Hiện tại' : '01/2025 – Present'}
                </p>
              </div>

              {/* Interactive 3-Stage Operations Explorer + Interactive IELTS Roadmap Builder */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold text-[var(--text-muted)] mb-3">
                    {lang === 'vi'
                      ? 'Quy trình vận hành 07 khóa học (nhấn từng bước):'
                      : '07-Cohort Independent Workflow (click a stage):'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                    {WORKFLOW_STAGES.map((stage) => {
                      const isSelected = stage.id === selectedStageId;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => setSelectedStageId(stage.id)}
                          className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[var(--bg-surface)] border-[var(--accent-primary)]'
                              : 'bg-[var(--bg-canvas)] border-[var(--border-rose)] hover:bg-[var(--bg-surface)]/50'
                          }`}
                        >
                          <p className="text-xs font-semibold text-[var(--accent-primary)] tabular-nums">
                            {stage.step}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[var(--text-ink)]">
                            {stage.title[lang]}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-[var(--bg-surface)]/70 border border-[var(--border-rose)] rounded-xl p-4 sm:p-5">
                    <p className="text-sm text-[var(--text-ink)] leading-relaxed">
                      {activeStage.summary[lang]}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-[var(--text-muted)]">
                      {activeStage.tools.join(' · ')}
                    </p>
                  </div>
                </div>

                {/* Interactive IELTS Roadmap Simulator */}
                <div className="no-print lg:col-span-5 bg-[var(--bg-surface)]/65 border border-[var(--border-rose)] rounded-xl p-5">
                  <p className="text-xs font-semibold text-[var(--accent-primary)] mb-1">
                    {lang === 'vi'
                      ? 'Mô phỏng lộ trình học IELTS 1:1'
                      : 'Interactive IELTS Roadmap Preview'}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mb-4">
                    {lang === 'vi'
                      ? 'Chọn band hiện tại & mục tiêu để xem cách Ngân thiết kế giáo trình:'
                      : 'Pick your current & target band to preview Ngân’s syllabus approach:'}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <span className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
                        {lang === 'vi' ? 'Hiện tại' : 'Current'}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {(['4.5', '5.0', '5.5', '6.0'] as CurrentBand[]).map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setCurrentBand(b)}
                            className={`px-2.5 py-1 text-xs font-semibold rounded-md border tabular-nums transition-colors cursor-pointer ${
                              currentBand === b
                                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                                : 'bg-[var(--bg-canvas)] text-[var(--text-ink)] border-[var(--border-rose)]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
                        {lang === 'vi' ? 'Mục tiêu' : 'Target'}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {(['6.5', '7.0', '7.5'] as TargetBand[]).map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setTargetBand(b)}
                            className={`px-2.5 py-1 text-xs font-semibold rounded-md border tabular-nums transition-colors cursor-pointer ${
                              targetBand === b
                                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                                : 'bg-[var(--bg-canvas)] text-[var(--text-ink)] border-[var(--border-rose)]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-lg p-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-ink)] mb-1">
                      <span className="tabular-nums">
                        Band {currentBand} → {targetBand}
                      </span>
                      <span className="text-[var(--accent-primary)]">{durationLabel}</span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {roadmapFocus}
                    </p>
                  </div>
                </div>
              </div>

              {/* Complete 8 Responsibilities List */}
              <div className="mt-7 pt-6 border-t border-[var(--border-rose)] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {TEACHING_BULLETS[lang].map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[var(--text-ink)]/90 leading-relaxed">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* Content Marketing Experience with Live Interactive Channel Preview */}
          {showContent && (
            <article className="bg-[var(--bg-surface)]/55 border border-[var(--border-rose)] rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[var(--border-rose)]">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)] mb-1.5">
                    <Megaphone className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'vi'
                        ? 'Kinh nghiệm Content Marketing'
                        : 'Content Marketing Experience'}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[var(--text-ink)] tracking-tight">
                    {lang === 'vi'
                      ? 'Xây dựng thương hiệu cá nhân & Sáng tạo nội dung'
                      : 'Personal Branding & Multi-Platform Content Creation'}
                  </h3>
                </div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Facebook · Threads · TikTok
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: 5 Core Bullet Points + Channel Info */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-3">
                    {CONTENT_BULLETS[lang].map((bullet) => (
                      <div key={bullet} className="flex items-start gap-3">
                        <Check
                          className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <p className="text-sm text-[var(--text-ink)]/90 leading-relaxed">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[var(--border-rose)]">
                    <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">
                      {activeChannel.name} — {activeChannel.role[lang]}
                    </p>
                    <p className="text-sm text-[var(--text-ink)] leading-relaxed">
                      {activeChannel.description[lang]}
                    </p>
                  </div>
                </div>

                {/* Right: Interactive Gen-Z Social Feed Simulator */}
                <div className="lg:col-span-6 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <p className="text-xs font-semibold text-[var(--text-muted)]">
                      {lang === 'vi' ? 'Xem trước định dạng nội dung' : 'Interactive Content Preview'}
                    </p>
                    <div
                      role="tablist"
                      aria-label="Select social platform"
                      className="inline-flex items-center gap-1 p-1 bg-[var(--bg-surface)] rounded-lg"
                    >
                      {CHANNELS.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          role="tab"
                          aria-selected={selectedChannelId === ch.id}
                          onClick={() => {
                            setSelectedChannelId(ch.id);
                            setSlideIdx(0);
                          }}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            selectedChannelId === ch.id
                              ? 'bg-[var(--accent-primary)] text-white'
                              : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                          }`}
                        >
                          {ch.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Social Post Preview Card */}
                  <div className="bg-[var(--bg-surface)]/65 border border-[var(--border-rose)] rounded-xl p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-ink)]">
                          {PROFILE.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {activeChannel.handle} · {activeChannel.name}
                        </p>
                      </div>
                      <span className="text-xs text-[var(--accent-primary)] font-medium">
                        {activeChannel.format[lang].split('·')[0]}
                      </span>
                    </div>

                    <p className="font-display text-lg font-semibold text-[var(--text-ink)] leading-snug">
                      {activeChannel.mockPostTitle[lang]}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[var(--text-ink)]/85 leading-relaxed">
                      {activeChannel.mockPostBody[lang]}
                    </p>

                    {/* Clickable Carousel / Storyboard Steps */}
                    <div className="mt-4 pt-3.5 border-t border-[var(--border-rose)]">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                          {lang === 'vi' ? 'Cấu trúc Slide / Scene' : 'Slide / Scene Flow'}
                        </span>
                        <span className="text-[11px] font-semibold text-[var(--accent-primary)] tabular-nums">
                          0{slideIdx + 1} / 0{activeChannel.mockSlides[lang].length}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {activeChannel.mockSlides[lang].map((slideText, i) => (
                          <button
                            key={slideText}
                            type="button"
                            onClick={() => setSlideIdx(i)}
                            className={`text-left p-2.5 rounded-lg border text-[11px] leading-snug transition-colors cursor-pointer ${
                              slideIdx === i
                                ? 'bg-[var(--bg-canvas)] border-[var(--accent-primary)] text-[var(--text-ink)] font-semibold'
                                : 'bg-[var(--bg-canvas)]/60 border-[var(--border-rose)] text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                            }`}
                          >
                            {slideText}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Like / Save Actions */}
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-[var(--border-rose)]">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setLikedChannels((prev) => ({
                              ...prev,
                              [activeChannel.id]: !prev[activeChannel.id],
                            }))
                          }
                          aria-pressed={isLiked}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors ${
                            isLiked
                              ? 'text-[var(--accent-primary)]'
                              : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{isLiked ? 'Liked' : 'Like'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setSavedChannels((prev) => ({
                              ...prev,
                              [activeChannel.id]: !prev[activeChannel.id],
                            }))
                          }
                          aria-pressed={isSaved}
                          className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors ${
                            isSaved
                              ? 'text-[var(--accent-primary)]'
                              : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                          }`}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>

                      <p className="text-[11px] text-[var(--text-muted)]">
                        {activeChannel.pillars[lang][slideIdx]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
