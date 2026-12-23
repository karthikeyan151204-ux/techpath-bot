window.TECHPATH.domains.push({
  id: "web",
  name: "Web Development",
  tagline: "Build websites and web apps",
  keys: ["web", "web development", "web developer", "frontend", "front end", "html", "css", "javascript", "react", "website", "full stack"],
  summary: "Web developers build websites and web apps: the part users see (frontend) and the server and database behind it (backend).",
  roles: ["Junior Frontend Developer", "Junior Web Developer", "Full Stack Trainee", "WordPress or Webflow Developer"],
  skills: ["HTML, CSS and JavaScript", "Responsive design", "Git and GitHub", "A framework such as React", "Basic backend with Node.js or Java and SQL", "HTTP and REST APIs"],
  tools: ["VS Code", "Chrome DevTools", "Git and GitHub", "React and Vite", "Node.js and Express", "Figma (for reading designs)"],
  fit: "you like seeing your work on screen straight away and improving how it looks and feels.",
  timeline: "about 5 months at 1 to 2 hours a day",
  stages: [
    { name: "HTML, CSS and JavaScript (weeks 1-8)", items: ["Semantic HTML and forms", "CSS flexbox, grid and responsive layouts", "JavaScript: variables, functions, the DOM and events", "Fetch API and JSON"] },
    { name: "Tools and frameworks (weeks 9-14)", items: ["Git and GitHub", "React: components, props, state and hooks", "npm and Vite", "Deploy on GitHub Pages or Netlify"] },
    { name: "Backend and data (weeks 15-20)", items: ["Node.js with Express, or Java with Spring Boot", "Build a REST API", "MySQL or MongoDB", "Authentication basics"] },
    { name: "Portfolio (weeks 21-24)", items: ["3 deployed projects", "A portfolio site", "Check accessibility and speed with Lighthouse", "Start applying"] }
  ],
  concepts: [
    { q: "The CSS box model", keys: ["box model", "margin", "padding"],
      a: "Every HTML element is a box: content, then padding, then border, then margin.\nSetting box-sizing: border-box makes the width include padding and border, which makes layouts easier to predict." },
    { q: "Flexbox vs Grid", keys: ["flexbox", "grid", "css grid"],
      a: "**Flexbox** lays items out in one direction (a row or a column) and suits navbars and rows of cards. **Grid** handles rows and columns together and suits whole-page layouts. They are often used together." },
    { q: "const, let and var", keys: ["const", "let vs const", "var vs let", "hoisting"],
      a: "Use const by default, and let when the value must change. var is the older form: it is function-scoped and hoisted, which causes surprises, so avoid it in new code." },
    { q: "What is the DOM?", keys: ["dom", "document object model"],
      a: "The Document Object Model is the browser's tree of objects that represents the page. JavaScript reads and changes it, for example:\n`document.querySelector('h1').textContent = 'Hi'`" },
    { q: "Promises and async/await", keys: ["promise", "promises", "async", "await", "asynchronous"],
      a: "JavaScript handles slow tasks such as network calls without freezing the page. A Promise stands for a result that will arrive later, and async/await lets you write that code top to bottom:\n`const data = await fetch(url)`" },
    { q: "What is React?", keys: ["react", "component", "components", "props"],
      a: "React is a JavaScript library for building interfaces from reusable components. Props pass data into a component, and state holds data that changes. When state changes, React updates only the parts of the page that need it." },
    { q: "GET vs POST", keys: ["get vs post", "http methods", "post request", "get request"],
      a: "GET reads data and puts parameters in the URL, so it should not change anything. POST sends data in the request body to create something. PUT or PATCH update, and DELETE removes." },
    { q: "What is responsive design?", keys: ["responsive", "media query", "media queries", "mobile first"],
      a: "Responsive design makes a page work on every screen size, using fluid widths, flexible images and media queries such as @media (min-width: 768px). Mobile-first means you write styles for phones first, then add rules for larger screens." }
  ],
  projects: [
    { level: "Beginner", title: "Personal portfolio site",
      goal: "Introduce yourself and show your projects in a page that works on phones and desktops.",
      tools: "HTML, CSS, GitHub Pages",
      steps: ["Sketch the sections: about, skills, projects, contact.", "Build the page in semantic HTML and style it with CSS.", "Make it responsive with flexbox and a media query.", "Add project cards that link to your GitHub repositories.", "Deploy it on GitHub Pages."],
      resume: "Designed and deployed a responsive portfolio website using HTML, CSS and GitHub Pages." },
    { level: "Intermediate", title: "Weather or movie search app",
      goal: "Fetch live data from a free API and show it clearly.",
      tools: "JavaScript (or React), a free public API",
      steps: ["Pick a free API and read its documentation.", "Build a search box and call the API with fetch.", "Show results as cards, with loading and error messages.", "Save favourites in localStorage.", "Deploy and describe the API you used in the README."],
      resume: "Built a single-page app that consumes a REST API, with error handling and saved favourites." },
    { level: "Advanced", title: "Full-stack task manager",
      goal: "Build an app with login, a database and a deployed backend.",
      tools: "React, Node.js with Express (or Spring Boot), MySQL",
      steps: ["Design the database tables for users and tasks.", "Build REST endpoints for create, read, update and delete.", "Add sign-up and login with hashed passwords and tokens.", "Build the React frontend and connect it to the API.", "Deploy the frontend (Netlify) and backend (Render), and document the API."],
      resume: "Developed and deployed a full-stack task manager with authentication, REST API and MySQL." }
  ],
  certs: [
    { level: "Free", name: "freeCodeCamp Responsive Web Design and JavaScript certifications", note: "Free, project-based and well known with beginners." },
    { level: "Start here", name: "Meta Front-End Developer Professional Certificate (Coursera)", note: "Structured path covering HTML, CSS, JavaScript and React." },
    { level: "Later", name: "OpenJS Node.js Application Developer (JSNAD)", note: "Shows you can build with Node.js." },
    { level: "Tip", name: "Portfolio first", note: "For web roles, deployed projects on GitHub usually matter more than certificates." }
  ],
  jokes: [
    "CSS is easy: you just center a div. (Three hours later...)",
    "I would tell you a JavaScript joke, but I do not know if it will return undefined.",
    "A web developer walked into a restaurant, looked at the menu and said: \"This layout is not responsive.\"",
    "Why was the developer afraid of the browser? It had too many tabs and no mercy."
  ]
});
