export type Language = 'vi' | 'en';
export type PinkTheme = 'milk' | 'strawberry' | 'ballet';

export interface ProofMetric {
  value: string;
  label: Record<Language, string>;
  detail: Record<Language, string>;
}

export interface HeroSlide {
  id: string;
  image: string;
  caption: Record<Language, string>;
  rollLabel: string;
  alt: Record<Language, string>;
}

export interface WorkflowStage {
  id: string;
  step: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  tools: string[];
}

export interface ChannelDetail {
  id: 'threads' | 'tiktok' | 'facebook';
  name: string;
  handle: string;
  role: Record<Language, string>;
  format: Record<Language, string>;
  description: Record<Language, string>;
  pillars: Record<Language, string[]>;
  mockPostTitle: Record<Language, string>;
  mockPostBody: Record<Language, string>;
  mockSlides: Record<Language, string[]>;
}

export interface ProjectItem {
  id: string;
  category: 'strategy' | 'content' | 'model';
  categoryLabel: Record<Language, string>;
  period: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  image?: string;
  imageAlt?: Record<Language, string>;
  diagramType?: 'fourPs';
  spanClass: string;
  highlights: Record<Language, string[]>;
  tools: string[];
  outcome: Record<Language, string>;
}

export interface SkillItem {
  id: string;
  name: Record<Language, string>;
  type: 'core' | 'tool';
  application: Record<Language, string>;
  relatedContexts: Record<Language, string[]>;
}

export interface HobbyItem {
  id: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  image: string;
  imageAlt: Record<Language, string>;
  description: Record<Language, string>;
  workSynergy: Record<Language, string>;
  traits: Record<Language, string[]>;
}

export const PROFILE = {
  name: 'Lê Minh Ngân',
  email: 'leminhngan27092007@gmail.com',
  university: {
    vi: 'Đại học Ngoại thương (FTU)',
    en: 'Foreign Trade University (FTU)',
  },
  major: {
    vi: 'Digital Marketing',
    en: 'Digital Marketing',
  },
  studyPeriod: {
    vi: '2025 – Dự kiến tốt nghiệp 2029',
    en: '2025 – Expected Graduation 2029',
  },
  courses: ['Principles of Marketing', 'Consumer Behavior', 'Digital Marketing'],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'cafe-film',
    image: '/src/assets/images/genz_hero_portrait_1796277804036.jpg',
    rollLabel: 'Roll 01 · Hanoi Café · 35mm',
    caption: {
      vi: 'FTU Digital Marketing ’29 · IELTS Mentor & Creator',
      en: 'FTU Digital Marketing ’29 · IELTS Mentor & Creator',
    },
    alt: {
      vi: 'Ảnh film 35mm chân dung Lê Minh Ngân mặc cardigan hồng phấn tại quán cà phê nắng nhẹ',
      en: 'Candid 35mm film portrait of Lê Minh Ngân in a pastel pink cardigan at a sunlit cafe',
    },
  },
  {
    id: 'lookbook-film',
    image: '/src/assets/images/genz_lookbook_model_1796277805712.jpg',
    rollLabel: 'Roll 02 · Lookbook · Retro Cam',
    caption: {
      vi: 'Người mẫu ảnh / KOL · Thẩm mỹ nhẹ nhàng & tự nhiên',
      en: 'Photo Model / KOL · Soft pastel editorial lookbook',
    },
    alt: {
      vi: 'Ảnh lookbook phong cách Hàn Quốc trẻ trung cầm máy ảnh kỹ thuật số cổ điển',
      en: 'Korean-inspired Gen-Z lookbook portrait holding a retro compact digital camera',
    },
  },
  {
    id: 'desk-film',
    image: '/src/assets/images/genz_creator_desk_1796277804903.jpg',
    rollLabel: 'Roll 03 · Study & Content Desk',
    caption: {
      vi: 'Lên ý tưởng Canva, dựng CapCut & vận hành 07 khóa học',
      en: 'Canva design, CapCut editing & running 07 IELTS cohorts',
    },
    alt: {
      vi: 'Góc làm việc sáng tạo nội dung với tai nghe hồng pastel và trà matcha đá',
      en: 'Minimalist Gen-Z study desk with pastel pink headphones and iced matcha',
    },
  },
];

