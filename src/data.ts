import { Course, Faculty, Testimonial, GalleryItem, BatchTiming, Notice, BlogPost, FaqItem, Ranker } from './types';

export const COURSES: Course[] = [
  {
    id: 'bssc-railway',
    name: 'Bihar State Special & Railway Exams (BSSC, Civil Court, Police)',
    category: 'Competitive',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=60',
    duration: '6 Months',
    eligibility: '10th / 12th / Graduate',
    description: 'Comprehensive preparation for Bihar Staff Selection Commission (BSSC), Bihar Police Constable, SI, Civil Court, and Railway (RRB NTPC, Group D, ALP) exams.',
    careerOpportunities: [
      'Government Clerk / Assistant',
      'Bihar Police Sub-Inspector / Constable',
      'Railway Ticket Collector / Section Engineer',
      'State Administration Executive'
    ],
    originalFee: 6500,
    discountedFee: 3999,
    features: [
      'Daily 3 Hours Intensive Live Classes',
      'Dedicated Bihar Special G.K & Current Affairs Module',
      'Weekly Offline & Online Mock Tests with Rank Analysis',
      'High-quality Printed PDF Study Materials and Notes',
      'Previous Year Questions (PYQs) Solved Sessions'
    ],
    popular: true
  },
  {
    id: 'ssc-chsl-cgl',
    name: 'SSC Foundation Course (CGL, CHSL, MTS & GD)',
    category: 'Competitive',
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&auto=format&fit=crop&q=60',
    duration: '8 Months',
    eligibility: '12th / Graduation in progress',
    description: 'An exhaustive program covering Quantitative Aptitude, Reasoning, English Language, and General Studies designed to crack Central SSC Exams.',
    careerOpportunities: [
      'Tax Assistant / Inspector',
      'Auditor / Accountant in CAG',
      'Postal Assistant / Sorting Assistant',
      'General Duty Constable in CAPFs'
    ],
    originalFee: 8000,
    discountedFee: 4999,
    features: [
      'Concept-to-Shortcut math tricks by Ranjan Sir',
      'Complete english grammar & vocabulary drills',
      'Speed-test simulator with 100+ full-length tests',
      'Doubt-solving desk active 5 AM to 7 PM',
      'Free Access to Recorded Video Lectures'
    ],
    popular: true
  },
  {
    id: 'intermediate-science',
    name: 'Class 11th & 12th Science (Bihar Board & CBSE)',
    category: 'Academic',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=60',
    duration: '1 Year / 2 Years Program',
    eligibility: '10th Pass (Matric)',
    description: 'Perfect curriculum guidance for Physics, Chemistry, Mathematics, and Biology with high-scoring preparation tactics for the BSEB/CBSE board exam.',
    careerOpportunities: [
      'Higher Studies in B.Sc / B.Tech / MBBS',
      'NDA & Defence Forces Officer Entries',
      'State Technical Services',
      'Professional Degree Entrances'
    ],
    originalFee: 12000,
    discountedFee: 7999,
    features: [
      'Chapter-wise concept clarity & derivation classes',
      'Special focus on Bihar Board MCQ pattern sheets',
      'Doubt-clearing sessions on weekends',
      'Regular Parent-Teacher Meetings (PTMs)',
      'Practical guidance with lab-concept visualizations'
    ],
    popular: false
  },
  {
    id: 'matric-foundation',
    name: 'Class 10th (Matric) Board Success Batch',
    category: 'Academic',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&auto=format&fit=crop&q=60',
    duration: '10 Months',
    eligibility: '9th Pass',
    description: 'Complete syllabus coverage of Mathematics, Science, Social Science, Hindi, Sanskrit, and English with simulated testing to secure a Top-10 state rank.',
    careerOpportunities: [
      'High School Certificate with First Division',
      'Scholarship Program Eligibility',
      'Direct Admission to top Intermediate Colleges'
    ],
    originalFee: 5000,
    discountedFee: 2999,
    features: [
      'Step-by-step math problem solving with Ranjan Sir',
      'Handwritten target-scoring boards notes',
      'Weekly objective and subjective tests',
      'Revision batches in December & January',
      'Special mental confidence boosting classes'
    ],
    popular: true
  },
  {
    id: 'adca-computer',
    name: 'ADCA (Advanced Diploma in Computer Applications) + Typing',
    category: 'Computer',
    image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&auto=format&fit=crop&q=60',
    duration: '12 Months',
    eligibility: '8th Pass & above',
    description: 'Hands-on training in OS, MS Office, Tally Prime, Photoshop, HTML/CSS, and dual-language (Hindi & English) high-speed typing certificate.',
    careerOpportunities: [
      'Data Entry Operator (DEO)',
      'Office Administrator / Executive Assistant',
      'Accountant Assistant with Tally',
      'Cyber Cafe / Digital Center Entrepreneur'
    ],
    originalFee: 6000,
    discountedFee: 3499,
    features: [
      '1:1 Computer Lab Practical Time',
      'Official ADCA Certificate recognized globally',
      'Speed Typing training on official Bihar exam layouts',
      'Project-based learning (Invoicing, Designing, Sheets)',
      'Resume writing and job interview preparation assistance'
    ],
    popular: true
  },
  {
    id: 'spoken-english',
    name: 'Spoken English & Personality Development',
    category: 'Language',
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&auto=format&fit=crop&q=60',
    duration: '3 Months',
    eligibility: 'Basic Hindi reading/writing',
    description: 'Overcome Hesitation, learn fluent English, perfect your pronunciation, build public speaking confidence, and master interview skills.',
    careerOpportunities: [
      'Private Sector Jobs & Front Desk',
      'Customer Support / Call Center Executive',
      'Cracking Group Discussions in Government Entrances',
      'Academic Teaching Careers'
    ],
    originalFee: 3500,
    discountedFee: 1999,
    features: [
      'Group Discussions and Debate sessions daily',
      'Daily vocabulary building & grammar simplified',
      'Microphone and podium practice',
      'Body language & professional attire guidance',
      'Individual accent & pacing correction'
    ],
    popular: false
  }
];

