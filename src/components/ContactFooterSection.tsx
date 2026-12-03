import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { Language, PROFILE } from '../data/portfolioData';

interface ContactFooterSectionProps {
  lang: Language;
}

type InquiryType = 'marketing' | 'kol' | 'ielts';

export function ContactFooterSection({ lang }: ContactFooterSectionProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>('marketing');
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inquiryOptions: { id: InquiryType; label: Record<Language, string>; subject: string }[] = [
    {
      id: 'marketing',
      label: { vi: 'Tuyển dụng Marketing', en: 'Marketing Role' },
      subject: '[Portfolio Inquiry] Digital Marketing / Content Collaboration',
    },
    {
      id: 'kol',
      label: { vi: 'Booking KOL / Mẫu ảnh', en: 'KOL / Photo Model' },
      subject: '[Booking] Photo Model / KOL Collaboration with Lê Minh Ngân',
    },
    {
      id: 'ielts',
      label: { vi: 'Tư vấn học IELTS', en: 'IELTS Mentoring' },
      subject: '[IELTS Course] Consultation Request',
    },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!senderName.trim() || !senderContact.trim() || !message.trim()) {
      setErrorMsg(
        lang === 'vi'
          ? 'Vui lòng điền đầy đủ họ tên, thông tin liên hệ và lời nhắn.'
          : 'Please fill in your name, contact info, and message.'
      );
      return;
    }

    const activeOption =
      inquiryOptions.find((o) => o.id === inquiryType) ?? inquiryOptions[0];
    const body = `From: ${senderName.trim()} (${senderContact.trim()})\nCategory: ${activeOption.label[lang]}\n\n${message.trim()}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      activeOption.subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoHref;
    setSubmittedNote(
      lang === 'vi'
        ? 'Đã chuẩn bị nội dung email gửi tới Lê Minh Ngân. Bạn cũng có thể sao chép địa chỉ email bên cạnh.'
        : 'Your email draft has been prepared for Lê Minh Ngân. You can also copy the email address directly.'
    );
  };

  return (
    <footer
      id="contact"
      className="no-print border-t border-[var(--border-rose)] bg-[var(--bg-surface)]/65 pt-14 sm:pt-20 pb-10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 border-b border-[var(--border-rose)]">
          {/* Left: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-primary)] mb-2">
                {lang === 'vi' ? '05. Kết nối & Hợp tác' : '05. Connect & Collaborate'}
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-ink)] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'vi'
                  ? 'Sẵn sàng đồng hành trong các dự án Marketing, Giáo dục & Hình ảnh.'
                  : 'Open to Marketing, Education & Brand Modeling Collaborations.'}
              </h2>
            </div>

            <p className="text-sm text-[var(--text-ink)]/90 leading-relaxed max-w-[46ch]">
              {lang === 'vi'
                ? 'Nếu bạn đang tìm kiếm một ứng viên Digital Marketing năng động, cộng tác viên sáng tạo nội dung, người mẫu ảnh/KOL hoặc cần tư vấn lộ trình IELTS cá nhân hóa, hãy gửi lời nhắn cho Ngân nhé.'
                : 'Whether you are looking for a creative Digital Marketing intern, content creator, photo model/KOL, or a personalized IELTS study roadmap, feel free to reach out.'}
            </p>

            {/* Direct Email Card */}
            <div className="bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                  {lang === 'vi' ? 'Email trực tiếp' : 'Direct Email'}
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-ink)] hover:text-[var(--accent-primary)] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-rose)] bg-[var(--bg-surface)]/70 hover:bg-[var(--bg-tint)] text-[var(--text-ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{lang === 'vi' ? 'Đã sao chép' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{lang === 'vi' ? 'Sao chép' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">
                  {lang === 'vi' ? 'Chủ đề liên hệ' : 'Inquiry Topic'}
                </p>
                <div
                  role="tablist"
                  aria-label="Inquiry topic"
                  className="flex flex-wrap gap-1.5 p-1 bg-[var(--bg-surface)] border border-[var(--border-rose)] rounded-lg"
                >
                  {inquiryOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={inquiryType === opt.id}
                      onClick={() => setInquiryType(opt.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        inquiryType === opt.id
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
                      }`}
                    >
                      {opt.label[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--text-ink)] mb-1.5"
                  >
                    {lang === 'vi' ? 'Họ tên / Thương hiệu' : 'Your Name / Brand'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={lang === 'vi' ? 'Nguyễn Lan Anh' : 'Jane Nguyen'}
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-lg text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-[var(--text-ink)] mb-1.5"
                  >
                    {lang === 'vi' ? 'Email hoặc Số điện thoại' : 'Email or Phone'}
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-lg text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--text-ink)] mb-1.5"
                >
                  {lang === 'vi' ? 'Nội dung trao đổi' : 'Message'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'vi'
                      ? 'Chia sẻ ngắn gọn về vị trí, chiến dịch hoặc mục tiêu học IELTS của bạn...'
                      : 'Share a brief note about the role, campaign, or your IELTS goal...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-rose)] rounded-lg text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--accent-primary)] resize-y"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[var(--accent-hover)]">
                  {errorMsg}
                </p>
              )}

              {submittedNote && (
                <p
                  role="status"
                  className="text-xs font-medium text-[var(--text-ink)] bg-[var(--bg-surface)] border border-[var(--border-rose)] rounded-lg px-3.5 py-2.5"
                >
                  {submittedNote}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[var(--text-muted)]">
                  {lang === 'vi'
                    ? 'Mở ứng dụng email với nội dung soạn sẵn.'
                    : 'Opens your mail client with a pre-filled draft.'}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'vi' ? 'Gửi lời nhắn' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Quiet Editorial Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.university[lang]}
          </p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-[var(--text-ink)] transition-colors">
              {lang === 'vi' ? 'Giới thiệu' : 'About'}
            </a>
            <a href="#experience" className="hover:text-[var(--text-ink)] transition-colors">
              {lang === 'vi' ? 'Kinh nghiệm' : 'Experience'}
            </a>
            <a href="#projects" className="hover:text-[var(--text-ink)] transition-colors">
              {lang === 'vi' ? 'Dự án' : 'Projects'}
            </a>
            <a href="#lifestyle" className="hover:text-[var(--text-ink)] transition-colors">
              {lang === 'vi' ? 'Đời sống' : 'Lifestyle'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
