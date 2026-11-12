// Every fact here comes from README.md or the resume PDF. Keep it that way:
// add claims only after Andy confirms them.

export const PROFILE = {
  name: 'Andy Yeung',
  title: 'Full Stack Software Engineer',
  city: 'New York, NY',
  availability: 'Open to full-time roles',
  summary:
    'I build enterprise financial-services web applications, from accessible TypeScript front ends to RESTful C#/.NET backends on SQL Server. At SS&C I led our move from server-side rendering to a single-page app and re-architected an Angular design system into a framework-agnostic component library teams across the org adopted.',
  ai: 'I use Claude Code daily to move faster, and I review everything it writes before it ships.',
  email: 'andyyeung122@gmail.com',
  phone: '646-387-0136',
  github: 'https://github.com/andyyeung122',
  linkedin: 'https://www.linkedin.com/in/andy-yeung-389440162/',
  resumePdf: 'assets/pdf/Andy_Yeung_Resume.pdf',
} as const;

export const SKILLS: { label: string; items: string }[] = [
  { label: 'Languages', items: 'TypeScript, JavaScript, C#, Python, SQL (MySQL, T-SQL), HTML, CSS/SCSS' },
  { label: 'Frameworks & tools', items: 'Angular, Vue, React, RxJS, .NET, Postman, Git, Jira, Swagger, Storybook, AG Grid' },
  { label: 'AI & agentic tools', items: 'Claude Code' },
  { label: 'Education', items: 'B.S. Computer Science, The City College of New York, December 2020' },
];
