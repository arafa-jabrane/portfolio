import React from 'react';
import { 
  Code2, Layout, Database, Server, GitBranch, Box, 
  Terminal, Globe, Cpu, Layers, ShieldCheck, Zap 
} from 'lucide-react';
import { Project, Skill } from './types';

export const SKILLS: Skill[] = [
  { name: 'HTML5/CSS3', icon: <Layout className="w-6 h-6" />, category: 'Frontend' },
  { name: 'Tailwind CSS', icon: <Box className="w-6 h-6" />, category: 'Frontend' },
  { name: 'JavaScript (ES6+)', icon: <Code2 className="w-6 h-6" />, category: 'Frontend' },
  { name: 'React.js / Next.js', icon: <Globe className="w-6 h-6" />, category: 'Frontend' },
  
  { name: 'Node.js', icon: <Server className="w-6 h-6" />, category: 'Backend' },
  { name: 'Express', icon: <Zap className="w-6 h-6" />, category: 'Backend' },
  { name: 'PHP / Laravel', icon: <Layers className="w-6 h-6" />, category: 'Backend' },
  { name: 'REST APIs', icon: <Globe className="w-6 h-6" />, category: 'Backend' },

  { name: 'MySQL', icon: <Database className="w-6 h-6" />, category: 'Database' },
  { name: 'MongoDB', icon: <Database className="w-6 h-6" />, category: 'Database' },

  { name: 'Git & GitHub', icon: <GitBranch className="w-6 h-6" />, category: 'DevTools' },
  { name: 'Docker', icon: <Box className="w-6 h-6" />, category: 'DevTools' },
  { name: 'Agile / Scrum', icon: <ShieldCheck className="w-6 h-6" />, category: 'DevTools' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Nexus E-Commerce',
    description: 'A full-stack e-commerce platform with real-time inventory and secure payments.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    problem: 'Small businesses struggle with complex, expensive e-commerce setups that lack customization.',
    solution: 'Built a modular, headless e-commerce architecture allowing rapid deployment with custom frontends.',
    achievements: [
      'Implemented secure JWT authentication',
      'Integrated Stripe Payment Gateway',
      'Reduced page load time by 40% using Next.js optimization'
    ],
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    id: 2,
    title: 'TaskFlow SaaS',
    description: 'Collaborative task management tool for remote teams with real-time updates.',
    tags: ['Next.js', 'PostgreSQL', 'Socket.io', 'Tailwind'],
    problem: 'Existing task managers are either too simple or overly complex for agile startup teams.',
    solution: 'Developed a Kanban-style board with real-time WebSocket updates and intuitive drag-and-drop interface.',
    achievements: [
      'Real-time synchronization using Socket.io',
      'Drag-and-drop interface with dnd-kit',
      'Role-based access control (RBAC)'
    ],
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    id: 3,
    title: 'AdminGuard Dashboard',
    description: 'Comprehensive analytics dashboard with multi-level role management.',
    tags: ['React', 'Laravel', 'MySQL', 'Chart.js'],
    problem: 'Admins lacked a unified view of user activity and system health logs.',
    solution: 'Created a centralized dashboard aggregating logs, user metrics, and system status in real-time.',
    achievements: [
      'Interactive data visualization with Recharts',
      'Exportable reports (PDF/CSV)',
      'Secure API endpoints with rate limiting'
    ],
    githubUrl: '#',
    liveUrl: '#'
  }
];

export const RESUME_CONTEXT = `
Name: Student Developer
Role: Full-Stack Developer Student
Summary: Passionate IT student specializing in full-stack development, focused on creating high-performance, user-centered digital experiences.
Skills: HTML, CSS, Tailwind, JavaScript, React, Next.js, Node.js, Express, PHP, Laravel, MySQL, MongoDB, Git, Docker.
Projects: E-commerce Platform, Task Management SaaS, Admin Dashboard.
Looking for: Internship opportunity.
Traits: Fast learner, Team player, Problem solver.
`;
