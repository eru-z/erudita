import { CalendarDays, Code2, ExternalLink, GraduationCap, Globe2, Mail, MapPin } from 'lucide-react';

const references = [
  { title: 'Ministry of Finance of North Macedonia. “Publikohen rezultatet e konkursit tradicional për nxënës me rastin e Ditës Botërore të Kursimit.” 1 November 2021.', href: 'https://arhiva.finance.gov.mk/2021/11/01/publikohen-rezultatet-e-konkursit-tradicional-per-nxenes-me-rastin-e-dites-boterore-te-kursimit/?lang=sq' },
  { title: 'Turkish Maarif Foundation. “International Maarif Schools Tetovo Campus Hosts 4th Traditional Science Fair.” 8 May 2026.', href: 'https://turkiyemaarif.org/news/international-maarif-schools-tetovo-campus-hosts-4th-traditional-science-fair-20260508043751' },
  { title: 'Digital School Macedonia. “JunctionX Tirana 2026.” Instagram, 20 June 2026.', href: 'https://www.instagram.com/p/DZ0H0alDRfF/?img_index=1' },
  { title: 'Digital School Macedonia. “Innovative Applications for Urban Living Hackathon.” Instagram, 2025.', href: 'https://www.instagram.com/p/DGoKibzIf3z/?img_index=5' },
  { title: 'Digital School Macedonia. Instagram publication.', href: 'https://www.instagram.com/p/DYDKY_ViJoL/?img_index=1' },
  { title: 'Digital School Macedonia. Instagram publication.', href: 'https://www.instagram.com/p/DZVXyM9CHp6/?img_index=1' },
  { title: 'Tetova1. “Nxënësit nga Tetova vazhdojnë të dëshmojnë potencialin e tyre në arenën ndërkombëtare të teknologjisë dhe programimit.” 11 December 2026.', href: 'https://tetova1.mk/nxenesit-nga-tetova-vazhdojne-te-deshmojne-potencialin-e-tyre-ne-arenen-nderkombetare-te-teknologjise-dhe-programimit/' },
];

const projects = [
  { name: 'SciMaster AI', year: '2026', category: 'Educational Technology / Artificial Intelligence', description: 'SciMaster AI is an educational technology platform developed for mathematics, biology, information technology and programming. It combines AI-assisted explanations with step-by-step problem solving, graph visualization, learning resources, flashcards, quizzes, programming challenges, a browser-based coding environment, dashboards and progress tracking. The project received First Place in Information Technology at the Maarif Science Fair 2026 in Tetovo.', technologies: 'React, JavaScript, Python, Flask, Node.js, Tailwind CSS, Artificial Intelligence APIs' },
  { name: 'Pyramid Backstage', year: '2026', category: 'Web & Mobile Platform / JunctionX Tirana', description: 'Pyramid Backstage was developed during JunctionX Tirana 2026 to support the management and coordination of activities associated with the Pyramid of Tirana. It included an administrative dashboard, a mobile application, event and activity management, backend and database integration, and responsive interfaces.', technologies: 'React, React Native, Expo, Vite, Supabase, PostgreSQL, Tailwind CSS, TanStack Router, Framer Motion' },
  { name: 'SmartQueue AI', year: '', category: 'Digital Government / Public Sector Innovation / Artificial Intelligence', description: 'SmartQueue AI is an AI-driven digital public service platform developed to support the modernization of public administration and institutional service delivery. Encompassing 144 institutions, 432 public services and 24 cities across three countries, the platform provides intelligent queue management, predictive analytics, real-time service monitoring and multilingual accessibility in three languages. The initiative aims to strengthen administrative efficiency, reduce waiting times and advance citizen-centered digital governance.' },
];

const skillGroups = [
  ['Languages', 'JavaScript, TypeScript, Python, PHP, HTML5, CSS3, SQL'],
  ['Frontend', 'React, Vite, Tailwind CSS, Bootstrap, Framer Motion, Responsive Web Design'],
  ['Mobile', 'React Native, Expo'],
  ['Backend', 'Node.js, Express.js, Flask, REST APIs'],
  ['Databases & Backend Services', 'PostgreSQL, MySQL, Supabase, Firebase'],
  ['Development & Deployment', 'Git, GitHub, Vercel, npm'],
  ['Design & Interface', 'Figma, UI/UX Design, Responsive Design'],
  ['Additional', 'Artificial Intelligence API Integration, Browser-based application development, Full-stack application development, Web application development, Mobile application development'],
];

