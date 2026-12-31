import kentState from './logos/kent-state-university.png';

/** Name, contact details and page copy. Everything here comes from the resume unless noted. */
export const site = {
  name: 'Macharla Vimjam',
  title: 'AI Engineer & Full-Stack Software Engineer',
  email: 'vimjamsivamacharla@gmail.com',
  github: 'https://github.com/sivamacharla',
  linkedin: 'https://www.linkedin.com/in/macharla-vimjam-284a1b312/',
  /** Replace the file at public/resume/ and keep this name; nothing else has to change. */
  resume: '/resume/Macharla-Vimjam-Resume.pdf',
  description:
    'Macharla Vimjam is an AI engineer and full-stack software engineer who builds retrieval systems, LLM agents with controlled tool access, and the APIs and interfaces around them.',
  intro: [
    'I build AI features that have to work inside real systems. At Worldpay that means LangGraph agents and Python services for payment operations. Before that I built document search and Q&A at Bluepine Software, and Python, React and Kafka systems at mTouch Labs.',
    'Most of my work is the part around the model: finding the right source, limiting what an agent may do, and testing what happens when an answer is wrong.',
  ],
} as const;

/** Sections of the home page, in the order they appear there. */
export const navigation = [
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
] as const;

/** The logo is the unmodified file from the university's own brand page, www.kent.edu/brand/logos. */
export const education = [{ school: 'Kent State University', degree: 'Master of Science in Computer Science', logo: kentState }];
