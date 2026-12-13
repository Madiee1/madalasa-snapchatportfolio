// Everything you are likely to edit lives here.

export const profile = {
  name: 'K.S.L. Madalasa',
  role: 'Creative Developer',
  degree: 'Information Technology Graduate',
  quote: 'Turning curiosity into creativity and ideas into technology.',
  motto: 'A little creativity. A lot of curiosity. Infinite possibilities.',
  intro:
    'I am K.S.L. Madalasa, an Information Technology graduate passionate about technology, software development, artificial intelligence and building practical solutions. I enjoy exploring new technologies, solving problems and transforming ideas into meaningful digital experiences.',
  college: 'Gayatri Vidya Parishad College of Engineering for Women, Visakhapatnam',
}

export const contact = {
  email: 'myworkk2105@gmail.com',
  phone: '9493312434',
  github: 'https://github.com/Madiee1',
}

export const notebook = [
  { tab: 'About me', text: 'I am an Information Technology graduate who likes to understand how things work, then build something useful with that understanding.' },
  { tab: 'Interests', text: 'Software development, artificial intelligence, machine learning, the security of large language models, and exploring whatever is new.' },
  { tab: 'Goals', text: 'To join a team where I can build practical products, keep learning, and bring both care and creativity to the work.' },
  { tab: 'Journey', text: 'B.Tech in Information Technology, training at KVK Technoid, internships at Tekchant and ONGC, and projects spanning LLM security, devices and dashboards.' },
]

export const skillGroups = [
  { title: 'Languages', skills: ['Java', 'Python', 'JavaScript', 'TypeScript'] },
  { title: 'Web and frameworks', skills: ['React.js', 'Node.js', 'Express.js', 'Spring Boot', 'HTML and CSS', 'REST APIs'] },
  { title: 'Data and tools', skills: ['MySQL', 'MongoDB', 'Git and GitHub'] },
  { title: 'AI and security', skills: ['Artificial Intelligence', 'Machine Learning', 'LLM Security'] },
]

export type Project = {
  id: number
  short: string
  title: string
  description: string
  tech: string[]
  skills: string[] // which skill tags point to this project
  github: string
  live: string
}

export const projects: Project[] = [
  {
    id: 1,
    short: 'LLM security evaluation',
    title: 'Unified Security Evaluation of Large Language Models Against Prompt Injection and Prompt Leakage Attacks',
    description: 'Tests large language models against prompt injection and prompt leakage, and brings the findings from several tools into one evaluation.',
    tech: ['Python', 'Garak', 'Hugging Face', 'Transformers', 'Streamlit', 'Azure PyRIT', 'Promptfoo'],
    skills: ['Python', 'Artificial Intelligence', 'Machine Learning', 'LLM Security'],
    github: 'https://github.com/Madiee1/AIModelHub',
    live: '',
  },
  {
    id: 2,
    short: 'Set-top box monitor',
    title: 'Set-Top Box Monitoring and Management System',
    description: 'Monitors and manages set-top boxes, using ESP32 and ADB to reach the devices, with a Flask and MySQL backend and a React interface.',
    tech: ['Python', 'Flask', 'MySQL', 'React', 'ESP32', 'ADB'],
    skills: ['Python', 'MySQL', 'React.js'],
    github: 'https://github.com/Madiee1/smartV',
    live: '',
  },
  {
    id: 3,
    short: 'Screen Sink',
    title: 'Screen Sink: Streaming Monitoring Dashboard',
    description: 'A dashboard for keeping an eye on streaming, built with Python, Flask, MySQL, React and Excel.',
    tech: ['Python', 'Flask', 'MySQL', 'React', 'Excel'],
    skills: ['Python', 'MySQL', 'React.js'],
    github: 'https://github.com/Madiee1',
    live: '',
  },
  {
    id: 4,
    short: 'Subscription reminder',
    title: 'Student Subscription and Expense Reminder System',
    description: 'Helps students keep track of subscriptions and expenses with reminders.',
    tech: [],
    skills: [],
    github: 'https://github.com/Madiee1',
    live: '',
  },
]

export const journey = [
  { kind: 'Training', title: 'Software Development Training Program', place: 'KVK Technoid, Hyderabad', when: '2026 – now',
    detail: 'Practical training in Java, Python, MySQL and web development, including Spring MVC, Maven, UI/UX design and testing.' },
  { kind: 'Internship', title: 'Intern', place: 'Tekchant, Bangalore', when: 'Mar – May 2026',
    detail: 'Python and MySQL monitoring projects with functional testing and real-time alerts for failures and unusual activity.' },
  { kind: 'Internship', title: 'Cybersecurity Intern', place: 'ONGC, Kakinada', when: 'Jun – Jul 2025',
    detail: 'Applied network security, cryptography and threat analysis, and helped assess risks and vulnerabilities.' },
  { kind: 'Education', title: 'B.Tech IT Graduate', place: profile.college, when: 'Nov 2022 – May 2026', detail: '' },
]