export const UI_COPY = {
  nav: {
    about: { vi: 'Giới thiệu', en: 'About' },
    experience: { vi: 'Kinh nghiệm', en: 'Experience' },
    projects: { vi: 'Dự án', en: 'Projects' },
    skills: { vi: 'Kỹ năng', en: 'Skills' },
    lifestyle: { vi: 'Đời sống', en: 'Lifestyle' },
    cta: { vi: 'Kết nối', en: 'Connect' },
  },
  hero: {
    kicker: {
      vi: 'FTU ’29 · Digital Marketing · Gen Z Creator',
      en: 'FTU ’29 · Digital Marketing · Gen Z Creator',
    },
    headline: {
      vi: 'Kể chuyện bằng thẩm mỹ Gen Z, tư duy chiến lược & năng lượng tích cực.',
      en: 'Storytelling shaped by Gen-Z aesthetics, strategy & authentic energy.',
    },
    objectiveTitle: {
      vi: 'Mục tiêu nghề nghiệp',
      en: 'Career Objective',
    },
    objective: {
      vi: 'Sinh viên năm hai chuyên ngành Digital Marketing tại Đại học Ngoại thương (FTU) với nền tảng tiếng Anh vững chắc (IELTS 7.5, SAT 1510) và kinh nghiệm thực chiến trong việc xây dựng thương hiệu cá nhân, sáng tạo nội dung đa nền tảng (Threads, TikTok, Facebook) cũng như vận hành mô hình giảng dạy độc lập. Mong muốn ứng tuyển vào môi trường năng động để phát huy tư duy sáng tạo, khả năng giao tiếp, thẩm mỹ hình ảnh và kỹ năng kể chuyện (storytelling), hướng tới mục tiêu phát triển toàn diện trong các lĩnh vực Marketing, Sáng tạo nội dung, Giáo dục và Người mẫu ảnh/KOL.',
      en: 'Sophomore majoring in Digital Marketing at Foreign Trade University (FTU) with a strong academic foundation in English (IELTS 7.5, SAT 1510) and hands-on experience in personal branding, multi-platform content creation (Threads, TikTok, Facebook), and operating an independent teaching business. Seeking a dynamic environment to apply creative thinking, communication, visual aesthetics, and storytelling toward holistic growth across Marketing, Content Creation, Education, and Photo Modeling / KOL.',
    },
    primaryBtn: { vi: 'Xem dự án nổi bật', en: 'Explore Projects' },
    secondaryBtn: { vi: 'Lưu / In CV', en: 'Save / Print CV' },
    focusAreas: {
      vi: 'Marketing · Sáng tạo nội dung · Giáo dục · Người mẫu ảnh / KOL',
      en: 'Marketing · Content Creation · Education · Photo Model / KOL',
    },
  },
  marquee: {
    vi: 'Digital Marketing · IELTS 7.5 · SAT 1510 · Threads & TikTok Creator · Storytelling · Photo Model / KOL · FTU ’29',
    en: 'Digital Marketing · IELTS 7.5 · SAT 1510 · Threads & TikTok Creator · Storytelling · Photo Model / KOL · FTU ’29',
  },
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '7.5',
    label: { vi: 'IELTS Academic', en: 'IELTS Academic' },
    detail: { vi: 'Nền tảng học thuật & giảng dạy', en: 'Academic & teaching foundation' },
  },
  {
    value: '1510',
    label: { vi: 'Điểm SAT', en: 'SAT Score' },
    detail: { vi: 'Tư duy phân tích & ngôn ngữ', en: 'Analytical & verbal reasoning' },
  },
  {
    value: '07',
    label: { vi: 'Khóa IELTS cấp tốc', en: 'Intensive IELTS Cohorts' },
    detail: { vi: 'Thiết kế & vận hành 2–3 tháng/khóa', en: 'Designed & run 2–3 months each' },
  },
  {
    value: '35',
    label: { vi: 'Học viên trực tiếp', en: 'Direct Students' },
    detail: { vi: 'Giảng dạy, chấm chữa & đồng hành', en: 'Taught, graded & mentored 1-on-1' },
  },
];

export const CERTIFICATES = [
  {
    name: 'IELTS Academic',
    score: '7.5',
    note: { vi: 'Chứng chỉ tiếng Anh học thuật quốc tế', en: 'International Academic English Proficiency' },
  },
  {
    name: 'SAT',
    score: '1510',
    note: { vi: 'Kỳ thi chuẩn hóa đánh giá năng lực học thuật', en: 'Standardized College Readiness Assessment' },
  },
  {
    name: 'MOS Word',
    score: 'Certified',
    note: { vi: 'Microsoft Office Specialist — Biên soạn tài liệu', en: 'Microsoft Office Specialist — Document Architecture' },
  },
];

export const TEACHING_BULLETS: Record<Language, string[]> = {
  vi: [
    'Giảng dạy IELTS trực tuyến trên nền tảng Zoom và Google Meet.',
    'Thiết kế và triển khai 07 khóa học IELTS cấp tốc (2–3 tháng/khóa), trực tiếp giảng dạy 35 học viên.',
    'Tự xây dựng giáo trình, tài liệu học tập và lựa chọn nguồn ôn luyện phù hợp với từng mục tiêu đầu ra.',
    'Tư vấn lộ trình học tập, theo dõi tiến độ và hỗ trợ học viên trong suốt khóa học.',
    'Quản lý toàn bộ hoạt động vận hành lớp học: lịch học, giao bài, chấm chữa, phản hồi và chăm sóc học viên.',
    'Tuyển dụng và phối hợp với cộng tác viên hỗ trợ chấm bài.',
    'Chủ động xây dựng thương hiệu cá nhân trên Threads, Facebook và Instagram nhằm thu hút học viên.',
    'Sử dụng Meta Business Suite để quản lý nội dung, tin nhắn và hoạt động tuyển sinh.',
  ],
  en: [
    'Teach online IELTS classes on Zoom and Google Meet.',
    'Designed and launched 07 intensive IELTS cohorts (2–3 months each), directly teaching 35 students.',
    'Independently authored curricula, learning materials, and tailored prep resources for each target band.',
    'Consulted personalized study roadmaps, tracked progress, and mentored learners throughout each cohort.',
    'Managed end-to-end class operations: scheduling, assignments, grading, feedback, and student care.',
    'Recruited and coordinated grading collaborators to maintain consistent turnaround quality.',
    'Proactively built a personal brand across Threads, Facebook, and Instagram for student acquisition.',
    'Operated Meta Business Suite to schedule content, handle inquiries, and manage enrollment.',
  ],
};

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'acquisition',
    step: '01',
    title: { vi: 'Thương hiệu & Tuyển sinh', en: 'Branding & Enrollment' },
    summary: {
      vi: 'Sản xuất nội dung tự nhiên trên Threads, Facebook, Instagram; quản lý hộp thư và phễu tư vấn qua Meta Business Suite.',
      en: 'Publish organic educational & lifestyle content across Threads, Facebook, Instagram; manage leads in Meta Business Suite.',
    },
    tools: ['Threads', 'Meta Business Suite', 'Canva'],
  },
  {
    id: 'curriculum',
    step: '02',
    title: { vi: 'Tư vấn lộ trình & Giáo trình', en: 'Roadmap & Curriculum' },
    summary: {
      vi: 'Đánh giá đầu vào 1:1, thiết kế giáo trình cấp tốc 2–3 tháng và chọn lọc tài liệu phù hợp từng mục tiêu band điểm.',
      en: 'Conduct 1-on-1 diagnostic consultations, craft 2–3 month intensive syllabi, and curate target-specific resources.',
    },
    tools: ['Google Workspace', 'MOS Word', 'Canva'],
  },
  {
    id: 'operations',
    step: '03',
    title: { vi: 'Giảng dạy & Điều phối CTV', en: 'Teaching & Team Ops' },
    summary: {
      vi: 'Đứng lớp trực tiếp qua Zoom/Google Meet cho 35 học viên, theo sát tiến độ và điều phối cộng tác viên chấm chữa bài.',
      en: 'Deliver live sessions via Zoom & Google Meet for 35 learners while coordinating grading collaborators.',
    },
    tools: ['Zoom', 'Google Meet', 'Google Workspace'],
  },
];

