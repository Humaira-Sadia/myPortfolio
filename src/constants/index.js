import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  threejs,
  sumz,
  sudoku,
  codeSoft,
  sparks,
  ardent,
  Quiz,
  resume,
  netflix,
  zudio,
  feastfi,
  python,
  java,
  sql,
  azure,
  llm,
  rag,
  tensorflow,
  fastapi,
  flask,
  nextjs,
  express,
  postgres,
  jira,
  streebo,
  ditinex,
} from "../assets";

import news from "../assets/news.png";

import { ImLinkedin2, ImFacebook, ImGithub, ImYoutube } from "react-icons/im";

import { TbMailFilled } from "react-icons/tb";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "project",
    title: "Project",
  },
  {
    id: "tech",
    title: "Tech Stack",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full Stack Web Development",
    icon: mobile,
  },
  {
    title: "AI-Powered Application Development",
    icon: creator,
  },
  {
    title: "Machine Learning Solutions",
    icon: web,
  },
  {
    title: "Generative AI & LLM Integration",
    icon: mobile,
  },
  {
    title: "REST API & Backend Development",
    icon: backend,
  },
  {
    title: "Intelligent Chatbots & RAG Systems",
    icon: mobile,
  },
];

const technologies = [
  // Languages
  { name: "Python", icon: python },
  { name: "Java", icon: java },
  { name: "JavaScript", icon: javascript },
  { name: "SQL", icon: sql },

  // Generative AI & ML
  { name: "Azure OpenAI", icon: azure },
  { name: "LLMs (GPT, Gemini)", icon: llm },
  { name: "RAG & Vector DBs", icon: rag },
  { name: "TensorFlow / Deep Learning", icon: tensorflow },

  // Frameworks
  { name: "FastAPI", icon: fastapi },
  { name: "Flask", icon: flask },
  { name: "React JS", icon: reactjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "Next JS", icon: nextjs },
  { name: "Node JS", icon: nodejs },
  { name: "Express JS", icon: express },

  // Databases
  { name: "MongoDB", icon: mongodb },
  { name: "PostgreSQL", icon: postgres },

  // Tools & DevOps
  { name: "Docker", icon: docker },
  { name: "Git", icon: git },
  { name: "Jira", icon: jira },
];

const socialLinks = [
  {
    id: 1,
    link: "https://www.linkedin.com/in/humaira786/",
    icon: ImLinkedin2,
    color: "#1da1f2",
  },
  {
    id: 2,
    link: "https://github.com/Humaira-Sadia",
    icon: ImGithub,
    color: "#007C00",
  },
  {
    id: 3,
    link: "https://www.youtube.com/@code_encoded",
    icon: ImYoutube,
    color: "#ff0000",
  },
  {
    id: 4,
    link: "#",
    icon: ImFacebook,
    color: "#1877f2",
  },

  {
    id: 5,
    link: "https://mail.google.com/mail/u/0/#inbox?compose=CllgCJlKFrjfLfcfRDVXpcGpZQvZDXkRPxJWccXDpSbNwkPFxmVLnzWPvXGTdcBtFhVkVcHvCrg",
    icon: TbMailFilled,
    color: "#c70000",
  },
];

const experiences = [
  {
    title: "Software Engineer (AI Engineer)",
    company_name: "Streebo Inc",
    icon: streebo,
    iconBg: "#E6DEDD",
    date: "May 2025 - Present",
    points: [
      "Built enterprise-grade Conversational AI and automation solutions using Microsoft Azure, Azure OpenAI, and NLP techniques.",
      "Developed LLM-powered chatbot workflows (GPT-5.1, GPT-4.1, Google Gemini) covering intent detection, entity extraction, contextual response generation, and task automation.",
      "Integrated AI assistants with enterprise systems via REST APIs to streamline self-service operations and business processes.",
      "Applied prompt engineering and conversation design to build scalable AI workflows for customer support and enterprise use cases.",
      "Authored 20+ architecture documents, technical designs, demos, and PoCs, collaborating with cross-functional teams to accelerate AI modernization.",
    ],
    tags: [
      { name: "Azure OpenAI", color: "blue-text-gradient" },
      { name: "Python", color: "green-text-gradient" },
      { name: "Prompt Engineering", color: "pink-text-gradient" },
      { name: "REST APIs", color: "orange-text-gradient" },
    ],
  },
  {
    title: "Full Stack Developer (Intern)",
    company_name: "Ditinex – The Next Digital Technology",
    icon: ditinex,
    iconBg: "#E6DEDD",
    date: "Oct 2024 - May 2025",
    points: [
      "Built scalable MERN stack applications using React.js, Node.js, Express.js, and MongoDB.",
      "Developed responsive UIs, integrated WebSockets for real-time communication, and implemented JWT-based authentication.",
      "Managed version control with Git/GitHub and supported deployment using Nginx and server hosting.",
    ],
    tags: [
      { name: "React.js", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "WebSockets", color: "orange-text-gradient" },
    ],
  },
];

