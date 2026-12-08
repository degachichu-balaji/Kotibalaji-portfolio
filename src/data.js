export const profile = {
  name: 'Degachichu Koti Balaji',
  shortName: 'Koti Balaji',
  role: 'Java Full Stack Developer',
  roles: ['Software Engineer', 'Cisco Apprentice · Supply Chain'],
  location: 'Tirupati, India',
  photo: `${import.meta.env.BASE_URL}profile.jpg`,
  email: 'degachichubalaji@gmail.com',
  phone: '+91 9391207320',
  linkedin: 'https://www.linkedin.com/in/koti-balaji',
  github: 'https://github.com/degachichu-balaji',
  summary:
    'Aspiring Java Full Stack Developer with hands-on experience building scalable web applications using Java, SQL, HTML, CSS, and JavaScript. Proficient in developing RESTful APIs, database-driven systems, and implementing MVC architecture — now applying these skills as an apprentice in the Supply Chain domain at Cisco.',
}

export const stats = [
  { value: '8.22', label: 'B.Tech CGPA' },
  { value: '3+', label: 'Major Projects' },
  { value: 'IEEE', label: 'Conference Presenter' },
  { value: 'Cisco', label: 'Apprentice' },
]

export const skills = [
  { title: 'Languages', icon: '⌨️', items: ['Java', 'SQL', 'JavaScript'] },
  { title: 'Web Development', icon: '🌐', items: ['HTML', 'CSS', 'React.JS'] },
  { title: 'Database & Connectivity', icon: '🗄️', items: ['MySQL', 'JDBC'] },
  { title: 'Frameworks & Libraries', icon: '🧩', items: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', "REST API's"] },
  { title: 'AI & Agents', icon: '🤖', items: ['AI Agents', 'MCP Server', 'LLM', 'LangChain'] },
  { title: 'Developer Tools', icon: '🛠️', items: ['Eclipse', 'VS Code', 'GitHub', 'Postman', 'Git'] },
  { title: 'Concepts', icon: '🧠', items: ['DSA', 'OOP', 'SDLC', 'MVC Architecture'] },
  { title: 'Soft Skills', icon: '🤝', items: ['Problem-Solving', 'Analytical Thinking', 'Team Collaboration'] },
  { title: 'Languages Known', icon: '🗣️', items: ['English', 'Telugu', 'Hindi'] },
]

export const experience = [
  {
    company: 'Cisco',
    role: 'Apprentice — Supply Chain · Product Quality Team',
    period: 'Sep 2026 – Present',
    current: true,
    points: [
      'Working with the Product Quality team in Cisco Supply Chain on FAQMS (Failure Analysis Quality Management System).',
      'Contributing to the development and enhancement of FAQMS, which manages failure analysis workflows for returned and defective products.',
      'Supporting the tracking of product failures, root-cause analysis, and corrective actions to improve product quality and reliability.',
      'Collaborating with quality engineers and cross-functional teams in an Agile, enterprise-scale environment.',
    ],
    tags: ['FAQMS', 'Product Quality', 'Failure Analysis', 'Supply Chain', 'Agile'],
  },
  {
    company: 'KodNest',
    role: 'Java Full Stack Development Training',
    period: 'June 2025 – Present',
    points: [
      'Completed intensive hands-on training covering Core Java, OOPs, Collections, JDBC, Spring Boot, SQL, HTML, CSS, JavaScript, and React.JS.',
      'Developed real-world mini projects and web applications using Java and Spring Boot.',
      'Built RESTful APIs, implemented MVC architecture, and developed backend systems with database integration.',
      'Worked with Git, VS Code, Eclipse, and MySQL Workbench; strengthened SDLC, OOP, and clean coding practices.',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST'],
  },
]

export const projects = [
  {
    title: 'Secure OTP-Based User Authentication System',
    emoji: '🔐',
    stack: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'SMTP'],
    points: [
      'Secure OTP-based authentication for user login and verification with Spring Boot.',
      'Email-based OTP two-factor authentication using JavaMailSender and SMTP.',
      'Complete login, OTP generation, and verification workflows using Spring MVC.',
      'Spring Data JPA + Hibernate with MySQL for reliable data persistence.',
    ],
  },
  {
    title: 'Smart Job Portal',
    emoji: '💼',
    stack: ['React.JS', 'JavaScript', 'HTML', 'CSS'],
    points: [
      'React-based job portal with search and filter features.',
      'Job saving using localStorage with duplicate prevention.',
      'Interactive UI with job cards, apply popup, and routing.',
      'Responsive, modern UI using CSS Flexbox and animations.',
    ],
  },
  {
    title: 'Electricity Generation from Plants',
    emoji: '🌱',
    badge: 'Academic · IEEE',
    stack: ['GPMFC', 'Inverter Design', 'Voltage Regulation', 'Research'],
    points: [
      'Built a Greenhouse Plant Microbial Fuel Cell (GPMFC) generating 4.5V power.',
      'Designed inverter and voltage regulation circuits for power conversion.',
      'Presented at the IEEE International Conference on Renewable Energy.',
      'Applied teamwork and research skills to real-world energy problems.',
    ],
  },
]

export const education = [
  {
    school: 'Sri Venkateswara College Of Engineering',
    degree: 'B.Tech — Electronics and Communication Engineering (ECE)',
    period: 'Dec 2021 – April 2025',
    place: 'Tirupati',
    score: 'CGPA: 8.22 / 10.0',
  },
  {
    school: 'Sri Chaitanya Junior College',
    degree: 'Intermediate — Maths, Physics and Chemistry',
    period: 'Jun 2019 – Jul 2021',
    place: 'Tirupati',
    score: 'Percentage: 95.7%',
  },
  {
    school: "Sri Chaitanya Children's Academy",
    degree: '10th Standard',
    period: 'Jun 2018 – April 2019',
    place: 'Chandragiri',
    score: 'GPA: 9.8 / 10.0',
  },
]
