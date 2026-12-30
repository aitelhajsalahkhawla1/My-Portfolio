
import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  git,
  carrent,
  jobit,
  tripguide,
} from "../assets";

// NAVIGATION
export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

// SERVICES
const services: TService[] = [
  {
    title: "Web Development",
    icon: web,
  },
  {
    title: "Frontend Development",
    icon: mobile,
  },
  {
    title: "Backend Development",
    icon: backend,
  },
  {
    title: "UI/UX Design",
    icon: creator,
  },
];

// TECHNOLOGIES
const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Git",
    icon: git,
  },
];

// EXPERIENCE + EDUCATION
const experiences: TExperience[] = [
  {
    title: "DTS - Digital Development",
    companyName: "CMC - tamesna",
    icon: web,
    iconBg: "#383E56",
    date: "2025 - Present",
    points: [
      "Learning programming and web development.",
      "Practicing HTML, CSS, JavaScript, and React.",
      "Developing academic projects to improve practical skills.",
      "Learning to build responsive and user-friendly interfaces.",
    ],
  },
  
{
  title: "University Studies - MIP",
  companyName: "Faculty of Sciences Semlalia - Marrakech",
  icon: web,
  iconBg: "#E6DEDD",
  date: "2024 - 2025",
  points: [
    "Studied Mathematics, Computer Science, and Physics (MIP).",
    "Developed analytical, mathematical, and problem-solving skills.",
    "Acquired scientific foundations in mathematics, physics, and computer science.",
  ],
},


  {
    title: "Baccalaureate in Physical Sciences",
    companyName: "Baccalauréat Sciences Physiques",
    icon: web,
    iconBg: "#383E56",
    date: "2024",
    points: [
      "Completed secondary education in Physical Sciences.",
    ],
  },
];

// TESTIMONIALS
const testimonials: TTestimonial[] = [];

// PROJECTS
const projects: TProject[] = [
  {
    name: "ElectroShop",
    description:
      "An electronics shop website presenting laptops, smartphones, and Bluetooth accessories through a user-friendly interface.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
      {
        name: "bootstrap",
        color: "blue-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/",
  },
  {
    name: "Dynamic CV Builder",
    description:
      "A React application for displaying and managing professional experiences through a dynamic interface.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/",
  },
  {
    name: "Login Form",
    description:
      "A login interface created with React to practice components, user input, and state management.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/",
  },
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
};
