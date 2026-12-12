import certFullstack from '../assets/certificates/cert-fullstack.png';
import certReact from '../assets/certificates/cert-react.png';
import certJavascript from '../assets/certificates/cert-javascript.svg';

export const degrees = [
  {
    id: 1,
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'University / Institute of Technology',
    location: 'India',
    period: '2023 - 2026',
    description:
      'Graduated with honors. Rigorous coursework covering Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Software Engineering, and Modern Web Architecture.',
    highlights: [
      'Top 5% Academic Standing in Computer Applications',
      'Lead Project Lead for University Collage Project',
      'Developed multiple campus and departmental portals'
    ]
  },
  {
    id: 2,
    degree: 'Senior Secondary Education (Class XII - Science)',
    institution: 'Sunrise Public School',
    location: 'India',
    period: '2021 - 2023',
     highlights: [
      'Distinction in Mathematics and Computer Science',
      'Participated in Regional Science & Technology Exhibitions'
    ]
  }
];

export const certificates = [
  {
    id: 'cert-fs',
    title: 'Full Stack Web Development (MERN)',
    issuer: 'Professional Tech Academy',
    issueDate: 'October 2024',
    credentialId: 'GSR-8942-FS',
    image: certFullstack,
    skills: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    description:
      'Comprehensive specialization covering end-to-end full stack development, authentication mechanisms, database modeling, and cloud deployments.'
  },
  {
    id: 'cert-react',
    title: 'Frontend Development',
    issuer: 'Divine',
    issueDate: 'June 2026',
    credentialId: 'DSA-26-65',
    image: certReact,
    skills: ['HTML5', 'CSS3', 'JavaScript(ES6+)', 'React.js','RTK','SASS', 'Performance'],
    description:
      'In-depth study of React component lifecycles, performance profiling, responsive CSS/Sass architectures, and modern client-side routing.'
  },
];
