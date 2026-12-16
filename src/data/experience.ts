import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    company: "Khan Global Studies (KGS)",
    title: "Software Engineer",
    period: "November 2024 – Present",

    responsibilities: [
      "Developing and maintaining scalable full-stack web applications using Next.js, React, MinimaJS, and MongoDB.",
      "Building RESTful APIs and backend services for educational platforms, e-commerce applications, chatbot systems, and video streaming solutions.",
      "Developing responsive and interactive frontend interfaces for customer-facing platforms and internal admin dashboards.",
      "Implementing API integrations, authentication, data caching, and third-party services.",
      "Collaborating across frontend and backend development to deliver end-to-end product features.",
    ],

    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "minimajs",
      "nodejs",
      "mongodb",
      "redis",
      "rest-api",
      "git",
      "cloudinary",
    ],

    contributions: [
      "Contributed to multiple production applications across educational technology, content management, e-commerce, and video streaming.",
      "Developed full-stack features involving frontend architecture, backend APIs, database operations, and third-party integrations.",
      "Improved website performance, SEO, and maintainability through frontend architecture improvements and lazy loading.",
      "Implemented chatbot campaign management functionality that improved user engagement by 70%.",
    ],

    projects: [
      {
        name: "Bot Sphare",
        description:
          "A chatbot and customer engagement platform designed to automate user interactions while providing a seamless way to connect users with live agents when human assistance is required.",
        responsibilities: [
          "Developed frontend interfaces for chatbot interactions and live agent escalation.",
          "Implemented campaign management interfaces for administrators to create and manage marketing campaigns.",
          "Built functionality for sending promotional messages, course updates, and schedules to users.",
          "Integrated frontend components with backend APIs and MongoDB-powered services.",
        ],

        technologies: ["nextjs", "javascript", "minimajs", "mongodb"],
      },
      {
        name: "KGS Studio",
        description:
          "A video streaming and management platform built for managing educational video content and live classes. The platform includes video management workflows and YouTube live streaming automation to support scheduled broadcasts.",

        responsibilities: [
          "Developed frontend modules for video management, live streaming, and studio operations.",
          "Built interactive interfaces using React, TypeScript, Zustand, and Ant Design.",
          "Developed and integrated backend APIs for studio operations and video management.",
          "Worked on YouTube OAuth integration and external YouTube APIs.",
          "Implemented YouTube live session scheduling and broadcasting workflows.",
          "Integrated video metadata and streaming-related information with backend services.",
        ],
        technologies: [
          "react",
          "typescript",
          "javascript",
          "zustand",
          "minimajs",
          "mongodb",
          "rest-api",
        ],
      },
      {
        name: "KGS Store",
        description:
          "An e-commerce frontend focused on providing users with a structured shopping experience for browsing products, exploring product information, and interacting with the online store.",
        responsibilities: [
          "Developed responsive frontend components for the online store.",
          "Worked on reusable product presentation and shopping interface components.",
          "Integrated frontend components with backend APIs for dynamic data rendering.",
          "Focused on responsive layouts, component reusability, and consistent UI experiences.",
        ],

        technologies: [
          "nextjs",
          "react",
          "typescript",
          "javascript",
          "tailwind",
          "rest-api",
        ],
      },
      {
        name: "KGS Skills",
        description:
          "A frontend platform for presenting KGS Skills offerings and providing users with an accessible interface to explore the platform's educational and skill-development content.",

        responsibilities: [
          "Developed responsive website sections and reusable frontend components.",
          "Implemented page layouts and interactive UI elements.",
          "Integrated dynamic content and backend APIs.",
          "Focused on visual consistency, responsive design, and frontend performance.",
        ],

        technologies: [
          "nextjs",
          "react",
          "typescript",
          "javascript",
          "tailwind",
          "rest-api",
        ],
      },

      {
        name: "KGS Skills Dashboard",
        description:
          "A personalized student dashboard that serves as a centralized learning space for users enrolled in KGS Skills courses. After logging in, students can access their purchased courses, explore learning materials, continue their learning journey, and manage their course-related activities through a single platform.",

        responsibilities: [
          "Developed the authenticated student dashboard for accessing enrolled and purchased courses.",
          "Built interfaces for displaying course information and providing access to learning content.",
          "Integrated backend APIs to fetch user-specific course data and dynamically display enrolled courses.",
          "Developed responsive dashboard components to provide a seamless learning experience across devices.",
          "Implemented reusable UI components and structured dashboard layouts for better usability.",
        ],

        technologies: [
          "nextjs",
          "react",
          "typescript",
          "javascript",
          "tailwind",
          "rest-api",
        ],
      },

      {
        name: "Khan Sir Podcast Website",
        description:
          "A premium editorial-style podcast and content platform designed to showcase Khan Sir's conversations, videos, and digital content through an engaging, modern web experience.",

        responsibilities: [
          "Developed the website frontend with a focus on premium visual presentation and content discovery.",
          "Built reusable sections for showcasing podcast content and featured media.",
          "Implemented responsive layouts and interactive user interface components.",
          "Focused on typography, visual hierarchy, animations, and cross-device consistency.",
        ],

        technologies: [
          "nextjs",
          "react",
          "typescript",
          "javascript",
          "tailwind",
        ],
      },
      {
        name: "Evaluator",
        description:
          "An application frontend developed for the evaluator workflow within the KGS ecosystem, providing a dedicated interface for carrying out evaluation-related operations.",

        responsibilities: [
          "Developed reusable frontend components and application layouts.",
          "Implemented interactive interfaces for evaluator-related workflows.",
          "Integrated frontend functionality with backend APIs.",
          "Worked on responsive design, component reusability, and application usability.",
        ],

        technologies: [
          "nextjs",
          "react",
          "typescript",
          "javascript",
          "rest-api",
        ],
      },
    ],
  },

  {
    company: "Emerson",
    title: "Software Development Engineer",
    period: "February 2024 – September 2024",

    responsibilities: [
      "Worked on developing and improving admin-side analytics dashboard interfaces.",
      "Built data visualization components using React and charting libraries.",
      "Collaborated with the development team to present business data in a structured and accessible format.",
    ],

    technologies: ["react", "javascript"],

    contributions: [
      "Developed analytics dashboard UI components.",
      "Implemented interactive data visualization using React Charts.",
      "Contributed to improving the presentation and usability of administrative analytics.",
    ],
  },

  {
    company: "Newgen Software",
    title: "Software Engineer Trainee",
    period: "November 2023 – December 2023",

    responsibilities: [
      "Assisted in developing and enhancing web application interfaces using JavaScript and React.",
      "Worked on reusable UI components and frontend functionality.",
      "Assisted with REST API integration between frontend components and backend services.",
      "Collaborated with team members to debug issues and improve application functionality.",
    ],

    technologies: ["javascript", "react", "html", "css", "rest-api", "git"],

    contributions: [
      "Contributed to frontend development and UI improvements.",
      "Assisted in API integration and application debugging.",
      "Gained practical experience working with collaborative software development workflows.",
    ],
  },
];