export const CONTENT_BULLETS: Record<Language, string[]> = {
  vi: [
    'Xây dựng và phát triển kênh nội dung trên Facebook, Threads và TikTok.',
    'Lên ý tưởng, viết caption và triển khai tuyến nội dung chia sẻ kiến thức về IELTS và phong cách sống.',
    'Thiết kế hình ảnh, infographic và slide bài giảng bằng Canva.',
    'Biên tập video ngắn bằng CapCut phục vụ mục đích giảng dạy và truyền thông.',
    'Thực hiện hoạt động tuyển sinh thông qua chiến lược nội dung tự nhiên và tương tác trực tiếp với người theo dõi.',
  ],
  en: [
    'Built and grew multi-platform content channels across Facebook, Threads, and TikTok.',
    'Ideated topics, wrote engaging captions, and executed content pillars around IELTS mastery and lifestyle.',
    'Designed visual posts, infographics, and lesson slide decks in Canva.',
    'Edited short-form educational and lifestyle videos in CapCut for teaching and brand communication.',
    'Drove organic student enrollment through authentic storytelling and direct community engagement.',
  ],
};

export const CHANNELS: ChannelDetail[] = [
  {
    id: 'threads',
    name: 'Threads',
    handle: '@minhngan.daily',
    role: { vi: 'Storytelling & Tuyển sinh tự nhiên', en: 'Storytelling & Organic Conversion' },
    format: { vi: 'Micro-essays · Tips học IELTS · Tương tác trực tiếp', en: 'Micro-essays · Study Notes · Direct DMs' },
    description: {
      vi: 'Kênh chủ lực giúp xây dựng uy tín cá nhân thông qua các bài viết ngắn gần gũi về kinh nghiệm thi IELTS 7.5, học tập tại FTU và đời sống sinh viên năng động.',
      en: 'Primary organic discovery channel building personal authority through relatable short-form writing on IELTS 7.5 prep, FTU life, and student routines.',
    },
    pillars: {
      vi: ['Tips học IELTS thực chiến', 'Nhật ký sinh viên FTU', 'Tư vấn lộ trình qua tin nhắn trực tiếp'],
      en: ['Actionable IELTS study tips', 'FTU student lifestyle notes', 'Direct message roadmap consulting'],
    },
    mockPostTitle: {
      vi: 'Cách mình tự thiết kế lộ trình 2 tháng cho học viên mất gốc Writing',
      en: 'How I structure a 2-month intensive Writing roadmap for busy students',
    },
    mockPostBody: {
      vi: 'Thay vì học thuộc mẫu câu cứng nhắc, mỗi buổi tụi mình chỉ tập trung 1 cấu trúc lập luận rõ ràng + chấm sửa trực tiếp từng câu qua Google Docs. Nhắn tin để Ngân tư vấn lộ trình phù hợp nha!',
      en: 'Instead of memorizing rigid templates, each session focuses on 1 clear argument frame + live line-by-line Google Docs feedback. DM me for a personalized roadmap!',
    },
    mockSlides: {
      vi: ['Hook: Đừng học tủ Writing', 'Step 1: Chia nhỏ tiêu chí chấm', 'Step 2: Sửa lỗi lặp từ vựng'],
      en: ['Hook: Ditch memorized essays', 'Step 1: Break down band criteria', 'Step 2: Fix lexical repetition'],
    },
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@ngan.studyvlog',
    role: { vi: 'Video ngắn & Hình ảnh cá nhân', en: 'Short-Form Video & Visual Aesthetic' },
    format: { vi: 'CapCut Reels · Study Vlog · Lifestyle & Dance', en: 'CapCut Reels · Study Vlogs · Lifestyle & Dance' },
    description: {
      vi: 'Biên tập video nhịp nhàng bằng CapCut kết hợp tư duy thẩm mỹ, góc quay chỉn chu và ngôn ngữ hình thể tự tin trước ống kính.',
      en: 'Rhythmic short-form editing in CapCut pairing visual aesthetics, clean framing, and confident on-camera presence.',
    },
    pillars: {
      vi: ['Video giảng dạy từ vựng & kỹ năng', 'Vlog một ngày cân bằng học & dạy', 'Clip nhảy & phong cách cá nhân'],
      en: ['Bite-sized IELTS vocabulary clips', 'Day-in-the-life study & teach vlogs', 'Dance & personal style reels'],
    },
    mockPostTitle: {
      vi: 'Một ngày của sinh viên Digital Marketing FTU dạy IELTS buổi tối',
      en: 'A day in the life of an FTU Digital Marketing student & evening IELTS mentor',
    },
    mockPostBody: {
      vi: 'Sáng học Consumer Behavior ở trường, chiều tập Pilates & dựng slide Canva, tối lên Zoom cùng lớp cấp tốc. Cut nhịp 0.4s trên CapCut cho cảm giác tươi mới!',
      en: 'Morning Consumer Behavior lecture, afternoon Pilates & Canva slides, evening live Zoom class. Edited in CapCut with crisp 0.4s rhythm cuts!',
    },
    mockSlides: {
      vi: ['00:00 Morning Matcha & FTU', '00:08 Canva Slide Prep', '00:15 Live Zoom Class'],
      en: ['00:00 Morning Matcha & FTU', '00:08 Canva Slide Prep', '00:15 Live Zoom Class'],
    },
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Lê Minh Ngân · IELTS & Lifestyle',
    role: { vi: 'Hệ thống tài liệu & Chốt đăng ký', en: 'Resource Hub & Enrollment Ops' },
    format: { vi: 'Canva Infographics · Tài liệu ôn tập · Meta Business Suite', en: 'Canva Infographics · Study Guides · Meta Business Suite' },
    description: {
      vi: 'Nơi lưu trữ bài chia sẻ chuyên sâu, infographic học thuật thiết kế trên Canva và quản lý quy trình chăm sóc học viên qua Meta Business Suite.',
      en: 'Longer-form educational posts, Canva-crafted infographics, and structured enrollment follow-up via Meta Business Suite.',
    },
    pillars: {
      vi: ['Infographic tổng hợp kiến thức', 'Feedback & tiến độ học viên', 'Quản lý lịch tư vấn qua Meta Suite'],
      en: ['Visual study infographics', 'Student progress & testimonials', 'Consultation scheduling via Meta Suite'],
    },
    mockPostTitle: {
      vi: 'Bộ Infographic 15 Collocations ăn điểm Speaking Part 2 (Thiết kế Canva)',
      en: 'Canva Carousel: 15 Natural Collocations for IELTS Speaking Part 2',
    },
    mockPostBody: {
      vi: 'Tổng hợp slide màu pastel dịu mắt giúp học viên dễ lưu về ôn trên điện thoại. Quản lý tin nhắn đăng ký & gửi link test đầu vào qua Meta Business Suite.',
      en: 'Soft pastel mobile-friendly study slides learners love saving. Inquiries and diagnostic links managed smoothly via Meta Business Suite.',
    },
    mockSlides: {
      vi: ['Slide 1: Bìa chủ đề Speaking', 'Slide 2: 5 cụm từ miêu tả cảm xúc', 'Slide 3: Ví dụ áp dụng Band 7.5+'],
      en: ['Slide 1: Speaking Cover', 'Slide 2: 5 Emotion Collocations', 'Slide 3: Band 7.5+ Sample'],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'threads-enrollment',
    category: 'strategy',
    categoryLabel: { vi: 'Chiến lược & Tuyển sinh', en: 'Strategy & Enrollment' },
    period: '01/2025 – Hiện tại',
    title: {
      vi: 'Dự án cá nhân – Tuyển sinh học viên qua mạng xã hội',
      en: 'Personal Project – Social Media Student Acquisition',
    },
    subtitle: {
      vi: 'Xây dựng phễu nội dung tự nhiên từ Threads đến tư vấn 1:1 & vận hành 07 khóa học',
      en: 'Organic content funnel from Threads to 1:1 consulting & 07 active IELTS cohorts',
    },
    summary: {
      vi: 'Tự xây dựng chiến lược nội dung trên Threads để tiếp cận đúng học viên mục tiêu, chuyển đổi người theo dõi thành 35 học viên thông qua tư vấn cá nhân hóa và quản lý trọn vẹn hành trình sau khóa học.',
      en: 'Built a targeted Threads content strategy to reach prospective IELTS learners, converting followers into 35 enrolled students through personal consulting and end-to-end post-course care.',
    },
    image: '/src/assets/images/genz_creator_desk_1796277804903.jpg',
    imageAlt: {
      vi: 'Góc bàn học và sáng tạo nội dung Digital Marketing với tai nghe hồng pastel',
      en: 'Gen-Z creator workspace with pastel pink headphones and iced matcha',
    },
    spanClass: 'md:col-span-2',
    highlights: {
      vi: [
        'Xây dựng chiến lược nội dung trên Threads nhằm tiếp cận đúng nhóm học viên tiềm năng.',
        'Chuyển đổi người theo dõi thành học viên thông qua tư vấn trực tiếp và xây dựng uy tín cá nhân.',
        'Tự quản lý toàn bộ quy trình từ truyền thông, tư vấn, chốt đăng ký đến chăm sóc sau khóa học.',
      ],
      en: [
        'Developed a Threads content strategy tailored to reach high-intent IELTS learners.',
        'Converted followers into paying students via direct 1-on-1 consultations and authentic personal credibility.',
        'Managed the full lifecycle independently from awareness and consultation to enrollment and post-course care.',
      ],
    },
    tools: ['Threads', 'Meta Business Suite', 'Canva', 'Google Workspace'],
    outcome: {
      vi: '07 khóa học cấp tốc · 35 học viên trực tiếp · 100% tuyển sinh tự nhiên',
      en: '07 intensive cohorts · 35 direct students · 100% organic acquisition',
    },
  },
  {
    id: 'principles-4ps',
    category: 'strategy',
    categoryLabel: { vi: 'Dự án học thuật FTU', en: 'FTU Academic Case' },
    period: '2025 – 2026',
    title: {
      vi: 'Dự án học phần Principles of Marketing',
      en: 'Principles of Marketing — 4Ps Strategy Project',
    },
    subtitle: {
      vi: 'Nghiên cứu thị trường & hoạch định chiến lược Marketing theo mô hình 4Ps',
      en: 'Market research, business case analysis & 4Ps marketing framework',
    },
    summary: {
      vi: 'Thực hiện dự án nhóm phân tích tình huống doanh nghiệp thực tế, nghiên cứu hành vi thị trường và đề xuất giải pháp chiến lược theo mô hình Product – Price – Place – Promotion.',
      en: 'Collaborated in a team project analyzing a real business case, conducting market research, and proposing actionable Product, Price, Place, and Promotion solutions.',
    },
    diagramType: 'fourPs',
    spanClass: 'md:col-span-1',
    highlights: {
      vi: [
        'Thực hiện dự án nhóm về xây dựng chiến lược Marketing theo mô hình 4Ps.',
        'Phân tích tình huống doanh nghiệp, nghiên cứu thị trường và đề xuất giải pháp Marketing.',
        'Tham gia xây dựng nội dung thuyết trình và báo cáo nhóm, đạt kết quả học tập tốt.',
      ],
      en: [
        'Executed a team project designing a comprehensive Marketing strategy using the 4Ps model.',
        'Analyzed business cases, conducted market research, and formulated strategic recommendations.',
        'Co-authored presentation decks and written reports, achieving strong academic evaluation.',
      ],
    },
    tools: ['Principles of Marketing', 'Consumer Behavior', 'Canva', 'MOS Word'],
    outcome: {
      vi: 'Báo cáo chiến lược 4Ps & bài thuyết trình đạt đánh giá tích cực tại FTU',
      en: '4Ps strategy report & team presentation with strong academic results at FTU',
    },
  },
  {
    id: 'kol-lookbook',
    category: 'model',
    categoryLabel: { vi: 'Người mẫu ảnh & KOL', en: 'Photo Model & KOL' },
    period: '2025 – Hiện tại',
    title: {
      vi: 'Định hình phong cách hình ảnh & Người mẫu ảnh / KOL',
      en: 'Visual Branding & Photo Model / KOL Lookbook',
    },
    subtitle: {
      vi: 'Biểu cảm tự nhiên trước ống kính, thẩm mỹ Gen Z & hợp tác thương hiệu',
      en: 'Natural camera poise, Gen-Z pastel aesthetic & brand collaboration',
    },
    summary: {
      vi: 'Kết hợp nền tảng rèn luyện Dance & Pilates giúp kiểm soát ngôn ngữ hình thể linh hoạt, cùng tư duy thẩm mỹ màu nước để tạo nên hình ảnh trẻ trung, trong trẻo và phù hợp với các thương hiệu thời trang, làm đẹp và giáo dục.',
      en: 'Combining Dance & Pilates body awareness with watercolor-trained color sensibility to deliver fresh, youthful visuals for fashion, beauty, and education brands.',
    },
    image: '/src/assets/images/genz_lookbook_model_1796277805712.jpg',
    imageAlt: {
      vi: 'Ảnh lookbook phong cách Hàn Quốc nhẹ nhàng cầm máy ảnh nhỏ',
      en: 'Soft Korean-inspired Gen-Z lookbook photo holding a retro camera',
    },
    spanClass: 'md:col-span-1',
    highlights: {
      vi: [
        'Sự tự tin và biểu cảm tự nhiên trước ống kính nhờ thói quen Dance & Pilates.',
        'Khả năng phối hợp concept trang phục, ánh sáng và bảng màu tinh tế.',
        'Kết hợp kể chuyện (storytelling) tự nhiên giúp nội dung KOL dễ tạo thiện cảm.',
      ],
      en: [
        'Natural confidence and camera presence honed through weekly Dance & Pilates.',
        'Strong eye for wardrobe, lighting, and cohesive pastel color direction.',
        'Seamless integration of authentic storytelling for relatable brand partnerships.',
      ],
    },
    tools: ['Storytelling', 'CapCut', 'Canva', 'Personal Branding'],
    outcome: {
      vi: 'Sẵn sàng hợp tác Lookbook, UGC & Chiến dịch KOL trẻ trung',
      en: 'Available for Lookbook shoots, UGC & Youth Lifestyle KOL campaigns',
    },
  },
  {
    id: 'content-studio',
    category: 'content',
    categoryLabel: { vi: 'Sáng tạo nội dung đa nền tảng', en: 'Multi-Platform Content' },
    period: '2025 – Hiện tại',
    title: {
      vi: 'Hệ thống ấn phẩm Canva & Video ngắn CapCut',
      en: 'Canva Visual Systems & CapCut Short-Form Reels',
    },
    subtitle: {
      vi: 'Infographic học thuật, slide bài giảng và video truyền thông tự nhiên',
      en: 'Educational infographics, lesson decks & organic short-form video production',
    },
    summary: {
      vi: 'Thiết kế đồng bộ bộ nhận diện tài liệu học tập IELTS, infographic chia sẻ mẹo học và biên tập chuỗi video ngắn trên TikTok/Facebook nhằm gia tăng mức độ lưu giữ và tương tác của người theo dõi.',
      en: 'Designed cohesive IELTS study decks and visual infographics in Canva alongside short-form CapCut video edits tailored to boost retention and organic engagement.',
    },
    image: '/src/assets/images/genz_watercolor_lego_1796277805786.jpg',
    imageAlt: {
      vi: 'Sổ vẽ màu nước hoa hồng pastel cùng mô hình cây hoa anh đào LEGO trên bàn vải lanh',
      en: 'Pastel pink floral watercolor sketchbook and cherry blossom LEGO build',
    },
    spanClass: 'md:col-span-2',
    highlights: {
      vi: [
        'Thiết kế hình ảnh, infographic và slide bài giảng bằng Canva với bố cục sáng rõ.',
        'Biên tập video ngắn bằng CapCut phục vụ cả mục đích giảng dạy lẫn truyền thông.',
        'Ứng dụng tư duy màu nước vào phối màu ấn phẩm nhẹ nhàng, dễ đọc trên di động.',
      ],
      en: [
        'Created crisp infographics and interactive lesson slides in Canva.',
        'Edited engaging short-form videos in CapCut for both teaching and organic reach.',
        'Applied watercolor color harmony principles for mobile-friendly visual clarity.',
      ],
    },
    tools: ['Canva', 'CapCut', 'Copywriting', 'Facebook', 'TikTok'],
    outcome: {
      vi: 'Hệ thống nội dung đồng nhất cho 3 nền tảng Facebook, Threads & TikTok',
      en: 'Unified content system across Facebook, Threads & TikTok',
    },
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'content-marketing',
    type: 'core',
    name: { vi: 'Content Marketing', en: 'Content Marketing' },
    application: {
      vi: 'Xây dựng tuyến nội dung chia sẻ kiến thức IELTS và phong cách sống trên Threads, TikTok, Facebook.',
      en: 'Planning and executing IELTS knowledge & lifestyle content pillars across Threads, TikTok, and Facebook.',
    },
    relatedContexts: {
      vi: ['Kinh nghiệm Content Marketing', 'Dự án Tuyển sinh Threads'],
      en: ['Content Marketing Experience', 'Threads Acquisition Project'],
    },
  },
  {
    id: 'social-media',
    type: 'core',
    name: { vi: 'Social Media Marketing', en: 'Social Media Marketing' },
    application: {
      vi: 'Phát triển tăng trưởng tự nhiên và quản lý lịch đăng, tương tác cộng đồng trên đa nền tảng.',
      en: 'Driving organic growth, scheduling, and audience engagement across social channels.',
    },
    relatedContexts: {
      vi: ['IELTS Mentor & Vận hành', 'Meta Business Suite'],
      en: ['IELTS Mentor & Ops', 'Meta Business Suite'],
    },
  },
  {
    id: 'personal-branding',
    type: 'core',
    name: { vi: 'Xây dựng thương hiệu cá nhân', en: 'Personal Branding' },
    application: {
      vi: 'Định vị hình ảnh mentor trẻ trung, đáng tin cậy và có thẩm mỹ riêng để thu hút học viên & cơ hội KOL.',
      en: 'Shaping a trustworthy, aesthetic mentor & creator persona that attracts learners and brand collaborations.',
    },
    relatedContexts: {
      vi: ['Tuyển sinh 35 học viên', 'Lookbook & KOL'],
      en: ['35-Student Enrollment', 'Lookbook & KOL'],
    },
  },
  {
    id: 'copywriting',
    type: 'core',
    name: { vi: 'Copywriting', en: 'Copywriting' },
    application: {
      vi: 'Viết caption kể chuyện (storytelling), bài chia sẻ kiến thức súc tích và kịch bản video ngắn.',
      en: 'Crafting storytelling captions, concise educational posts, and short-form video hooks.',
    },
    relatedContexts: {
      vi: ['Threads & Facebook', 'Slide & Báo cáo FTU'],
      en: ['Threads & Facebook', 'FTU Decks & Reports'],
    },
  },
  {
    id: 'customer-care',
    type: 'core',
    name: { vi: 'Chăm sóc khách hàng', en: 'Customer Care' },
    application: {
      vi: 'Theo sát tiến độ từng học viên, phản hồi bài tập nhanh chóng và duy trì kết nối sau khóa học.',
      en: 'Tracking individual learner progress, delivering timely feedback, and nurturing post-course relationships.',
    },
    relatedContexts: {
      vi: ['07 khóa học IELTS', 'Quản lý 35 học viên'],
      en: ['07 IELTS Cohorts', '35 Direct Learners'],
    },
  },
  {
    id: 'sales-consulting',
    type: 'core',
    name: { vi: 'Tư vấn bán hàng', en: 'Consultative Sales' },
    application: {
      vi: 'Tư vấn lộ trình học cá nhân hóa qua tin nhắn trực tiếp và chuyển đổi người theo dõi thành học viên.',
      en: 'Conducting tailored roadmap consultations via DMs and converting followers into enrolled students.',
    },
    relatedContexts: {
      vi: ['Dự án Tuyển sinh cá nhân', 'Meta Business Suite'],
      en: ['Personal Enrollment Project', 'Meta Business Suite'],
    },
  },
  {
    id: 'course-ops',
    type: 'core',
    name: { vi: 'Quản lý vận hành khóa học', en: 'Course Operations Management' },
    application: {
      vi: 'Điều phối lịch dạy, giáo trình, chấm chữa bài và phối hợp với cộng tác viên chấm bài.',
      en: 'Coordinating schedules, syllabus design, grading workflows, and collaborator management.',
    },
    relatedContexts: {
      vi: ['IELTS Mentor (01/2025 – Hiện tại)', 'Tuyển dụng CTV'],
      en: ['IELTS Mentor (01/2025 – Present)', 'Collaborator Coordination'],
    },
  },
  {
    id: 'canva',
    type: 'tool',
    name: { vi: 'Canva', en: 'Canva' },
    application: {
      vi: 'Thiết kế infographic, ấn phẩm mạng xã hội và slide bài giảng đồng bộ thẩm mỹ.',
      en: 'Designing cohesive infographics, social visuals, and interactive lesson slide decks.',
    },
    relatedContexts: {
      vi: ['Slide giảng dạy IELTS', 'Dự án 4Ps FTU'],
      en: ['IELTS Lesson Decks', 'FTU 4Ps Project'],
    },
  },
  {
    id: 'capcut',
    type: 'tool',
    name: { vi: 'CapCut', en: 'CapCut' },
    application: {
      vi: 'Dựng video ngắn phục vụ giảng dạy, vlog học tập và truyền thông thương hiệu cá nhân.',
      en: 'Editing short-form educational reels, study vlogs, and personal brand videos.',
    },
    relatedContexts: {
      vi: ['Kênh TikTok', 'Video truyền thông khóa học'],
      en: ['TikTok Channel', 'Course Promo Reels'],
    },
  },
  {
    id: 'meta-suite',
    type: 'tool',
    name: { vi: 'Meta Business Suite', en: 'Meta Business Suite' },
    application: {
      vi: 'Quản lý lịch đăng bài, hộp thư tư vấn và theo dõi hiệu quả tuyển sinh trên Facebook/Instagram.',
      en: 'Managing content calendars, consultation inboxes, and enrollment performance across Facebook & Instagram.',
    },
    relatedContexts: {
      vi: ['Tuyển sinh học viên', 'Vận hành khóa học'],
      en: ['Student Acquisition', 'Course Operations'],
    },
  },
  {
    id: 'google-workspace',
    type: 'tool',
    name: { vi: 'Google Workspace', en: 'Google Workspace' },
    application: {
      vi: 'Lưu trữ tài liệu ôn luyện, theo dõi bảng điểm học viên và phối hợp làm việc nhóm.',
      en: 'Organizing study materials, student progress trackers, and collaborative team docs.',
    },
    relatedContexts: {
      vi: ['Quản lý lớp học', 'Dự án nhóm FTU'],
      en: ['Class Tracking', 'FTU Group Projects'],
    },
  },
  {
    id: 'ms-office',
    type: 'tool',
    name: { vi: 'Microsoft Office (MOS Word)', en: 'Microsoft Office (MOS Word)' },
    application: {
      vi: 'Biên soạn giáo trình IELTS chuẩn chỉ và trình bày báo cáo học thuật chuyên nghiệp.',
      en: 'Authoring structured IELTS syllabi and polished academic marketing reports.',
    },
    relatedContexts: {
      vi: ['Chứng chỉ MOS Word', 'Báo cáo Principles of Marketing'],
      en: ['MOS Word Certified', 'Principles of Marketing Report'],
    },
  },
  {
    id: 'zoom-meet',
    type: 'tool',
    name: { vi: 'Zoom & Google Meet', en: 'Zoom & Google Meet' },
    application: {
      vi: 'Tổ chức giảng dạy trực tuyến, tư vấn lộ trình 1:1 và sinh hoạt lớp tương tác.',
      en: 'Hosting live online IELTS classes, 1:1 roadmap consultations, and interactive sessions.',
    },
    relatedContexts: {
      vi: ['07 khóa IELTS cấp tốc', '35 học viên trực tuyến'],
      en: ['07 Intensive IELTS Cohorts', '35 Online Students'],
    },
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: 'dance-pilates',
    title: {
      vi: 'Nhảy hiện đại (Dance) & Pilates',
      en: 'Contemporary Dance & Pilates',
    },
    subtitle: {
      vi: 'Rèn luyện thể chất · Cảm nhạc · Thần thái trước ống kính',
      en: 'Physical vitality · Musicality · On-camera poise',
    },
    image: '/src/assets/images/genz_dance_pilates_1796277805566.jpg',
    imageAlt: {
      vi: 'Áo khoác ballet hồng phấn, tất pilates kem và tai nghe trên sàn gỗ phòng tập đầy nắng',
      en: 'Pastel pink ballet wrap, pilates socks and headphones on sunlit dance studio floor',
    },
    description: {
      vi: 'Duy trì thói quen rèn luyện thể chất và sự dẻo dai hàng tuần; tăng cường sự tự tin trước ống kính, khả năng cảm nhạc và ngôn ngữ hình thể linh hoạt.',
      en: 'Maintaining a weekly routine for strength and flexibility—sharpening camera confidence, musicality, and expressive body language.',
    },
    workSynergy: {
      vi: 'Trực tiếp bổ trợ cho vai trò Người mẫu ảnh / KOL và biên tập video ngắn nhịp nhàng trên TikTok.',
      en: 'Directly elevates Photo Model / KOL shoots and rhythmic short-form video creation on TikTok.',
    },
    traits: {
      vi: ['Ngôn ngữ hình thể linh hoạt', 'Cảm nhạc & nhịp điệu', 'Tự tin trước ống kính'],
      en: ['Expressive posture', 'Rhythm & musicality', 'Camera confidence'],
    },
  },
  {
    id: 'guzheng',
    title: {
      vi: 'Đàn cổ tranh (Guzheng)',
      en: 'Guzheng Traditional Zither',
    },
    subtitle: {
      vi: 'Sự tập trung · Kỷ luật · Kiên nhẫn từng chi tiết',
      en: 'Deep focus · Discipline · Precision in detail',
    },
    image: '/src/assets/images/genz_guzheng_aesthetic_1796277805639.jpg',
    imageAlt: {
      vi: 'Đôi tay gảy đàn cổ tranh gỗ bên bình hoa tulip hồng nhạt dưới nắng chiều',
      en: 'Hands playing wooden Guzheng zither beside soft pink tulips in afternoon sunlight',
    },
    description: {
      vi: 'Rèn luyện sự tập trung cao độ, tính kỷ luật và sự kiên nhẫn trong từng chi tiết nhỏ — bổ trợ trực tiếp cho sự tỉ mỉ trong giảng dạy và quản lý vận hành.',
      en: 'Cultivating deep concentration, personal discipline, and patience for subtle details—reinforcing meticulous teaching and operational management.',
    },
    workSynergy: {
      vi: 'Giúp giữ sự điềm tĩnh khi chấm chữa bài IELTS kỹ lưỡng và điều phối lịch vận hành nhiều lớp song song.',
      en: 'Supports meticulous IELTS feedback and calm coordination across simultaneous class cohorts.',
    },
    traits: {
      vi: ['Tập trung cao độ', 'Kỷ luật cá nhân', 'Tỉ mỉ trong chi tiết'],
      en: ['Sustained focus', 'Self-discipline', 'Attention to detail'],
    },
  },
  {
    id: 'watercolor',
    title: {
      vi: 'Vẽ màu nước (Watercolor Painting)',
      en: 'Watercolor Painting',
    },
    subtitle: {
      vi: 'Tư duy thẩm mỹ · Nhạy bén màu sắc & Bố cục',
      en: 'Visual aesthetics · Color harmony & Composition',
    },
    image: '/src/assets/images/genz_watercolor_lego_1796277805786.jpg',
    imageAlt: {
      vi: 'Sổ vẽ hoa màu nước tông hồng phấn cùng cọ vẽ và hũ nước ánh hồng',
      en: 'Watercolor floral sketchbook with pink washes and brushes on cream linen',
    },
    description: {
      vi: 'Nuôi dưỡng tư duy thẩm mỹ, sự nhạy bén với màu sắc và bố cục, làm nền tảng cho việc thiết kế ấn phẩm truyền thông và định hình phong cách hình ảnh.',
      en: 'Nurturing aesthetic intuition, color sensitivity, and visual balance—forming the creative foundation for graphic design and visual branding.',
    },
    workSynergy: {
      vi: 'Nâng tầm thẩm mỹ cho các slide bài giảng Canva, infographic mạng xã hội và định hướng concept chụp ảnh.',
      en: 'Elevates Canva slide decks, social infographics, and creative art direction for photoshoots.',
    },
    traits: {
      vi: ['Nhạy bén bảng màu', 'Cân bằng bố cục', 'Tư duy nghệ thuật'],
      en: ['Color sensitivity', 'Layout balance', 'Art direction'],
    },
  },
  {
    id: 'lego',
    title: {
      vi: 'Lắp ráp LEGO',
      en: 'LEGO Architectural Building',
    },
    subtitle: {
      vi: 'Tư duy cấu trúc · Logic · Bền bỉ mục tiêu dài hạn',
      en: 'Structural thinking · Logic · Long-term perseverance',
    },
    image: '/src/assets/images/genz_watercolor_lego_1796277805786.jpg',
    imageAlt: {
      vi: 'Mô hình cây hoa anh đào lắp ráp LEGO màu hồng pastel trên bàn nắng',
      en: 'Pastel cherry blossom LEGO build beside creative watercolor journal',
    },
    description: {
      vi: 'Phát triển tư duy cấu trúc, khả năng giải quyết vấn đề theo trình tự logic và sự bền bỉ khi theo đuổi các mục tiêu dài hạn.',
      en: 'Developing structural thinking, sequential problem-solving, and steady perseverance toward long-term creative milestones.',
    },
    workSynergy: {
      vi: 'Phản ánh rõ trong cách xây dựng giáo trình IELTS có hệ thống và phễu chiến lược Marketing 4Ps mạch lạc.',
      en: 'Reflected in structured IELTS syllabus architecture and logical 4Ps marketing strategy execution.',
    },
    traits: {
      vi: ['Tư duy hệ thống', 'Giải quyết vấn đề logic', 'Bền bỉ dài hạn'],
      en: ['Systems thinking', 'Sequential logic', 'Long-term grit'],
    },
  },
];