const achievements = [
  ['2026', 'AWARD', '3rd Place — Computer Science Coding Olympiad', 'Worldwide ranking: 3rd out of 1,597 competitors', '100/100 score'],
  ['2026', 'AWARD', 'First Place, Information Technology', 'Maarif Science Fair, Tetovo', 'SciMaster AI'],
  ['2026', 'AWARD', 'First Place, React Native', 'Spring Code Fest', 'Digital School'],
  ['2026', 'HACKATHON', 'JunctionX Tirana', 'Pyramid Backstage challenge', ''],
  ['2025', 'HACKATHON', 'JunctionX Tirana', 'Digital banking / youth gamification challenge for Raiffeisen Bank', ''],
  ['2025', 'HACKATHON', 'Innovative Applications for Urban Living', 'Urban mobility, traffic and parking concept for Tetovo', ''],
  ['2021', 'COMMENDATION', 'World Savings Day student competition', 'Ministry of Finance and National Bank of North Macedonia', ''],
];

const credentials = [
  { title: 'Global Politics', issuer: 'Università di Napoli Federico II', issued: 'August 2026', id: 'U9QXN8SARMVU', href: 'https://www.coursera.org/account/accomplishments/records/U9QXN8SARMVU' },
  { title: 'International Cyber Conflicts', issuer: 'The State University of New York', issued: 'August 2026', id: '1XHD04JJP4NS', href: 'https://www.coursera.org/account/accomplishments/records/1XHD04JJP4NS' },
  { title: 'Certified Ethical Hacker (CEH)', issuer: 'Pearson', issued: 'August 2026', id: 'HO3T8U6GJ5W9', href: 'https://www.coursera.org/account/accomplishments/specialization/HO3T8U6GJ5W9' },
  { title: 'Global Diplomacy – Diplomacy in the Modern World', issuer: 'University of London', issued: 'August 2026', id: 'ACAHAAUX0N09', href: 'https://coursera.org/verify/ACAHAAUX0N09' },
];

function Header() {
  return <header className="site-header"><a className="wordmark" href="#home" aria-label="Erudita Zilbeari home"><span>ERUDITA ZILBEARI</span><small>S O F T W A R E &nbsp; D E V E L O P E R</small></a><nav aria-label="Primary navigation"><a href="#home">Home</a><a href="#biography">Biography</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#achievements">Achievements</a><a href="#certifications">Certifications</a><a href="#contact">Contact</a></nav></header>;
}

function MetadataItem({ icon: Icon, children }) {
  return <div className="metadata-item"><Icon aria-hidden="true" strokeWidth={1.55} /><div>{children}</div></div>;
}

function Hero() {
  return <section className="hero" id="home" aria-labelledby="page-title"><div className="hero-copy"><h1 id="page-title">Erudita Zilbeari</h1><p className="subtitle">Software developer from North Macedonia</p><p className="intro">Erudita Zilbeari (born 12 August 2009) is a software developer from Neproshten, in the Tetovo region of North Macedonia. Her work spans full-stack and mobile software development, educational technology and projects involving artificial intelligence. She has also participated in programming competitions and technology hackathons in North Macedonia and Albania.</p><div className="hero-actions"><a className="button button-primary" href="#projects">View Projects</a><a className="button button-secondary" href="#contact">Contact</a></div></div><aside className="metadata" aria-label="Biography details"><MetadataItem icon={MapPin}>Neproshten, Tetovo<br />North Macedonia</MetadataItem><MetadataItem icon={CalendarDays}>Born<br />12 August 2009</MetadataItem><MetadataItem icon={GraduationCap}>Student<br />Kiril Pejčinović Gymnasium, Tetovo</MetadataItem><MetadataItem icon={Code2}>Focus Areas<br />Web Development<br />Mobile Development<br />Artificial Intelligence<br />Educational Technology</MetadataItem><MetadataItem icon={Globe2}>Website<br /><a href="https://www.erudita.dev/" target="_blank" rel="noopener noreferrer">www.erudita.dev</a></MetadataItem></aside></section>;
}

function Section({ id, title, children, className = '' }) {
  return <section className={`content-section ${className}`} id={id}><div className="section-heading"><h2>{title}</h2><div /></div>{children}</section>;
}

