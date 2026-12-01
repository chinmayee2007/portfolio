export interface ProjectItem {
  id: string;
  index: string;
  category: 'Web' | 'Hackathon';
  categoryLabel: string;
  title: string;
  summary: string;
  problemLabel: string;
  problemText: string;
  highlights: string[];
  stackText: string;
  statusText: string;
  browserUrl: string;
  mockupTitle: string;
  mockupSubtitle: string;
  themeVariant: 'scholar' | 'sih';
  liveUrl?: string;
  githubUrl?: string;
}

export const PORTFOLIO_PROFILE = {
  brand: 'CHINMAYEE.',
  name: 'Chinmayee H.',
  eyebrow: "Hello, I'm Chinmayee H.",
  headlinePrimary: 'Aspiring',
  headlineItalic: 'Software Developer',
  heroDescription:
    'A Computer Science Engineering student passionate about technology, innovation, and building meaningful solutions.',
  availabilityText: 'Open to Internship Opportunities',
  profileImage: '/assets/aistudio/image_60fcf864.jpeg',
  profileAlt: 'Chinmayee H. — Computer Science Engineering Student',
  email: 'chinmayee20070@gmail.com',
  githubUsername: 'chinmayee2007',
  githubUrl: 'https://github.com/chinmayee2007',
  linkedinHandle: 'chinmayee-h-096173387',
  linkedinUrl: 'https://linkedin.com/in/chinmayee-h-096173387',
  quote: 'Learning every day, building with purpose.',
  aboutParagraphs: [
    'I am a second-year Computer Science and Engineering student at PES Institute of Technology and Management, Shivamogga, affiliated with Visvesvaraya Technological University (VTU). My academic journey has built a solid foundation in programming, computational thinking, and problem-solving.',
    'I write code in C and Python, and I am actively growing my skills in Java and Data Structures & Algorithms. Beyond the classroom, I enjoy exploring how technology solves real problems — from information accessibility to public health support.',
    'My interests span Artificial Intelligence, Machine Learning, Generative AI, Full-Stack Development, and Cloud Computing. I am eager to contribute to meaningful teams, take on internship opportunities, and keep growing as a developer.',
  ],
  keyFacts: [
    { value: '2nd Year', label: 'B.E. Computer Science' },
    { value: '2025 – 2029', label: 'PESITM · VTU' },
    { value: 'C & Python', label: 'Foundation Languages' },
    { value: 'SIH', label: 'National Hackathon Participant' },
  ],
  education: {
    status: 'Currently Enrolled',
    degree: 'Bachelor of Engineering',
    branch: 'Computer Science & Engineering',
    institution: 'PES Institute of Technology and Management, Shivamogga',
    university: 'Visvesvaraya Technological University (VTU)',
    period: '2025 – 2029',
    subjects: [
      'Data Structures',
      'Algorithms',
      'Software Engineering',
      'Database Systems',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  programmingLanguages: [
    { name: 'C', code: 'C', level: 'Foundation Language', learning: false },
    { name: 'Python', code: 'Py', level: 'Foundation Language', learning: false },
    { name: 'Java', code: 'Jv', level: 'Currently Learning', learning: true },
  ],
  coreConcepts: [
    { name: 'Data Structures & Algorithms', level: 'Currently Learning', learning: true },
    { name: 'Object-Oriented Programming', level: 'Familiar', learning: false },
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Full-Stack Development',
    'Cloud Computing',
  ],
  projects: [
    {
      id: 'scholarship-portal',
      index: '01',
      category: 'Web',
      categoryLabel: 'Web Project',
      title: 'Academic Scholarship Information Website',
      summary:
        'An academic information website designed to help students discover scholarship opportunities and access useful application resources and links — all in one organised, easy-to-navigate place.',
      problemLabel: 'Problem Solved',
      problemText:
        'Students often struggle to find centralised, reliable scholarship information. This project addresses that gap by aggregating resources and links in one accessible location.',
      highlights: [
        'Centralized scholarship discovery organized for quick student browsing.',
        'Direct verified links to official application portals and eligibility details.',
        'Accessible structure built for clarity across desktop and mobile viewports.',
      ],
      stackText: 'Google Sites · Web Development · Student Resource',
      statusText: 'Live Project',
      browserUrl: 'sites.google.com/view/academicscholarshipinfo',
      mockupTitle: 'Scholarship Portal',
      mockupSubtitle: 'Find your funding',
      themeVariant: 'scholar',
      liveUrl: 'https://sites.google.com/view/academicscholarshipinfo/home',
    },
    {
      id: 'sih-drug-testing',
      index: '02',
      category: 'Hackathon',
      categoryLabel: 'Smart India Hackathon',
      title: 'Digital Companion for Field Drug Testing',
      summary:
        'A digital companion concept developed during Smart India Hackathon, aimed at supporting field drug-testing activities through a digitally organised and accessible workflow. The project explores how technology can help field personnel manage testing information and processes more efficiently.',
      problemLabel: 'Problem Statement',
      problemText:
        'Field drug-testing personnel rely on manual, paper-based processes that can be error-prone and difficult to coordinate. This project proposes a digital solution to streamline information management and improve field workflow.',
      highlights: [
        'Structured digital workflow replacing fragmented paper logs in the field.',
        'Guided steps for sample documentation, verification, and reporting.',
        'Designed in a collaborative national hackathon sprint under real constraints.',
      ],
      stackText: 'Smart India Hackathon · Team Collaboration · Problem-Solving',
      statusText: 'Ongoing',
      browserUrl: 'digital-companion — SIH',
      mockupTitle: 'Field Drug Testing',
      mockupSubtitle: 'Digital Companion',
      themeVariant: 'sih',
      githubUrl: 'https://github.com/chinmayee2007',
    },
  ] as ProjectItem[],
  hackathon: {
    role: 'Participant',
    title: 'Smart India Hackathon (SIH)',
    organizer: 'Government of India Initiative · National Level',
    description:
      "Participated in India's largest national-level hackathon, working in a team to address the problem statement on digital support for field drug-testing activities. The experience provided hands-on exposure to rapid ideation, structured problem decomposition, and collaborative solution development within a time-constrained, competitive environment.",
    projectRef: 'Digital Companion for Field Drug Testing',
    qualities: [
      'Team Collaboration',
      'Idea Development',
      'Problem-Solving',
      'Solution Communication',
    ],
  },
};
