/** Name, contact details and page copy. Everything here comes from the resume unless noted. */
export const site = {
  name: 'Macharla Vimjam',
  title: 'AI Engineer & Software Engineer',
  location: 'Kent, Ohio, USA',
  email: 'vimjamsivamacharla@gmail.com',
  github: 'https://github.com/sivamacharla',
  linkedin: 'https://www.linkedin.com/in/macharla-vimjam-284a1b312/',
  /** Replace the file at public/resume/ and keep this name; nothing else has to change. */
  resume: '/resume/Macharla-Vimjam-Resume.pdf',
  description:
    'Macharla Vimjam is an AI engineer and software engineer in Kent, Ohio, who builds retrieval systems, LLM agents with controlled tool access, and the APIs and interfaces around them.',
  intro:
    'I build AI applications and the software that keeps them reliable: document search, agents with controlled access to tools, and the APIs and interfaces around them. I work as a Gen AI Engineer at Worldpay.',
  about: [
    'I am a software engineer who works on AI systems. I have five years of enterprise software experience, starting with Python services, React applications and Kafka messaging at mTouch Labs. My recent work, first at Bluepine Software and now at Worldpay, brings language models into that same kind of system: document search, case analysis, and agents that call internal APIs.',
    'What interests me most is the part around the model. A model can give a convincing answer that is wrong, so I want to know where an answer came from, what the model is allowed to touch, and what happens when a call fails. Most of that is ordinary engineering: schemas, permissions, retries and tests.',
    'When I start on a problem, I first work out what has to stay true no matter what the model returns, and I put that in code. Then I build a small version that runs end to end, measure it, and write down where it breaks.',
    'I keep learning by building. I have written one agent on LangGraph and another on a small runtime of my own, and the case studies below include what did not work.',
  ],
} as const;

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Education', href: '/#education' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Resume', href: '/resume' },
] as const;

export const education = [{ school: 'Kent State University', place: 'Kent, Ohio', degree: 'Master of Science, Computer Science' }];
