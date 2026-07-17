export const projects = [
  { slug: "project-alpha", light: "#e0e7ff", dark: "#1e1b4b", title: "Project Alpha", description: "A modern web app built with Next.js and Tailwind CSS.", label: "Next.js" },
  { slug: "project-beta", light: "#fce7f3", dark: "#3b1d2e", title: "Project Beta", description: "An open-source CLI tool for automating workflows.", label: "Node.js" },
  { slug: "project-gamma", light: "#d1fae5", dark: "#15392a", title: "Project Gamma", description: "A real-time dashboard with data visualization.", label: "D3.js" },
  { slug: "project-delta", light: "#fef3c7", dark: "#3d3116", title: "Project Delta", description: "Full-stack e-commerce platform with payments.", label: "React" },
  { slug: "project-epsilon", light: "#ddd6fe", dark: "#2e214a", title: "Project Epsilon", description: "AI-powered chatbot with natural language understanding.", label: "AI" },
  { slug: "project-zeta", light: "#e0e7ff", dark: "#1a1e3a", title: "Project Zeta", description: "DevOps automation toolkit for CI/CD pipelines.", label: "DevOps" },
];

const projectDetailData = [
  {
    slug: "project-alpha",
    title: "Project Alpha",
    longDescription: "A modern web application built from the ground up using Next.js and Tailwind CSS. Features include server-side rendering, optimized images, and a fully responsive design that works seamlessly across all devices.",
    challenge: "Building a performant web app that loads instantly on slow connections while maintaining rich interactivity.",
    solution: "Leveraged Next.js ISR (Incremental Static Regeneration) for hybrid static/dynamic pages, implemented lazy loading for images, and used Tailwind's utility-first approach for rapid styling.",
    images: ["/images/sr_project.jpg", "/images/st_project.png", "/images/realtimechat.png"],
    tags: ["Next.js", "Tailwind", "React"],
  },
  {
    slug: "project-beta",
    title: "Project Beta",
    longDescription: "An open-source CLI tool designed to automate repetitive workflows for developers. Supports plugin architecture for extensibility.",
    challenge: "Creating a CLI tool that is intuitive for beginners yet powerful enough for advanced users.",
    solution: "Built with Node.js using Commander.js for CLI parsing, implemented a plugin system with npm package discovery, and wrote comprehensive documentation with examples.",
    images: ["/images/st_project.png", "/images/sr_project.jpg", "/images/fanta.png"],
    tags: ["Node.js", "CLI", "Open Source"],
  },
  {
    slug: "project-gamma",
    title: "Project Gamma",
    longDescription: "A real-time analytics dashboard featuring interactive D3.js visualizations, live data feeds via WebSockets, and customizable widgets.",
    challenge: "Handling large streams of real-time data while keeping the UI responsive and visually clear.",
    solution: "Used WebSocket connections with data buffering, D3.js for custom chart components, and React's virtual DOM for efficient re-renders.",
    images: ["/images/realtimechat.png", "/images/st_project.png", "/images/sr_project.jpg"],
    tags: ["React", "D3.js", "WebSocket"],
  },
  {
    slug: "project-delta",
    title: "Project Delta",
    longDescription: "A full-stack e-commerce platform with product management, shopping cart, secure checkout via Stripe, and order tracking.",
    challenge: "Building a secure, scalable payment system that provides a smooth checkout experience.",
    solution: "Integrated Stripe Elements for PCI-compliant payments, built a RESTful API with Express, and implemented JWT-based authentication for user sessions.",
    images: ["/images/fanta.png", "/images/sr_project.jpg", "/images/st_project.png"],
    tags: ["React", "Stripe", "Express"],
  },
  {
    slug: "project-epsilon",
    title: "Project Epsilon",
    longDescription: "An AI-powered chatbot with natural language understanding, context-aware responses, and multi-channel deployment.",
    challenge: "Training a model that understands context and maintains coherent conversations across multiple topics.",
    solution: "Used OpenAI's GPT API with custom fine-tuning, implemented conversation memory with Redis, and built a React-based chat interface with real-time updates.",
    images: ["/images/st_project.png", "/images/realtimechat.png", "/images/fanta.png"],
    tags: ["AI", "OpenAI", "React"],
  },
  {
    slug: "project-zeta",
    title: "Project Zeta",
    longDescription: "A DevOps automation toolkit for CI/CD pipelines, infrastructure as code, and automated deployment workflows.",
    challenge: "Creating a unified tool that works across different cloud providers and CI/CD platforms.",
    solution: "Built with Node.js and Docker, supporting GitHub Actions, GitLab CI, and Jenkins. Uses Terraform for infrastructure provisioning and Ansible for configuration management.",
    images: ["/images/sr_project.jpg", "/images/fanta.png", "/images/realtimechat.png"],
    tags: ["DevOps", "Docker", "CI/CD"],
  },
];

