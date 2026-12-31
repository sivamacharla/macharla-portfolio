/** Name, contact details and page copy. Everything here comes from the resume unless noted. */
export const site = {
  name: 'Macharla Vimjam',
  title: 'AI Engineer & Full-Stack Software Engineer',
  location: 'Kent, Ohio, USA',
  email: 'vimjamsivamacharla@gmail.com',
  github: 'https://github.com/sivamacharla',
  linkedin: 'https://www.linkedin.com/in/macharla-vimjam-284a1b312/',
  /** Replace the file at public/resume/ and keep this name; nothing else has to change. */
  resume: '/resume/Macharla-Vimjam-Resume.pdf',
  description:
    'Macharla Vimjam is an AI engineer and full-stack software engineer in Kent, Ohio, who builds retrieval systems, LLM agents with controlled tool access, and the APIs and interfaces around them.',
  intro: [
    'I’m an AI engineer and full-stack software engineer in Kent, Ohio. At Worldpay I build LangGraph agents and Python services for payment operations. Before that I built document search and Q&A at Bluepine Software, and Python, React and Kafka systems at mTouch Labs.',
    'Most of my work is the part around the model: finding the right source, limiting what an agent may do, and testing what happens when an answer is wrong.',
  ],
} as const;

export const navigation = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Resume', href: '/resume' },
] as const;

export const education = [{ school: 'Kent State University', place: 'Kent, Ohio', degree: 'Master of Science, Computer Science' }];