function Projects() {
  return <Section id="projects" title="Selected projects" className="projects-section"><div className="project-list">{projects.map((project) => <article className="project-entry" key={project.name}><div className="project-meta"><div><span className="editorial-label">PROJECT</span><h3>{project.name}</h3></div>{project.year && <time>{project.year}</time>}</div><p className="project-category">{project.category}</p><p>{project.description}{project.name === 'SciMaster AI' && <sup><a href="#reference-2">[2]</a></sup>}</p>{project.technologies && <p className="project-tech"><strong>Technologies:</strong> {project.technologies}</p>}</article>)}</div><p className="portfolio-link">View complete portfolio <span aria-hidden="true">→</span> <a href="https://www.erudita.dev/" target="_blank" rel="noopener noreferrer">www.erudita.dev</a></p></Section>;
}

function Skills() {
  return <Section id="skills" title="Technical skills"><div className="skills-grid">{skillGroups.map(([name, skills]) => <article className="skill-group" key={name}><h3>{name}</h3><p>{skills}</p></article>)}</div></Section>;
}

function Experience() {
  return <Section id="experience" title="Professional experience"><div className="experience-list"><article className="experience-entry"><div className="experience-year">Present</div><div><span className="editorial-label">EXPERIENCE</span><h3>Web Development Assistant</h3><p><strong>Digital School Tetova</strong></p><p>Supporting web development education and practical software projects.</p></div></article><article className="experience-entry"><div className="experience-year">2026 · 3 months</div><div><span className="editorial-label">INTERNSHIP</span><h3>Software Development Intern</h3><p><strong>Cameroon</strong> · Africa</p><p>Completed a three-month software development internship, contributing to technology and software project work.</p></div></article><article className="experience-entry"><div className="experience-year">London · Remote</div><div><span className="editorial-label">FREELANCE</span><h3>Project-Based Agency Developer</h3><p><strong>Fixed-hours freelance branch</strong> · London, United Kingdom</p><p>Working as a freelancer on project-based agency assignments with fixed working hours.</p></div></article><article className="experience-entry"><div className="experience-year">International</div><div><span className="editorial-label">EXPERIENCE</span><h3>Independent software development</h3><p>Commercial web development work for clients outside North Macedonia.</p><p><strong>Pizzeria Paradiso, Liechtenstein</strong> was developed in collaboration with <strong>webfortis.ch</strong>.</p></div></article></div></Section>;
}

function Competitions() {
  return <Section id="competitions" title="Competitions & hackathons"><p>In 2026, Erudita achieved 3rd place worldwide in the Computer Science Coding Olympiad for Grades 9–11, finishing with a perfect score of 100/100 among 1,597 registered competitors.<sup><a href="#reference-7">[7]</a></sup></p><p>In 2026, Erudita received first place in the React Native category at Spring Code Fest, a programming competition organized by Digital School.</p><p>She has also participated in technology hackathons and innovation competitions in North Macedonia and Albania. In 2025 and 2026, she participated in JunctionX Tirana, an international technology hackathon held in Tirana, Albania.<sup><a href="#reference-3">[3]</a></sup></p><p>In 2025, she worked on a gamification-based digital banking concept for Raiffeisen Bank aimed at increasing engagement with banking services among younger users.</p><p>The same year, she participated in the Innovative Applications for Urban Living hackathon in cooperation with the Municipality of Tetovo. Her team developed a technology-based concept addressing traffic, parking and urban mobility challenges in Tetovo, with the broader objective of improving mobility and quality of life in the city.<sup><a href="#reference-4">[4]</a></sup></p><p>In 2026, she returned to JunctionX Tirana and worked on the Pyramid Backstage challenge, contributing to the development of a web-based administration platform and a mobile application designed to support the management and coordination of activities associated with the Pyramid of Tirana.</p></Section>;
}

function Achievements() {
  return <Section id="achievements" title="Achievements"><div className="achievement-list">{achievements.map(([year, type, title, detail, institution]) => <article className={`achievement-entry ${type === 'AWARD' ? 'achievement-award' : ''}`} key={`${year}-${title}`}><time>{year}</time><div><span className="editorial-label">{type}</span><h3>{title}</h3><p>{detail}</p>{institution && <p>{institution}</p>}</div></article>)}</div><p className="achievement-reference-link"><span className="editorial-label">REFERENCE LINKS</span><a href="/coding-olympiad-result.pdf" target="_blank" rel="noopener noreferrer">Open Coding Olympiad 2026 exam report (PDF) ↗</a><br /><a href="https://tetova1.mk/nxenesit-nga-tetova-vazhdojne-te-deshmojne-potencialin-e-tyre-ne-arenen-nderkombetare-te-teknologjise-dhe-programimit/" target="_blank" rel="noopener noreferrer">Read the Tetova1 article ↗</a></p></Section>;
}