export const showcaseItems = [
  {
    slug: "react-library",
    title: "@chanmyaeoung/react_library",
    description: "My own React component design library — like a mini MUI. Built with Rollup, React 19, and Tailwind CSS v4. Includes Button, Radio, and more.",
    longDescription: "A React component design library I built from scratch. Features customizable Button with hover effects, flexible Radio group with validation, and reusable components — all styled with Tailwind CSS v4 and bundled with Rollup.",
    challenge: "Building a production-ready React component library that is lightweight, tree-shakeable, and easy to use while supporting custom styling via props.",
    solution: "Used Rollup for bundling with peer dependency externalization, Tailwind CSS v4 for utility-first styling, and designed a clean prop API that lets consumers customize colors, styles, and behavior without touching the source.",
    images: [],
    gradient: "from-violet-500 to-purple-500",
    tags: ["React", "Rollup", "Tailwind", "npm"],
    image: "",
  },
  {
    slug: "sr-shipping",
    title: "Sr-Shipping",
    description: "A full-stack static shipping websiter platform built with Next.js, Tailwind CSS.",
    longDescription: "A comprehensive shipping management platform that handles seafarer-form, modern design , smooth motion effect",
    challenge: "Integrating multiple shipping form control with form validation and trigger form validation, control image responsive layout.,modern image design,motion effect",
  solution: "Designed and developed a scalable shipping platform with Next.js, Tailwind CSS, and Framer Motion. The application uses reusable UI components, responsive layouts, and optimized image handling to deliver a consistent experience across all devices. Implemented comprehensive form validation for shipping and seafarer-related forms, ensuring reliable data collection and improved usability. Added modern animations and smooth transitions to enhance user interaction while leveraging Next.js performance optimizations for fast loading and SEO-friendly rendering.",
    images: ["/images/sr_project.jpg", "/images/sr2.png", "/images/sr3.png","/images/sr4.png"],
    gradient: "from-purple-500 to-pink-500",
    tags: ["Next.js", "Tailwind","framer-motion"],
    image: "/images/sr_project.jpg",
  },
  // {
  //   slug: "smart_track",
  //   title: "Smart Track tracking website",
  //   description: "A real-time analytics dashboard with D3.js visualizations and WebSocket connections.",
  //   longDescription: "𝗪𝗶𝗿𝗲𝗱 𝗚𝗣𝗦 𝗧𝗿𝗮𝗰𝗸𝗲𝗿 & 𝗢𝗕𝗗 𝗚𝗣𝗦 𝗧𝗿𝗮𝗰𝗸𝗲𝗿 တွေ ရောက်ရှိလို့လာပါပြီ!တိကျမှုမြင့်မားတဲ့ 𝗛𝗶𝗴𝗵 𝗔𝗰𝗰𝘂𝗿𝗮𝗰𝘆 𝗚𝗣𝗦 စနစ်ပါဝင်တဲ့ 𝗚𝗣𝗦 𝗧𝗿𝗮𝗰𝗸𝗲𝗿 𝗗𝗲𝘃𝗶𝗰𝗲𝘀 တွေကို 𝗔𝗚𝗕 𝗦𝗺𝗮𝗿𝘁 𝗧𝗿𝗮𝗰𝗸 𝗣𝗹𝗮𝘁𝗳𝗼𝗿𝗺 နဲ့ ချိတ်ဆက်ပြီး စိတ်အေးချမ်းသာစွာ အသုံးပြုနိုင်ပါပြီ။ 𝗛𝗶𝗴𝗵 𝗔𝗰𝗰𝘂𝗿𝗮𝗰𝘆 𝗚𝗣𝗦 𝗧𝗿𝗮𝗰𝗸𝗲𝗿 များကိုအသုံးပြုထားခြင်းက ယာဉ်၏တည်နေရာကို အသေးစိတ်တိကျစွာ ပြသပေးနိုင်ရုံတင်မကဘဲ သွားလာမှုအခြေအနေအားလုံးကို 𝗥𝗲𝗮𝗹-𝘁𝗶𝗺𝗲 စောင့်ကြည့်နိုင်ပါတယ်။ ဒါ့အပြင် ယာဉ်ခိုးယူခံရမှုနှင့် ပျောက်ဆုံးမှုအန္တရာယ်များမှ စိတ်ချရအောင် ကာကွယ်ပေးနိုင်တာကြောင့် လုံခြုံရေးအတွက် အကောင်းဆုံးဖြေရှင်းချက်တစ်ခု ဖြစ်စေမှာအသေအချာပါပဲ... ",
  //   challenge: "Building a reliable real-time vehicle tracking system with low-latency location updates while maintaining data accuracy and scalability. Implementing secure authentication and role-based authorization to protect sensitive tracking data. Managing live map rendering with multiple moving vehicles, route visualization, geofencing, and marker synchronization. Handling unstable network connections, optimizing API requests, and ensuring responsive performance across desktop and mobile devices.",
  //   solution: "Developed a scalable GPS tracking platform with real-time data synchronization using WebSocket technology for instant vehicle location updates. Implemented secure authentication and role-based access control (RBAC) to ensure only authorized users can access tracking information. Integrated interactive maps with live vehicle markers, route history, geofencing, and smooth marker updates. Optimized API calls through caching and efficient state management, improving performance while providing a responsive and user-friendly interface across all devices.",
  //   images: ["/images/sc1.png", "/images/sc2.jpg",],
  //   gradient: "from-cyan-500 to-blue-500",
  //   tags: ["React", "tailwind", "WebSocket","map-library"],
  //   image: "/images/st_project.png",
  // },
  {
    slug: "real-time-chat",
    title: "Real-Time Chat",
    description: "A real-time messaging application with WebSocket connections.User Can Send message with each user, and use can change many themes,Only sender can delete , can send emoji and image to describe your feeling ",
    longDescription: "A full-featured real-time chat application supporting private messages ,send photo,emoji to show feeling and message history.",
    challenge: "Ensuring message delivery reliability and real-time to client with socket.Sending emoji ,",
    solution: "Implemented WebSocket with reconnection logic, used MongoDB for message persistence, and built a responsive React UI with optimistic updates.use emoji-picker-react package for emoji feature and use zustand to share props value",
    images: ["/images/sc1.png", "/images/sc2.png", "/images/sc3.png","/images/sc4.png", "/images/sc5.png", "/images/sc6.png"],
    gradient: "from-cyan-500 to-blue-500",
    tags: ["React", "Express", "WebSocket", "MongoDB"],
    image: "/images/realtimechat.png",
  },
  {
    slug: "modern-static-web",
    title: "Modern Static Web Design",
    description: "A modern static web design page built with modern tools.",
    longDescription: "A visually stunning static website designed with modern aesthetics, smooth animations, and optimal performance.",
    challenge: "Creating a dynamic background when change juice photo,",
    solution: "Used react static generation, implemented CSS animations with Tailwind, optimized all assets with image, and followed mobile-first responsive design, mouse hover icon .",
    images: ["/images/Fanta.png", "/images/Fanta2.png", "/images/Fanta3.png","/images/Fanta4.png"],
    gradient: "from-cyan-500 to-blue-500",
    tags: ["React", "Framer-motion", "Mouse Hover"],
    image: "/images/Fanta.png",
  },
];

export function getProjectBySlug(slug) {
  return [...projectDetailData, ...showcaseItems].find((p) => p.slug === slug);
}

export function getAllSlugs() {
  return [...projectDetailData, ...showcaseItems].map((p) => p.slug);
}
