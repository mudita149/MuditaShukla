export interface Stat {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  index: string;
  client: string;
  category: string;
  title: string;
  quote: string;
  description: string;
  stats: Stat[];
  tags: string[];
  live: string;
  github: string;
  screenshot: string;
}

export const projects: Project[] = [
  {
    slug: 'ai-speech-converter',
    index: '01',
    client: 'AI Speech Converter',
    category: 'Backend-heavy / real-time',
    title: 'English speech & text → natural Hindi audio',
    quote: 'A queue that never loses a request.',
    description:
      "Converts spoken or typed English into natural-sounding Hindi audio using Google Translate for neural translation and the Web Speech API for capture and playback. Concurrent requests are serialized through a PostgreSQL-backed job queue and a background worker, so simultaneous users never race for the same translation call — every request executes in order, every time.",
    stats: [
      { value: '100%', label: 'ordered execution' },
      { value: '2.0s', label: 'live queue polling' },
    ],
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Web Speech API'],
    live: 'https://ai-speech-converter.vercel.app/',
    github: 'https://github.com/mudita149/AI-Speech-Converter',
    screenshot: '/projects/ai-speech-converter.jpg',
  },
  {
    slug: 'quicktalk',
    index: '02',
    client: 'QuickTalk',
    category: 'Real-time / MERN',
    title: 'Real-time chat, sub-100ms at 50+ concurrent users',
    quote: 'Sub-100ms, even under load.',
    description:
      'A full-stack real-time messaging app on the MERN stack with Socket.IO for bi-directional chat and live presence. JWT auth with bcrypt hashing, React Context for global state and protected routing, and Cloudinary-backed media offloading to keep the server thin.',
    stats: [
      { value: '<100ms', label: 'message latency' },
      { value: '50+', label: 'concurrent users' },
      { value: '40%', label: 'less server bandwidth' },
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT', 'Cloudinary'],
    live: 'https://testing-hwtk.onrender.com/',
    github: 'https://github.com/mudita149/chat-app',
    screenshot: '/projects/quicktalk.jpg',
  },
  {
    slug: 'ai-resume-screener',
    index: '03',
    client: 'AI Resume Screener',
    category: 'GenAI / recruiting',
    title: 'Resumes in, ranked candidates out',
    quote: '60% less time spent screening.',
    description:
      'A GenAI-powered ATS scoring app that reads resumes against a job description using the Gemini API. A Flask REST API with pdfplumber and strict JSON-schema prompt engineering extracts structured candidate data, and a configurable ATS threshold auto-qualifies candidates for recruiter shortlisting.',
    stats: [
      { value: '60%', label: 'less manual screening time' },
      { value: '5+', label: 'structured fields extracted' },
    ],
    tags: ['React', 'Flask', 'Gemini API', 'Python', 'pdfplumber'],
    live: 'https://ai-resume-screener-system-frontend.onrender.com/',
    github: 'https://github.com/mudita149/AI-Resume-Screener-System',
    screenshot: '/projects/ai-resume-screener.jpg',
  },
  {
    slug: 'quizoma',
    index: '04',
    client: 'Quizoma',
    category: 'EdTech / GenAI',
    title: 'Quizzes and tutoring, generated on demand',
    quote: 'The syllabus, on tap.',
    description:
      'A full-stack educational platform on the MERN stack that leverages Mistral-7B to dynamically generate custom quizzes, topic summaries, and real-time tutoring — turning a static syllabus into something a student can actually query.',
    stats: [],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Mistral-7B'],
    live: 'https://q-frontend-75dl.vercel.app/',
    github: 'https://github.com/mudita149/Quizoma',
    screenshot: '/projects/quizoma.jpg',
  },
];