const projects = [
  {
    name: "FeastFi",
    description: "FeastFi is a food delivery app built with Flutter and Firebase, offering a seamless, intuitive, and delightful ordering experience.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Dart",
        color: "green-text-gradient",
      },
      {
        name: "Firebase",
        color: "pink-text-gradient",
      },
    ],
    image: feastfi,
    source_code_link: "https://github.com/Humaira-Sadia/Ardent_Humaira_Sadia",
    liveDemo: "https://github.com/Humaira-Sadia/Ardent_Humaira_Sadia",
  },
  {
    name: "Zudio_Reimagined",
    description: "Create a stunning Zudio frontend replica to master React and Tailwind CSS, exploring eCommerce and seamless UX.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "GSAP",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: zudio,
    source_code_link: "https://github.com/Humaira-Sadia/API-Alchemists-Reimagine-Round1",
    liveDemo: "https://api-alchemists-reimagine-round1.vercel.app/",
  },
  {
    name: "Netflix_Reimagined",
    description: "Master React and Tailwind CSS by building a stunning Netflix frontend replica for seamless UX.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "GSAP",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: netflix,
    source_code_link: "https://github.com/Humaira-Sadia/API-Alchemists-Reimagine-Round2",
    liveDemo: "https://api-alchemists-reimagine-round2.vercel.app/",
  },
  {
    name: "Sumz",
    description: "Sumz summarizes articles from URLs into concise, informative three-paragraph summaries.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "OpenAI",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: sumz,
    source_code_link: "https://github.com/Humaira-Sadia/Summarizer.git",
    liveDemo: "https://humaira-sadia.github.io/Summarizer/",
  },
  {
    name: "NewsApp",
    description: "Stay updated with the latest daily news across various categories, including technology, sports, entertainment, and more.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "NEWSAPI",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: news,
    source_code_link: "https://github.com/Humaira-Sadia/NewsApp",
    liveDemo: "https://news-app-indol-sigma.vercel.app/",
  },
  {
    name: "Sudoku",
    description: "Interactive Sudoku game site for fun, challenge, and brain exercise.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "javaScript",
        color: "pink-text-gradient",
      },
    ],
    image: sudoku,
    source_code_link: "https://github.com/Humaira-Sadia/Sudoku-Game..git",
    liveDemo: "https://humaira-sadia.github.io/Sudoku-Game./",
  },
  {
    name: "ResuBuild",
    description: "Online platform to create and format professional resumes effortlessly.",
    tags: [
      {
        name: "ReactJS",
        color: "blue-text-gradient",
      },
      {
        name: "Tailwind",
        color: "green-text-gradient",
      },
      {
        name: "Vite",
        color: "pink-text-gradient",
      },
    ],
    image: resume,
    source_code_link: "https://github.com/Humaira-Sadia/Resume-Builder.git",
    liveDemo: "https://humaira-sadia.github.io/Resume-Builder/",
  },
  {
    name: "MindMaze",
    description: "Android app: Quiz app developed in Android Studio using Java for interactive learning.",
    tags: [
      {
        name: "Android",
        color: "blue-text-gradient",
      },
      {
        name: "Java",
        color: "green-text-gradient",
      },
      {
        name: "Android Studio",
        color: "pink-text-gradient",
      },
    ],
    image: Quiz,
    source_code_link: "https://github.com/Humaira-Sadia/Quiz-App.git",
    liveDemo: "https://github.com/Humaira-Sadia/Quiz-App.git",
  },
];

export { services, technologies, experiences, projects, socialLinks };