export const FACULTY: Faculty[] = [
  {
    id: 'ranjan-sir',
    name: 'Mr. Ranjan Sir',
    qualification: 'M.Sc. in Mathematics, B.Ed',
    experience: '14+ Years',
    specialization: 'Advanced Mathematics, Quantitative Aptitude & GS',
    bio: 'Director & Chief Academic Officer at Sarochit Super Classes. Known across Tekari and Gaya for simplified short-tricks in mathematics and inspirational mentorship that has enabled 500+ student selections.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=60',
    socials: {
      facebook: '#',
      linkedin: '#'
    }
  },
  {
    id: 'amit-pathak',
    name: 'Prof. Amit Pathak',
    qualification: 'M.A. in English Literature',
    experience: '10+ Years',
    specialization: 'English Grammar, Spoken English & Vocabulary',
    bio: 'Dedicated to erasing English-phobia from rural students. Implements interactive speaking clubs and structural grammar rules that help students score full marks in competitive exams.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=60',
    socials: {
      linkedin: '#',
      instagram: '#'
    }
  },
  {
    id: 'sk-sinha',
    name: 'Er. S. K. Sinha',
    qualification: 'B.Tech in Computer Science',
    experience: '8+ Years',
    specialization: 'Computer Applications, Tally, Networking & Python',
    bio: 'Guides students in practical IT applications. Runs the computer lab, teaches speed-typing shortcuts, and manages the placement drive for digital operator jobs.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=60',
    socials: {
      facebook: '#'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Ajeet Kumar',
    role: 'Student',
    course: 'BSSC Success Batch',
    rating: 5,
    content: 'Under Ranjan Sir\'s direct mentorship, I learned math shortcuts that saved me valuable time. I cleared the BSSC written exam on my very first attempt! The regular mock tests conducted in Tekari gave me exam-hall-like confidence.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=60',
    achievement: 'Selected as BSSC Assistant (2025)'
  },
  {
    id: 'test-2',
    name: 'Priyanka Kumari',
    role: 'Student',
    course: 'ADCA & High-Speed Typing',
    rating: 5,
    content: 'I joined Sarochit classes with absolutely zero computer knowledge. Within months, I was typing at 42 WPM in English and 35 WPM in Hindi. Now, I have secured a data entry operator role in Gaya!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60',
    achievement: 'Typing Speed: 42 WPM (Hindi & English)'
  },
  {
    id: 'test-3',
    name: 'Ramesh Singh',
    role: 'Parent',
    course: 'Class 10th Foundation',
    rating: 5,
    content: 'I was highly worried about my son\'s matriculation boards. Ranjan Sir kept personal track of his weekly test scores, corrected his weak math portions, and guided him. He scored 436/500 marks! Heartfelt thanks!',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=60',
    achievement: 'Son scored 87.2% in Bihar Matric'
  },
  {
    id: 'test-4',
    name: 'Vikash Kumar Pal',
    role: 'Alumni',
    course: 'SSC Foundation & Spoken English',
    rating: 5,
    content: 'The personality development sessions and spoken English class here completely transformed my personality. I was too shy to speak in public, but today I am successfully working as an administrator.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60',
    achievement: 'Cleared Indian Army GD Clerical'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Smart Digiclass Lecture by Ranjan Sir',
    category: 'Classroom',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'gal-2',
    title: 'High-Tech Computer Lab Practicals',
    category: 'Computer Lab',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'gal-3',
    title: 'Annual Meritorious Students Award Ceremony',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'gal-4',
    title: 'Career Counseling Seminar for Parents & Students',
    category: 'Seminars',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'gal-5',
    title: 'BSSC Speed Typing Workshop Session',
    category: 'Workshops',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'gal-6',
    title: 'Sunday Mock Test Session under Board Supervision',
    category: 'Classroom',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&auto=format&fit=crop&q=60'
  }
];

export const BATCH_TIMINGS: BatchTiming[] = [
  {
    id: 'bt-1',
    courseName: 'Bihar State Special / BSSC / Police Combo',
    mode: 'Offline',
    schedule: 'Monday - Saturday',
    timings: {
      morning: '06:00 AM - 09:00 AM',
      evening: '04:00 PM - 07:00 PM'
    }
  },
  {
    id: 'bt-2',
    courseName: 'SSC Foundation (Math + Reasoning + English)',
    mode: 'Hybrid',
    schedule: 'Monday - Saturday',
    timings: {
      morning: '09:00 AM - 12:00 PM',
      evening: '01:00 PM - 04:00 PM'
    }
  },
  {
    id: 'bt-3',
    courseName: 'Intermediate Board (Science: PCM/PCB)',
    mode: 'Offline',
    schedule: 'Monday - Friday',
    timings: {
      morning: '07:30 AM - 10:30 AM',
      afternoon: '02:00 PM - 05:00 PM'
    }
  },
  {
    id: 'bt-4',
    courseName: 'Matric (Class 10th) Board Success Batch',
    mode: 'Offline',
    schedule: 'Monday - Saturday',
    timings: {
      morning: '05:00 AM - 07:30 AM',
      evening: '03:30 PM - 06:00 PM'
    }
  },
  {
    id: 'bt-5',
    courseName: 'ADCA Computer Training & Typing',
    mode: 'Offline',
    schedule: 'Mon / Wed / Fri or Tue / Thu / Sat',
    timings: {
      morning: '10:00 AM - 11:30 AM',
      afternoon: '12:00 PM - 01:30 PM',
      evening: '05:00 PM - 06:30 PM'
    }
  },
  {
    id: 'bt-6',
    courseName: 'Spoken English & Personality Growth',
    mode: 'Online',
    schedule: 'Tuesday, Thursday, Saturday',
    timings: {
      weekend: '07:00 PM - 08:30 PM (Special Interactive)'
    }
  }
];

export const NOTICES: Notice[] = [
  {
    id: 'n-1',
    title: 'Admissions Open for New BSSC & Railway Foundation Batch (July 2026)',
    date: 'July 04, 2026',
    category: 'Admission',
    description: 'Registration started. 15% Early Bird discount is available for the first 30 admissions. Secure your seat now with Mr. Ranjan Sir.'
  },
  {
    id: 'n-2',
    title: 'Bihar Matric Board Mock Test Series Calendar Released',
    date: 'June 28, 2026',
    category: 'Exam',
    description: 'Full syllabus mock tests for Matric 2027 start from July 15th, 2026. Available in both Objective & Subjective paper styles.'
  },
  {
    id: 'n-3',
    title: 'Guru Purnima Special Seminar & Merit Scholarship Test (MST)',
    date: 'June 25, 2026',
    category: 'Events',
    description: 'Appear in MST on July 10th to win up to 100% tuition fee waiver. Open to all students in Tekari block.'
  },
  {
    id: 'n-4',
    title: 'Outstanding ADCA Batch Final Results and Certificate Distribution',
    date: 'June 20, 2026',
    category: 'Result',
    description: 'Congratulations to Abhishek, Pallavi and Golu for scoring Grade A+ in ADCA. Certificates can be collected from Ranjan Sir.'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'b-1',
    title: '5 Golden Math Tricks to Solve Quantitative Aptitude in 10 Seconds',
    category: 'Exam Preparation',
    date: 'June 30, 2026',
    author: 'Mr. Ranjan Sir',
    excerpt: 'Cracking exams like BSSC and SSC CGL requires lightning-fast speed. Learn how to compute compound interest and ratio formulas without using pen and paper.',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'b-2',
    title: 'Why Learning Speed-Typing is Essential for Government Job Aspirants in Bihar',
    category: 'Career Guidance',
    date: 'June 18, 2026',
    author: 'Er. S. K. Sinha',
    excerpt: 'From Civil Court Clerks to BSSC posts, typing speed is an absolute qualifier. Discover the correct posture, hand placements, and practice schedules to exceed 40 WPM easily.',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=60'
  },
  {
    id: 'b-3',
    title: 'Mastering English Tenses: Simple Rules for Hindi Medium Students',
    category: 'Language Tips',
    date: 'May 25, 2026',
    author: 'Prof. Amit Pathak',
    excerpt: 'English grammar doesn’t have to be confusing. We simplify Active & Passive voices using easy-to-remember Bihar-regional examples and tables.',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=60'
  }
];

export const RANKERS: Ranker[] = [
  {
    id: 'r-1',
    name: 'Abhishek Kumar Mandal',
    achievement: 'Selected BSSC Revenue Officer',
    course: 'Competitive Special',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=60'
  },
  {
    id: 'r-2',
    name: 'Pooja Kumari Swarnakar',
    achievement: '458/500 BSEB Matric State Merit',
    course: 'Class 10th Board success',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=60'
  },
  {
    id: 'r-3',
    name: 'Manoj Yadav',
    achievement: 'Selected Bihar Police Sub-Inspector',
    course: 'State Special',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=60'
  },
  {
    id: 'r-4',
    name: 'Kajal Kumari',
    achievement: '92.4% BSEB Inter-Science PCM',
    course: 'Intermediate Board',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=60'
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Where is Sarochit Super Classes located in Tekari, Bihar?',
    answer: 'Our main institute is located In Front of NagarPalika School, Tekari, Gaya, Bihar 824236. It is easily accessible from any part of Tekari town.',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'Who is the director of Sarochit Super Classes?',
    answer: 'The institute is founded and directed by Mr. Ranjan Sir, an esteemed educationalist with over 14 years of teaching experience in high-level Mathematics and General Studies.',
    category: 'General'
  },
  {
    id: 'faq-3',
    question: 'What courses are offered at Sarochit Super Classes?',
    answer: 'We offer specialized training in: 1) Bihar State Special Competitive Exams (BSSC, Bihar Police, Railway), 2) SSC Foundation (CGL, CHSL, GD, MTS), 3) Bihar Board Class 11th & 12th Intermediate Science, 4) Class 10th (Matric) Board Success Batch, 5) Computer ADCA/DCA Certification and Hindi/English Typing, and 6) Spoken English & Grammar.',
    category: 'General'
  },
  {
    id: 'faq-4',
    question: 'When was Sarochit Super Classes established?',
    answer: 'We were established in the year 2009. We have been serving students in Tekari, Bihar for over 17 successful years, generating outstanding board and competitive result toppers.',
    category: 'General'
  },
  {
    id: 'faq-5',
    question: 'Are free trial or demo classes available before enrolling?',
    answer: 'Yes! We offer a 3-Day Free Demo Class program for all upcoming batches. Students can attend classes, interact with Ranjan Sir, inspect the teaching quality, and register when fully satisfied.',
    category: 'Admission'
  },
  {
    id: 'faq-6',
    question: 'How do I book a demo class online?',
    answer: 'You can book a slot instantly by filling out the "Book Free Demo Class" form on this website, or directly calling or sending a WhatsApp message to Ranjan Sir at 080769 85315.',
    category: 'Admission'
  },
  {
    id: 'faq-7',
    question: 'What is the fee structure for computer courses (ADCA/DCA)?',
    answer: 'Our computer training fees are highly affordable compared to urban centers. The ADCA course starts at an effective discounted fee of ₹3,499 for a full year with dual-language typing classes included.',
    category: 'Fees'
  },
  {
    id: 'faq-8',
    question: 'Is there a discount or scholarship scheme for meritorious or needy students?',
    answer: 'Absolutely. We conduct the Merit Scholarship Test (MST) annually and offer up to 100% fee waivers. Special discounts are also provided to girls, orphans, and students from economically weaker sections.',
    category: 'Fees'
  },
  {
    id: 'faq-9',
    question: 'Do you offer installment or EMI options for fees?',
    answer: 'Yes, course fees can be paid in easy monthly installments (2 to 3-part payments) to ensure financial ease for parents.',
    category: 'Fees'
  },
  {
    id: 'faq-10',
    question: 'Are study materials, notes, and tests included in the fees?',
    answer: 'Yes! All printed classroom notes, assignment sheets, chapter-wise mock tests, and digital PDF notes are completely free of charge once enrolled.',
    category: 'Fees'
  },
  {
    id: 'faq-11',
    question: 'What are the batch timings for students?',
    answer: 'We run multiple batches from early morning (05:00 AM) to late evening (07:00 PM) to suit school students, college goers, and self-study aspirants.',
    category: 'Classes'
  },
  {
    id: 'faq-12',
    question: 'What is the average student batch size in Sarochit classes?',
    answer: 'We strictly maintain limited batch sizes of 35-40 students per class to ensure personalized attention and active doubt clearance by the teacher.',
    category: 'Classes'
  },
  {
    id: 'faq-13',
    question: 'Is there a computer lab for typing and practical assignments?',
    answer: 'Yes! We host a high-performance computer lab in Tekari with individual workstation access, high-speed typing software, and backup electricity power.',
    category: 'Classes'
  },
  {
    id: 'faq-14',
    question: 'How do you prepare students for the Bihar Board Matric (Class 10th) exams?',
    answer: 'We focus deeply on the BSEB scoring pattern: covering 50% objective MCQ sheets, writing subjective short/long questions, solving past 10 years papers, and holding targeted revisions from December.',
    category: 'Classes'
  },
  {
    id: 'faq-15',
    question: 'What are the career opportunities after completing a computer course from your institute?',
    answer: 'After doing ADCA/DCA + Typing, students are highly eligible for Bihar Beltron Data Entry Operator roles, Block Office computer jobs, SSC CHSL LDC posts, typing clerks in Gaya courts, or self-employment.',
    category: 'General'
  },
  {
    id: 'faq-16',
    question: 'How can parents monitor their child\'s progress?',
    answer: 'We hold Parent-Teacher Meetings (PTMs) every month. We also send SMS updates of mock test marks and attendance directly to parents’ registered phone numbers.',
    category: 'Classes'
  },
  {
    id: 'faq-17',
    question: 'Does the institute offer online classes or recorded video lectures?',
    answer: 'Yes, our classroom is hybrid-enabled! Active students get free digital access to recorded video sessions of vital mathematics and English lectures for revision.',
    category: 'Classes'
  },
  {
    id: 'faq-18',
    question: 'What is the contact number and WhatsApp number of the institute?',
    answer: 'You can directly dial or WhatsApp Mr. Ranjan Sir on 080769 85315 for instant admissions help, syllabus booklets, or batch timing confirmations.',
    category: 'General'
  },
  {
    id: 'faq-19',
    question: 'Are there special classes for competitive general knowledge and science?',
    answer: 'Yes, our competitive batches include special modules in Static General Knowledge, Bihar Special History/Geography, and General Science, which are crucial for BSSC, Civil Court, and Police exams.',
    category: 'Classes'
  },
  {
    id: 'faq-20',
    question: 'How do I reach the center from Tekari Bus Stand or nearby areas?',
    answer: 'The center is just a 3-minute local auto ride from the Tekari main bus stand. Ask anyone for the road in front of NagarPalika High School; our campus is right there with prominent signage.',
    category: 'General'
  }
];
