import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiMail, FiFileText, FiPhone, FiMapPin } from 'react-icons/fi'

const github = 'https://github.com/ramcharan210'
const linkedin = 'https://www.linkedin.com/in/ramcharannijampudi'

export const resume = 'https://drive.google.com/file/d/1xExs9WaR0bK4t8_yh6QHn0K-Y9qM8p-_/view?usp=sharing'

export const nav = [
  { name: 'About' }, { name: 'Projects' }, { name: 'Skills' },
  { name: 'Contact' },
]
export const social = [
  { name: 'GitHub', url: github },
  { name: 'LinkedIn', url: linkedin },
]
export const profiles = [
  { name: 'LeetCode', url: 'https://leetcode.com/u/ramcharann/' },
  { name: 'Codeforces', url: 'https://codeforces.com/profile/RamCharanN' },
  { name: 'CodeChef', url: 'https://www.codechef.com/users/ramcharann' },
  { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user/ramcharannikt6y/' },
]
export const facts = [
  { value: 'MERN', label: 'Main development stack' },
  { value: 'ML', label: 'Currently exploring' },
  { value: '550+', label: 'Problems solved' },
  { value: '9.34', label: 'CGPA out of 10' },
]
export const projects = [
  { label: 'Full-stack web app', title: 'Room Finder', text: 'A room-search platform built to connect students with room listings. Includes role-based experiences for students and admins, JWT authentication and a MongoDB-backed application.', tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'], links: {
      'View source code': `${github}/RoomSearch`,
      'Live demo': 'https://room-search-omega.vercel.app/', 
    } },
  { label: 'Workflow management', title: 'Employee Onboarding Platform', text: 'A full-stack onboarding platform focused on structured employee workflows, with a React interface, Express backend and PostgreSQL database.', tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'], links: { 'View source code': `${github}/employee-onboarding-platform` } },
  { label: 'Team project · AI', title: 'AyuSakshi — IP-SAKTHI Sahayak', text: 'A multilingual, cited retrieval-augmented assistant concept for navigating intellectual-property and regulatory information relevant to Ayurveda and the AYUSH ecosystem.', tags: ['RAG', 'Python', 'PostgreSQL', 'pgvector', 'Knowledge Graph'], links: { 'View team repository': 'https://github.com/Team-Aphelion-SIH-2026/AyuSakshi-IP-SAKTHI-Sahayak-' } },
]
export const skills = [
  { name: 'Programming languages', items: ['C++', 'Python', 'C', 'JavaScript', 'SQL'] },
  { name: 'Frontend', items: ['HTML', 'CSS', 'React', 'Tailwind CSS'] },
  { name: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { name: 'Databases', items: ['MongoDB', 'PostgreSQL'] },
  { name: 'ML & data', items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn', 'RAG'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Linux'] },
  { name: 'CS fundamentals', items: ['OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design'], wide: true },
]
export const achievements = [
  { name: 'Flipkart GRiD 8.0', items: ['Selected as a Semifinalist in a national-level software engineering competition.'] },
  { name: 'Smart India Hackathon 2026', items: ['Selected for the next stage with Team Zenith'] },
  { name: 'Competitive programming', items: ['550+ problems solved across LeetCode, Codeforces and GeeksforGeeks', '2★ at CodeChef'] },
]
export const contacts = [
  { icon: FiMail, title: 'Email', text: 'ramcharannijampudi9@gmail.com', hint: 'Send an email ↗', href: 'mailto:ramcharannijampudi9@gmail.com' },
  { icon: FiPhone, title: 'Mobile', text: '+91 86888 00989', hint: 'Call me ↗', href: 'tel:+918688800989' },
  { icon: FaLinkedinIn, title: 'LinkedIn', text: 'linkedin.com/in/ramcharannijampudi', hint: 'View profile ↗', href: linkedin },
  { icon: FiFileText, title: 'Resume', text: 'View my resume', hint: 'View resume ↗', href: resume },
  { icon: FiMapPin, title: 'Location', text: 'Tadimalla, Andhra Pradesh, India, 534305.',  },
  { icon: FaGithub, title: 'GitHub', text: 'github.com/ramcharan210', hint: 'Explore repositories ↗', href: github },
]

export const education = [
  { name: 'National Institute of Technology, Durgapur', course: 'B.Tech · Computer Science and Engineering · 2024–2028', score: 'CGPA 9.34 / 10' },
  
]