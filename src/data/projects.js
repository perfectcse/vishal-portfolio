export const projects = [
  {
    number: "01",
    name: "AutoService",
    category: "Full-stack application",
    description:
      "A MERN ride-booking application that models passenger and driver journeys, from requesting a ride to completing it.",
    highlights: [
      "JWT authentication and passenger/driver roles",
      "Ride request, acceptance, and completion flows",
      "Driver ride history and earnings calculations",
    ],
    technologies: ["React", "React Router", "Context API", "Axios", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    kind: "rides",
    filter: "Full Stack",
    featured: true,
    // Optional: add a verified public screenshot path, alt text and dimensions here.
    // image: "/images/projects/autoservice.png",
    // imageAlt: "AutoService ride booking dashboard",
    // imageWidth: 1280,
    // imageHeight: 800,
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/perfectcse/Project",
        kind: "primary",
      },
    ],
  },
  {
    number: "02",
    name: "Cricket Blog",
    category: "Full-stack application",
    description:
      "A cricket-focused website with dedicated home, blog, and about pages, plus blog-post management backed by an API.",
    highlights: [
      "Dedicated cricket blog and content pages",
      "Create, edit, and delete blog posts",
      "React frontend with API integration",
    ],
    technologies: ["React", "Vite", "Node.js", "Express", "MongoDB", "Mongoose"],
    kind: "cricket",
    filter: "Full Stack",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/perfectcse/Cricket",
        kind: "primary",
      },
    ],
  },
  {
    number: "03",
    name: "Contact Book",
    category: "Full-stack application",
    description:
      "A MERN contact-management app for creating, searching, viewing, updating, and deleting contacts through a responsive interface.",
    highlights: [
      "Contact search and CRUD workflows",
      "MongoDB-backed REST API",
      "Responsive React interface",
    ],
    technologies: ["MongoDB", "Express", "React", "Node.js", "Mongoose"],
    kind: "contact-book",
    filter: "Full Stack",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/perfectcse/contact_book",
        kind: "primary",
      },
    ],
  },
  {
    number: "04",
    name: "Responsive Landing Page",
    category: "Frontend website",
    description:
      "A responsive frontend website focused on clear layout, polished styling, and a consistent experience across screen sizes.",
    highlights: [
      "Responsive page layout",
      "Frontend implementation and styling",
      "Live website preview",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    kind: "landing",
    filter: "Frontend",
    links: [
      {
        label: "View live demo",
        href: "https://workk.netlify.app/",
        kind: "primary",
      },
    ],
  },
  {
    number: "05",
    name: "Holi Wishes",
    category: "React single-page application",
    description:
      "A festive React experience for creating colorful greetings, with interactive wish styles and a playful festival atmosphere.",
    highlights: [
      "Traditional, fun, and professional wish styles",
      "Confetti interaction and animated gradients",
      "Responsive layout and embedded music playlist",
    ],
    technologies: ["React", "Vite", "CSS3", "canvas-confetti"],
    kind: "holi",
    filter: "React Applications",
    links: [
      {
        label: "Live demo",
        href: "https://wishholi.netlify.app/",
        kind: "secondary",
      },
      {
        label: "View on GitHub",
        href: "https://github.com/perfectcse/Holi",
        kind: "primary",
      },
    ],
  },
  {
    number: "06",
    name: "NOVA",
    category: "Full-stack team productivity platform",
    description:
      "A team workspace for organizing projects, assigning tasks, collaborating with members, and tracking progress.",
    highlights: [
      "Project and task creation, updates, assignment, and status tracking",
      "JWT-protected workflows with role-aware project access",
      "Dashboard summaries, validation, and responsive states",
    ],
    technologies: ["React", "Vite", "Axios", "Node.js", "Express", "MongoDB Atlas", "Mongoose", "JWT"],
    kind: "nova",
    filter: "Full Stack",
    links: [
      {
        label: "Live demo",
        href: "https://nova-frontend-i8d4.onrender.com",
        kind: "secondary",
      },
      {
        label: "View on GitHub",
        href: "https://github.com/perfectcse/nova",
        kind: "primary",
      },
    ],
  },
];

export const skills = [
  {
    name: "Frontend",
    number: "01",
    icon: "</>",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "React Router DOM", "Context API", "React Hooks", "Axios", "Responsive design"],
  },
  {
    name: "Backend",
    number: "02",
    icon: "{ }",
    items: ["Node.js", "Express.js", "REST APIs", "JWT authentication", "Mongoose"],
  },
  {
    name: "Databases",
    number: "03",
    icon: "◉",
    items: ["MongoDB", "MongoDB Atlas", "MongoDB Compass", "MySQL"],
  },
  {
    name: "Tools",
    number: "04",
    icon: "⌘",
    items: ["Git", "GitHub", "VS Code", "Vite", "Postman", "Vercel", "Render", "Netlify"],
  },
];

export const services = [
  {
    number: "01",
    title: "React.js website development",
    description:
      "Responsive React websites with reusable components, thoughtful UI implementation, and API integration when appropriate.",
    action: "View React gig",
    href: "https://www.fiverr.com/s/BbbYrQk",
  },
  {
    number: "02",
    title: "Responsive landing pages",
    description:
      "Mobile-friendly page layouts with clear styling and a considered presentation of your content.",
    action: "Discuss your project",
    href: "https://www.fiverr.com/s/BbbYrQk",
  },
  {
    number: "03",
    title: "Frontend bug fixing",
    description:
      "Help with layout and styling issues, responsive behavior, JavaScript errors, and scoped frontend improvements.",
    action: "View bug-fixing gig",
    href: "https://www.fiverr.com/s/yee3NKA",
  },
  {
    number: "04",
    title: "API integration",
    description:
      "Connect React interfaces to existing REST APIs, handle request and error states, and present data clearly.",
    action: "Discuss your project",
    href: "https://www.fiverr.com/s/BbbYrQk",
  },
  {
    number: "05",
    title: "Full-stack web application features",
    description:
      "Build scoped React and Node.js features with Express APIs and MongoDB persistence.",
    action: "Discuss your project",
    href: "https://www.fiverr.com/s/BbbYrQk",
  },
];