function Certifications() {
  return <Section id="certifications" title="Licenses & certifications"><div className="credential-list">{credentials.map(({ title, issuer, issued, id, href }) => <article className="credential-entry" key={id}><div className="credential-info"><span className="editorial-label">CERTIFICATION</span><h3>{title}</h3><p>{issuer}</p></div><div className="credential-field"><span>ISSUED</span><strong>{issued}</strong></div><div className="credential-field credential-id"><span>CREDENTIAL ID</span><strong>{id}</strong></div><div className="credential-action">{href && <a className="credential-link" href={href} target="_blank" rel="noopener noreferrer">View credential ↗</a>}</div></article>)}</div></Section>;
}

function References() {
  return <Section id="references" title="References"><ol className="references-list">{references.map((reference, index) => <li id={`reference-${index + 1}`} key={reference.href}><a href={reference.href} target="_blank" rel="noopener noreferrer">{reference.title}</a></li>)}</ol></Section>;
}

function ExternalProfiles() {
  const profiles = [
    ['LinkedIn — Erudita Zilbeari', 'https://www.linkedin.com/in/erudita-zilbeari-273b7035a/'],
    ['GitHub — eru-z', 'https://github.com/eru-z'],
    ['Coursera — Certifications', 'https://www.coursera.org/account/accomplishments/records/U9QXN8SARMVU'],
    ['Erudita.dev — Developer Portfolio', 'https://www.erudita.dev/'],
  ];

  return <Section id="external-profiles" title="External profiles"><ol className="references-list">{profiles.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ol></Section>;
}

function Footer() {
  return <footer className="site-footer" id="contact"><span>© 2026 Erudita Zilbeari. All rights reserved.</span><div className="footer-links"><a href="https://github.com/eru-z" target="_blank" rel="noopener noreferrer"><Code2 aria-hidden="true" size={13} /> GitHub</a><a href="https://www.linkedin.com/in/erudita-zilbeari-273b7035a/" target="_blank" rel="noopener noreferrer"><Globe2 aria-hidden="true" size={13} /> LinkedIn</a><a href="mailto:eruditazilbearids@gmail.com"><Mail aria-hidden="true" size={13} /> Email</a><a href="https://www.erudita.dev/" target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" size={13} /> Development portfolio</a></div></footer>;
}

function App() {
  return <div className="page-shell"><Header /><main><article className="biography-article"><Hero /><Section id="biography" title="Early life & education"><p>Erudita is from Neproshten, in the Tetovo region of North Macedonia. She attended SH.F. “Eqrem Çabej” before continuing her secondary education at Kiril Pejčinović Gymnasium in Tetovo.</p><p>During elementary school, she participated in academic, environmental and artistic activities. She trained in ballet for four years and took part in school and public performances, including performances connected with the Embassy of France and the University of Tetova. She also appeared as a solo performer representing her school.</p><p>In 2021, Erudita received a commendation in the World Savings Day student competition organized by the Ministry of Finance and the National Bank of North Macedonia. The competition received 889 entries from primary-school students. Erudita, then a seventh-grade student at SH.F. “Eqrem Çabej” in Tetovo, was listed among the commendation recipients.<sup><a href="#reference-1">[1]</a></sup></p></Section><Section id="software" title="Software development"><p>Erudita began learning programming through Scratch in 2020 and later experimented with mobile application development using MIT App Inventor. In 2023, she began studying web and software development at Digital School Tetova.</p><p>After beginning with HTML and CSS, she expanded into frontend, backend and mobile development. Her later work has used technologies including JavaScript, TypeScript, React, React Native, Node.js, PHP, Python, PostgreSQL, MySQL, Firebase and Supabase.</p></Section><Projects /><Skills /><Experience /><Competitions /><Achievements /><Section id="studies" title="Additional studies"><p>Alongside software development, Erudita has pursued additional studies in cybersecurity, diplomacy, international relations and global politics through online university and professional programs.</p><p>In 2026, she completed <em>Global Diplomacy – Diplomacy in the Modern World</em>, offered by the University of London; <em>International Cyber Conflicts</em>, offered by the State University of New York; and <em>Global Politics</em>, offered by Università di Napoli Federico II. Her additional cybersecurity studies have included ethical hacking and cybersecurity training.</p><p>These studies complement her technical background with an interest in the relationship between technology, cybersecurity, international affairs and public institutions.</p></Section><Certifications /><References /><ExternalProfiles /></article></main><Footer /></div>;
}

export default App;
