import type { Project } from "@/types";

type ProjectInput = Pick<
  Project,
  "slug" | "title" | "category" | "tags" | "summary" | "role"
> &
  Partial<
    Omit<Project, "slug" | "title" | "category" | "tags" | "summary" | "role">
  >;

const mediaPath = (slug: string, file: string) =>
  `/images/projects/${slug}/${file}`;

const define = (p: ProjectInput): Project => ({
  technologies: [],
  links: {},
  features: [],
  implementation: [],
  challenges: [],
  contributions: [],
  screenshots: [],
  galleries: [],
  videos: [],
  hero: {
    alt: `${p.title} project preview`,
    hint: mediaPath(p.slug, "hero.jpg"),
  },
  ...p,
});

export const projects: Project[] = [
  // 01. Bot Sphere
  define({
    slug: "bot",
    title: "Bot Sphere",
    category: "Full-stack platform",
    links: {
      live: "https://campaign.kgs.live/",
    },
    tags: ["Frontend", "Backend", "Chatbot", "Automation"],
    summary:
      "A customer engagement and chatbot platform designed to automate conversations, manage campaigns and connect customers with live support agents.",
    role: "Full-stack development",
    technologies: [
      "react",
      "typescript",
      "javascript",
      "nodejs",
      "mongodb",
      "rest-api",
    ],
    featured: true,
    overview:
      "Bot Sphere is a customer engagement platform built to help businesses manage automated conversations and customer interactions from a centralized system. The platform combines chatbot functionality, campaign management and live agent escalation to create a more connected customer support experience.",
    features: [
      "Automated chatbot-based customer interactions.",
      "Live agent escalation for conversations requiring human support.",
      "Campaign management functionality.",
      "Centralized management of customer engagement workflows.",
      "Integration between frontend interfaces and backend services.",
    ],
    implementation: [
      "Developed frontend interfaces using React and TypeScript.",
      "Implemented backend functionality using Node.js.",
      "Integrated frontend workflows with REST APIs.",
      "Worked with MongoDB for application data management.",
      "Connected chatbot and campaign management workflows.",
    ],
    challenges: [
      {
        challenge:
          "Connecting automated conversations with human support workflows.",
        solution:
          "Implemented integration between chatbot interactions and live agent escalation functionality.",
      },
      {
        challenge:
          "Managing different customer engagement workflows in one platform.",
        solution:
          "Organized the interfaces and API integrations around centralized campaign and conversation management.",
      },
    ],
    contributions: [
      "Contributed to the development of the chatbot platform.",
      "Built and integrated customer-facing and management interfaces.",
      "Implemented live agent escalation workflows.",
      "Developed campaign management functionality.",
      "Contributed to improving customer engagement through automated communication workflows.",
    ],
  }),

  // 02. KGS Studio
  define({
    slug: "studio",
    title: "KGS Studio",
     links: {
      live: "https://kgsstudio.com/",
    },
    category: "Full-stack application",
    tags: ["Frontend", "Backend", "Video Streaming", "YouTube API"],
    summary:
      "A video streaming and management platform built to manage educational content, live broadcasting and YouTube publishing workflows.",
    role: "Frontend and backend development",
    technologies: [
      "react",
      "typescript",
      "javascript",
      "zustand",
      "minimajs",
      "nodejs",
      "mongodb",
      "redis",
      "rest-api",
    ],
    featured: true,
    overview:
      "KGS Studio is an educational video management and broadcasting platform developed to support content publishing and live streaming workflows. It brings video management, scheduling, broadcasting and YouTube integrations into a centralized studio environment.",
    features: [
      "Video content management.",
      "Live video broadcasting workflows.",
      "YouTube account integration.",
      "Video scheduling and publishing workflows.",
      "Centralized management of studio content.",
      "Frontend interfaces for video and broadcast operations.",
    ],
    implementation: [
      "Developed interactive interfaces using React and TypeScript.",
      "Built application state management using Zustand.",
      "Developed backend services using MinimaJS and Node.js.",
      "Integrated MongoDB for application data management.",
      "Worked with Redis for caching and application workflows.",
      "Integrated YouTube APIs for video and broadcasting functionality.",
      "Connected frontend modules with backend REST APIs.",
    ],
    challenges: [
      {
        challenge:
          "Coordinating video management and live broadcasting workflows.",
        solution:
          "Developed structured application interfaces and integrated the required backend services.",
      },
      {
        challenge:
          "Integrating external YouTube functionality into the studio platform.",
        solution:
          "Implemented API-based integrations for video and broadcasting workflows.",
      },
    ],
    contributions: [
      "Developed frontend modules for the studio application.",
      "Contributed to backend API development.",
      "Worked on YouTube integrations and broadcasting functionality.",
      "Implemented application state management.",
      "Contributed to video management and scheduling workflows.",
    ],
  }),

  // 03. KGS Store
  define({
    slug: "store",
    title: "KGS Store",
    links: {
      live: "https://store.khanglobalstudies.com/",
    },
    category: "E-commerce website",
    tags: ["Frontend", "E-commerce", "Website"],
    summary:
      "An e-commerce experience developed for presenting educational products and providing customers with a streamlined shopping interface.",
    role: "Frontend development",
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "tailwind",
      "rest-api",
    ],
    overview:
      "KGS Store is an e-commerce website designed to provide customers with an accessible shopping experience. The frontend focuses on product discovery, structured product presentation and a responsive shopping interface.",
    features: [
      "Product discovery and browsing.",
      "Structured product presentation.",
      "Responsive shopping interfaces.",
      "API-driven product information.",
      "Customer-friendly navigation and interactions.",
    ],
    implementation: [
      "Developed reusable React components.",
      "Implemented responsive interfaces using Next.js and Tailwind CSS.",
      "Integrated REST APIs for dynamic application data.",
      "Organized frontend modules for maintainability.",
    ],
    challenges: [
      {
        challenge:
          "Creating a consistent shopping experience across different screen sizes.",
        solution:
          "Developed reusable responsive components and structured layouts.",
      },
    ],
    contributions: [
      "Developed the e-commerce frontend.",
      "Implemented reusable product presentation components.",
      "Integrated frontend interfaces with backend APIs.",
      "Worked on responsive layouts and user interactions.",
    ],
  }),

  // 04. KGS Skills
  define({
    slug: "skills",
    title: "KGS Skills",
    category: "Educational website",
    links: {
      live: "https://kgsskills.com/",
    },
    tags: ["Frontend", "Website", "Education"],
    summary:
      "An educational platform website built to present skill-development programs, courses and learning opportunities.",
    role: "Frontend development",
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "tailwind",
      "rest-api",
    ],
    overview:
      "KGS Skills is an educational platform focused on presenting learning opportunities and skill-development programs. The website provides a structured experience for discovering courses and exploring the platform's educational offerings.",
    features: [
      "Educational course and program discovery.",
      "Structured presentation of learning opportunities.",
      "Responsive website layouts.",
      "Reusable content and interface components.",
      "API integration for dynamic content.",
    ],
    implementation: [
      "Developed the website using Next.js and React.",
      "Implemented reusable components using TypeScript.",
      "Created responsive layouts using Tailwind CSS.",
      "Integrated API-driven content.",
      "Structured frontend pages for maintainability.",
    ],
    challenges: [
      {
        challenge:
          "Presenting multiple educational offerings in a consistent experience.",
        solution:
          "Created reusable page sections and structured content components.",
      },
    ],
    contributions: [
      "Developed the KGS Skills website frontend.",
      "Implemented responsive page layouts.",
      "Built reusable interface components.",
      "Integrated dynamic application content.",
    ],
  }),

  // 05. KGS Skills Dashboard
  define({
    slug: "skills-dashboard",
    title: "KGS Skills Dashboard",
    category: "Student dashboard",
    links: {
      live: "https://skills.kgs.ink/",
    },
    tags: ["Frontend", "Dashboard", "Education"],
    summary:
      "An authenticated student dashboard where enrolled learners can access purchased courses, learning materials and their course-related activities.",
    role: "Frontend development",
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "tailwind",
      "zustand",
      "rest-api",
    ],
    overview:
      "The KGS Skills Dashboard serves as a personalized learning space for students enrolled in KGS Skills programs. After authentication, students can access their purchased courses, explore learning materials and continue their learning journey through a centralized dashboard.",
    features: [
      "Authenticated student dashboard.",
      "Access to purchased and enrolled courses.",
      "Personalized course information.",
      "Learning material access.",
      "Course-related user activities.",
      "Responsive dashboard interface.",
    ],
    implementation: [
      "Developed dashboard interfaces using Next.js and React.",
      "Implemented reusable components using TypeScript.",
      "Integrated authentication-dependent frontend workflows.",
      "Connected course information with backend REST APIs.",
      "Implemented client-side state management using Zustand.",
      "Developed responsive layouts for the student experience.",
    ],
    challenges: [
      {
        challenge:
          "Presenting personalized course information based on the authenticated student.",
        solution:
          "Integrated user-specific API data into the dashboard interface.",
      },
      {
        challenge:
          "Making course information and learning resources easy to navigate.",
        solution:
          "Organized the dashboard around enrolled courses and learning-related sections.",
      },
    ],
    contributions: [
      "Developed the student-facing dashboard frontend.",
      "Implemented course listing and course access interfaces.",
      "Integrated authenticated user data with backend APIs.",
      "Built reusable dashboard components.",
      "Improved the overall student learning experience.",
    ],
  }),

  // 06. Khan Sir Podcast Website
  define({
    slug: "khan-sir-portfolio",
    title: "Khan Sir Podcast Website",
    category: "Content and podcast website",
    links: {
      live: "https://khansir.com/",
    },
    tags: ["Website", "Frontend", "Content Platform"],
    summary:
      "A premium editorial-style website designed to present Khan Sir's personality, educational journey, video content and public presence.",
    role: "Frontend development",
    technologies: ["nextjs", "react", "typescript", "javascript", "tailwind"],
    featured: true,
    overview:
      "The Khan Sir Podcast Website is a content-focused digital experience designed to introduce Khan Sir through an editorial visual approach. The website combines personality-driven storytelling, video content and key information in a visually distinctive format.",
    features: [
      "Editorial-style hero section.",
      "Personal introduction and background.",
      "Video and content discovery sections.",
      "Responsive navigation.",
      "Storytelling-focused page sections.",
      "Enquiry and external navigation links.",
    ],
    implementation: [
      "Developed the website using Next.js and React.",
      "Built reusable page sections and content components.",
      "Implemented responsive layouts using Tailwind CSS.",
      "Structured the visual experience around editorial typography and imagery.",
      "Optimized frontend components for different screen sizes.",
    ],
    challenges: [
      {
        challenge:
          "Creating a distinctive visual identity for a personality-driven website.",
        solution:
          "Used an editorial design direction with typography-led layouts and structured content sections.",
      },
    ],
    contributions: [
      "Developed the website frontend.",
      "Implemented the editorial-style page layout.",
      "Built responsive content sections.",
      "Developed reusable interface components.",
    ],
  }),

  // 07. Evaluator
  define({
    slug: "evaluator",
    title: "Evaluator",
    category: "Web application",
    links: {
      live: "https://eval.kgs.live/",
    },
    tags: ["Frontend", "Application"],
    summary:
      "A web application project focused on delivering structured evaluation-related workflows through a dedicated frontend interface.",
    role: "Frontend development",
    technologies: ["react", "typescript", "javascript", "rest-api"],
    overview:
      "Evaluator is an application project involving frontend development for evaluation-related workflows. The interface was developed to support structured application interactions and provide a consistent user experience.",
    features: [
      "Structured application interfaces.",
      "Reusable frontend components.",
      "API-driven application workflows.",
      "Responsive layouts.",
    ],
    implementation: [
      "Developed frontend components using React.",
      "Used TypeScript for application development.",
      "Integrated frontend workflows with REST APIs.",
      "Worked on reusable UI components and application interactions.",
    ],
    contributions: [
      "Contributed to frontend development.",
      "Implemented application interface components.",
      "Worked on API integration and frontend functionality.",
    ],
  }),

  // 08. Rekha Dental Clinic
  define({
    slug: "rekha-dental-clinic",
    title: "Rekha Dental Clinic",
    category: "Healthcare website",
    links: {
      live: "https://rekhadental.com/",
    },
    tags: ["Frontend", "Sanity CMS", "Healthcare", "Website"],
    summary:
      "A premium dental clinic website designed to showcase treatments, services, clinic information and educational content powered by Sanity CMS.",
    role: "Frontend development and CMS integration",
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "tailwind",
      "sanity",
      "rest-api",
    ],
    featured: true,
    overview:
      "Rekha Dental Clinic is a healthcare website designed to establish a professional digital presence for a dental practice. The website focuses on presenting treatments, clinic information and patient-oriented content through a clean and approachable interface. Sanity CMS powers the blog content management experience.",
    features: [
      "Clinic and doctor information.",
      "Dental treatment and service pages.",
      "Clinic location and contact information.",
      "Appointment enquiry experience.",
      "Blog and educational content.",
      "Sanity CMS integration.",
      "Responsive website layouts.",
    ],
    implementation: [
      "Developed the website using Next.js and TypeScript.",
      "Built reusable components for treatment and service pages.",
      "Integrated Sanity CMS for blog content management.",
      "Implemented dynamic content rendering.",
      "Developed responsive layouts using Tailwind CSS.",
      "Worked on website SEO and performance improvements.",
    ],
    challenges: [
      {
        challenge:
          "Managing educational blog content without requiring code changes for every update.",
        solution:
          "Integrated Sanity CMS to support structured content management.",
      },
      {
        challenge:
          "Presenting healthcare services and clinic information clearly.",
        solution:
          "Organized service pages and reusable content sections around patient information needs.",
      },
    ],
    contributions: [
      "Developed the clinic website frontend.",
      "Implemented reusable service and treatment components.",
      "Integrated Sanity CMS for blog management.",
      "Built responsive clinic information and contact sections.",
      "Worked on SEO and frontend performance improvements.",
    ],
  }),

  // 09. Cosmogenix
  define({
    slug: "cosmogenix",
    title: "Cosmogenix",
    category: "E-commerce website",
    links: {
      live: "https://cosmogenix.netlify.app/",
    },
    tags: ["Frontend", "Shopify", "E-commerce"],
    summary:
      "A premium skincare e-commerce website integrating Shopify Storefront APIs for product discovery, shopping experiences and checkout workflows.",
    role: "Frontend development and Shopify integration",
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "tailwind",
      "shopify",
      "rest-api",
    ],
    featured: true,
    overview:
      "Cosmogenix is a premium skincare e-commerce experience designed around product discovery and a refined shopping interface. The website combines a minimal visual direction with Shopify integration to support product information, cart functionality and shopping workflows.",
    features: [
      "Premium skincare-focused visual design.",
      "Product listing and discovery.",
      "Dynamic product detail pages.",
      "Product image galleries.",
      "Shopping cart functionality.",
      "Cart validation through backend API routes.",
      "Shopify Storefront API integration.",
      "Checkout workflow integration.",
      "Responsive shopping experience.",
    ],
    implementation: [
      "Developed the application using Next.js and TypeScript.",
      "Integrated Shopify Storefront GraphQL APIs.",
      "Implemented product queries and product data mapping.",
      "Developed cart management functionality.",
      "Integrated frontend state management using Zustand.",
      "Implemented API routes for cart validation and checkout workflows.",
      "Built reusable product cards and shopping components.",
    ],
    challenges: [
      {
        challenge:
          "Connecting a custom storefront with Shopify product and cart functionality.",
        solution:
          "Integrated Shopify Storefront APIs and structured the product and cart data workflows.",
      },
      {
        challenge:
          "Maintaining a consistent premium shopping experience across devices.",
        solution:
          "Developed reusable responsive components and a consistent visual system.",
      },
    ],
    contributions: [
      "Developed the e-commerce frontend.",
      "Integrated Shopify Storefront APIs.",
      "Implemented product listing and detail experiences.",
      "Developed cart and checkout-related workflows.",
      "Built reusable shopping interface components.",
      "Worked on responsive design and frontend performance.",
    ],
  }),

  // 10. Only Cars
  define({
    slug: "only-cars",
    title: "Only Cars",
    category: "Automotive platform",
    links: {
      live: "https://onlycar.netlify.app/",
    },
    tags: ["Frontend", "Website", "Automotive"],
    summary:
      "An automotive platform designed to deliver a structured digital experience for discovering and managing car-related information.",
    role: "Frontend development",
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "tailwind",
      "rest-api",
    ],
    overview:
      "Only Cars is an automotive web platform focused on delivering a dedicated digital experience for car-related information and interactions. My work primarily focused on frontend development, reusable components and responsive user interfaces.",
    features: [
      "Automotive-focused website interface.",
      "Structured content presentation.",
      "Reusable frontend components.",
      "Responsive layouts.",
      "API-integrated frontend functionality.",
    ],
    implementation: [
      "Developed frontend interfaces using React and Next.js.",
      "Built reusable components using TypeScript.",
      "Implemented responsive styling and layouts.",
      "Integrated frontend functionality with backend APIs.",
      "Organized page components for maintainability.",
    ],
    contributions: [
      "Worked on frontend architecture and implementation.",
      "Developed responsive website components.",
      "Integrated frontend interfaces with application APIs.",
      "Contributed to the overall user experience.",
    ],
  }),

  // 11. Lakework Charters
  define({
    slug: "lakework-charters",
    title: "Lakework Charters",
    category: "Full-stack web application",
    links: {
      live: "https://lakeworkcharters.com/",
    },
    tags: ["Frontend", "Backend", "Dashboard"],
    summary:
      "A web application project involving a customer-facing frontend, backend services and a management dashboard.",
    role: "Frontend, backend and dashboard development",
    technologies: ["react", "javascript", "nodejs", "mongodb", "rest-api"],
    overview:
      "Lakework Charters is a web application project developed across customer-facing interfaces, backend functionality and management workflows. The implementation combines frontend development with API-driven application functionality.",
    features: [
      "Customer-facing web interface.",
      "Management dashboard.",
      "Backend API integration.",
      "Reusable application components.",
      "Responsive interface development.",
    ],
    implementation: [
      "Developed frontend application components.",
      "Worked on backend services using Node.js.",
      "Integrated application data through REST APIs.",
      "Worked with MongoDB for data persistence.",
      "Contributed to dashboard interface development.",
    ],
    contributions: [
      "Worked on customer-facing frontend interfaces.",
      "Contributed to backend functionality.",
      "Developed dashboard components.",
      "Integrated frontend workflows with backend APIs.",
    ],
  }),

  // 12. Shubhankar Mishra Portfolio
  define({
    slug: "shubhankar-mishra-portfolio",
    title: "Shubhankar Mishra Portfolio",
    category: "Personal portfolio website",
    links: {
      live: "https://shubhankarmishra.netlify.app/",
    },
    tags: ["Frontend", "Website", "Portfolio"],
    summary:
      "A personal portfolio website designed to establish a professional digital presence through structured content and responsive layouts.",
    role: "Website development",
    technologies: ["nextjs", "react", "javascript", "tailwind"],
    overview:
      "The Shubhankar Mishra Portfolio is a personal website developed to present professional information and establish a clear online presence. The project focuses on structured content presentation, reusable components and responsive design.",
    features: [
      "Personal portfolio interface.",
      "Structured content sections.",
      "Responsive page layouts.",
      "Reusable website components.",
      "Professional information presentation.",
    ],
    implementation: [
      "Developed the website using Next.js and React.",
      "Built reusable interface components.",
      "Implemented responsive layouts using Tailwind CSS.",
      "Structured page sections for clear content presentation.",
    ],
    contributions: [
      "Developed the portfolio website frontend.",
      "Implemented reusable page components.",
      "Worked on responsive layouts and visual presentation.",
    ],
  }),

  // 13. Pirafy
  define({
    slug: "pirafy",
    title: "Pirafy",
    category: "Web application",
    links: {
      live: "https://gorgeous-rugelach-c90438.netlify.app/",
    },
    tags: ["Frontend", "Website"],
    summary:
      "A web project focused on building a polished frontend experience with reusable components and responsive page layouts.",
    role: "Frontend development",
    technologies: ["react", "javascript", "typescript", "tailwind"],
    overview:
      "Pirafy is a web development project where the primary focus was frontend implementation and user interface development. The work involved building structured page layouts and reusable components to support a consistent digital experience.",
    features: [
      "Structured website interfaces.",
      "Reusable UI components.",
      "Responsive page layouts.",
      "Consistent interface styling.",
    ],
    implementation: [
      "Developed frontend components using React.",
      "Implemented responsive layouts.",
      "Organized reusable interface elements.",
      "Worked on frontend styling and interactions.",
    ],
    contributions: [
      "Contributed to frontend development.",
      "Built reusable UI components.",
      "Implemented responsive page layouts.",
      "Worked on visual consistency and usability.",
    ],
  }),

  // 14. Triponation
  define({
    slug: "triponation",
    title: "Trip O Nation",
    links: {
      live: "https://www.triponation.com/",
    },
    category: "Full-stack travel platform",
    tags: ["Frontend", "Backend", "Admin Dashboard", "Travel"],
    summary:
      "A travel-focused web platform combining customer-facing experiences, backend services and an administrative dashboard.",
    role: "Frontend, backend and admin dashboard development",
    technologies: [
      "nextjs",
      "react",
      "typescript",
      "javascript",
      "tailwind",
      "nodejs",
      "mongodb",
      "rest-api",
    ],
    featured: true,
    overview:
      "Trip O Nation is a travel-focused digital platform developed to provide a structured customer-facing experience alongside backend functionality and administrative management capabilities. The project brings together website interfaces and dashboard workflows.",
    features: [
      "Customer-facing travel website.",
      "Responsive page layouts.",
      "Backend API integration.",
      "Administrative dashboard.",
      "Structured management interfaces.",
      "Reusable frontend components.",
    ],
    implementation: [
      "Developed frontend interfaces using React and Next.js.",
      "Built reusable components using TypeScript.",
      "Implemented responsive styling using Tailwind CSS.",
      "Worked on backend services using Node.js.",
      "Integrated MongoDB for application data management.",
      "Connected application workflows through REST APIs.",
      "Contributed to administrative dashboard development.",
    ],
    challenges: [
      {
        challenge:
          "Maintaining consistency between customer-facing pages and management interfaces.",
        solution: "Used reusable components and structured frontend modules.",
      },
      {
        challenge:
          "Connecting different application workflows with backend services.",
        solution:
          "Integrated frontend features through structured REST API interactions.",
      },
    ],
    contributions: [
      "Developed customer-facing website interfaces.",
      "Contributed to backend API functionality.",
      "Built administrative dashboard components.",
      "Integrated frontend and backend workflows.",
      "Worked on responsive layouts and reusable components.",
    ],
  }),

  // 15. Deorai
  define({
    slug: "deorai",
    title: "Deorai",
    category: "Web application",
    links: {
      live: "https://deorai.netlify.app/",
    },
    tags: ["Frontend", "Website"],
    summary:
      "A frontend development project focused on delivering a structured, responsive and user-friendly web experience.",
    role: "Frontend development",
    technologies: ["react", "javascript", "typescript", "tailwind"],
    overview:
      "Deorai is a web development project focused on frontend implementation and interface development. The work involved creating reusable components and responsive layouts to deliver a consistent user experience.",
    features: [
      "Structured frontend interfaces.",
      "Reusable UI components.",
      "Responsive layouts.",
      "Consistent visual styling.",
    ],
    implementation: [
      "Developed frontend components using React.",
      "Implemented responsive page layouts.",
      "Worked on reusable interface elements.",
      "Organized frontend code for maintainability.",
    ],
    contributions: [
      "Contributed to frontend development.",
      "Implemented responsive interfaces.",
      "Built reusable UI components.",
      "Worked on frontend styling and interactions.",
    ],
  }),
];
