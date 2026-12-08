export const weeks = [
  {
    id: "week-2",
    number: "Week 2",
    title: "HTML: Build a Page that Feels Like You",
    description: "Explore headings, navigation, skills, recipes, favorites, and a personal contact section.",
    category: "HTML-CSS",
    tags: ["HTML", "Semantic markup"],
    learned: ["Structure a page with semantic HTML", "Organize headings, lists, and navigation", "Present personal information accessibly"],
    code: '<main>\n  <h1>My personal page</h1>\n  <nav aria-label="Main navigation">...</nav>\n</main>',
    links: [{ label: "Personal HTML page", href: "week-2/week2.html" }]
  },
  {
    id: "week-3",
    number: "Week 3",
    title: "First Pages, Better Style",
    description: "Make profile pages, navigation, images, recipes, and favorites through eight assignments.",
    category: "HTML-CSS",
    tags: ["HTML", "CSS"],
    learned: ["Build multi-section pages with HTML", "Style layouts with CSS", "Link assignments together with navigation"],
    code: 'nav a {\n  color: #2b4fa3;\n  text-decoration: none;\n}',
    links: [{ label: "Page and style assignments", href: "week-3/index.html" }]
  },
  {
    id: "week-4",
    number: "Week 4",
    title: "JavaScript: Make It Respond",
    description: "Explore the DOM, handle events, and build six small interactive exercises.",
    category: "HTML-CSS",
    tags: ["JavaScript", "DOM"],
    learned: ["Select and update DOM elements", "Respond to user events", "Create and remove elements with JavaScript"],
    code: 'button.addEventListener("click", () => {\n  message.textContent = "Hello!";\n});',
    links: [{ label: "JavaScript exercises", href: "week-4/index.html" }]
  },
  {
    id: "week-5",
    number: "Week 5",
    title: "Logic: Ask, Repeat, Count",
    description: "Turn conditions and loops into a grade checker and a working counter.",
    category: "HTML-CSS",
    tags: ["JavaScript", "Logic"],
    learned: ["Choose actions with conditional logic", "Repeat work with loops", "Update the page from user input"],
    code: 'if (score >= passingScore) {\n  result.textContent = "Passed";\n}',
    links: [{ label: "Logic exercises", href: "week-5/index.html" }]
  },
  {
    id: "week-6",
    number: "Week 6",
    title: "APIs: Bring Data to the Page",
    description: "Fetch jokes, posts, weather, people, Pokémon, and country details.",
    category: "HTML-CSS",
    tags: ["JavaScript", "APIs"],
    learned: ["Request data from web APIs", "Show loading and error states", "Render fetched data in the interface"],
    code: 'const response = await fetch(apiUrl);\nconst data = await response.json();',
    links: [
      { label: "Joke Fetcher", href: "week-6/1-joke-fetcher.html" },
      { label: "Posts Viewer", href: "week-6/2-posts-viewer.html" },
      { label: "Weather App", href: "week-6/3-weather-app.html" },
      { label: "Random Users", href: "week-6/4-random-users.html" },
      { label: "Pokédex", href: "week-6/5-pokedex.html" },
      { label: "Country Explorer", href: "week-6/6-country-explorer.html" }
    ]
  },
  {
    id: "week-7",
    number: "Week 7",
    title: "Books: Find Your Next Read",
    description: "Search a book collection and gather promising titles on a reading shelf.",
    category: "HTML-CSS",
    tags: ["JavaScript", "Search"],
    learned: ["Filter a collection from a search query", "Work with text input events", "Present matching results clearly"],
    code: 'const matches = books.filter((book) =>\n  book.title.toLowerCase().includes(query.toLowerCase())\n);',
    links: [{ label: "Book Finder", href: "week-7/Book finder.html" }]
  },
  {
    id: "week-8",
    number: "Week 8",
    title: "Forms: Make Every Field Count",
    description: "Build contact and registration forms with clear fields and validation.",
    category: "Forms",
    tags: ["Forms", "Validation"],
    learned: ["Use labels and appropriate input types", "Validate required information", "Build accessible registration flows"],
    code: '<label htmlFor="email">Email address</label>\n<input id="email" type="email" required />',
    links: [
      { label: "Contact form", href: "week-8/contact.html" },
      { label: "Student registration", href: "week-8/registration.html" }
    ]
  },
  {
    id: "week-9",
    number: "Week 9",
    title: "Keep the Notes Close",
    description: "Open the saved Week 9 course document in its original PDF format.",
    category: "HTML-CSS",
    tags: ["Course notes", "PDF"],
    learned: ["Review course concepts in the original notes", "Navigate a PDF document", "Keep reference material available alongside projects"],
    code: "",
    links: [{ label: "Week 9 course PDF", href: "week-9/Web week 9.pdf" }]
  },
  {
    id: "week-9-2",
    number: "Week 9.2",
    title: "Web Performance Optimization",
    description: "Compare Lighthouse performance scores before and after optimization.",
    category: "HTML-CSS",
    tags: ["Performance", "Lighthouse"],
    learned: ["Measure page performance with Lighthouse", "Compare before-and-after results", "Identify opportunities to improve web pages"],
    code: 'const pageMetrics = {\n  performance: "Lighthouse report",\n  improvements: ["..."]\n};',
    links: [{ label: "Performance project", href: "week-9-2/index.html" }]
  },
  {
    id: "week-10-1",
    number: "Week 10.1",
    title: "Personal Portfolio",
    description: "Explore a personal portfolio with an introduction, skills, projects, and contact details.",
    category: "HTML-CSS",
    tags: ["Portfolio", "HTML", "CSS"],
    learned: ["Introduce a personal brand through a portfolio", "Organize project and contact sections", "Use responsive visual styling"],
    code: '<section id="projects" aria-labelledby="projects-title">\n  <h2 id="projects-title">Selected work</h2>\n</section>',
    links: [{ label: "Personal portfolio", href: "week-10-1/webpro-w9/index.html" }]
  },
  {
    id: "week-10-2",
    number: "Week 10.2",
    title: "Computer Engineering & AI Portfolio",
    description: "A portfolio presenting interests in computer engineering, AI, data science, and software development.",
    category: "HTML-CSS",
    tags: ["Portfolio", "AI", "Data science"],
    learned: ["Present technical interests and projects", "Structure a portfolio for clear navigation", "Apply reusable styles across a multi-section page"],
    code: 'const interests = ["Computer Engineering", "AI", "Data Science"];\ninterests.map((interest) => <span key={interest}>{interest}</span>);',
    links: [{ label: "Computer engineering portfolio", href: "week-10-2/portfolio-main/dist/index.html" }]
  },
  {
    id: "week-11-1",
    number: "Week 11.1",
    title: "React Projects",
    description: "Browse a course catalog, portfolio gallery, and component practice app.",
    category: "React",
    tags: ["React", "Projects"],
    learned: ["Compose interfaces from React components", "Render collections with stable keys", "Separate features into reusable project modules"],
    code: '{projects.map((project) => (\n  <ProjectCard key={project.id} project={project} />\n))}',
    links: [
      { label: "Course Catalog", href: "week-11-1/course-catalog-app/dist/index.html" },
      { label: "Portfolio Gallery", href: "week-11-1/portfolio-gallery/dist/index.html" },
      { label: "Task 11", href: "week-11-1/task11/dist/index.html" }
    ]
  },
  {
    id: "week-11-2",
    number: "Week 11.2",
    title: "React Components Portfolio",
    description: "Try interactive React demos for props, state, task management, student search, quizzes, and forms.",
    category: "React",
    tags: ["React", "Components"],
    learned: ["Pass data through props", "Manage interactive state with hooks", "Build accessible React forms and controls"],
    code: 'function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}',
    links: [{ label: "React components portfolio", href: "week-11-2/week11-react/dist/index.html" }]
  },
  {
    id: "week-12-1",
    number: "Week 12.1",
    title: "StrideLab Sneaker Store",
    description: "Explore a sneaker storefront with product collections and interactive shopping features.",
    category: "React",
    tags: ["React", "Storefront"],
    learned: ["Manage product and cart state in React", "Build reusable storefront components", "Connect user actions to interface updates"],
    code: 'const [cart, setCart] = useState([]);\nconst addToCart = (product) => setCart((items) => [...items, product]);',
    links: [{ label: "StrideLab sneaker store", href: "week-12-1/week12-react/dist/index.html" }]
  },
  {
    id: "week-12-2",
    number: "Week 12_2",
    title: "React Effects",
    description: "Explore five React practice projects focused on effects and interactive behavior.",
    category: "React",
    tags: ["React", "Effects"],
    learned: ["Synchronize a component with external systems", "Clean up timers and requests", "Handle loading and error states for asynchronous work"],
    code: 'useEffect(() => {\n  const controller = new AbortController();\n  loadData({ signal: controller.signal });\n  return () => controller.abort();\n}, []);',
    links: [{ label: "React Effects projects", href: "week-12-2/dist/index.html" }]
  },
  {
    id: "week-13-1",
    number: "Week 13_1",
    title: "React Forms & Controlled Components",
    description: "Explore six React form tasks with controlled inputs, validation, and accessible interactions.",
    category: "Forms",
    tags: ["React", "Forms", "Validation"],
    learned: ["Keep form values in React state", "Validate data before submission", "Communicate field errors accessibly"],
    code: 'const [name, setName] = useState("");\n<input value={name} onChange={(event) => setName(event.target.value)} />',
    links: [{ label: "Controlled form projects", href: "week-13-1/index.html" }]
  },
  {
    id: "week-13-2",
    number: "Week 13_2",
    title: "React Router & Navigation",
    description: "Explore five tasks covering routes, links, URL parameters, nested layouts, navigation, and protected routes.",
    category: "React",
    tags: ["React", "React Router", "Navigation"],
    learned: ["Navigate between pages without reloads", "Read route and query parameters", "Build nested layouts and protected routes"],
    code: '<Routes>\n  <Route path="/projects/:id" element={<ProjectDetail />} />\n</Routes>',
    links: [{ label: "React Router & Navigation tasks", href: "week13_2/index.html" }],
    openDirectly: true
  },
  {
    id: "week-14-1",
    number: "Week 14_1",
    title: "API Integration with React",
    description: "Explore a GitHub-powered portfolio, API integration demos, and a practice sprint on REST and reusable data fetching.",
    category: "React",
    tags: ["React", "API", "Fetch"],
    learned: ["Handle loading, error, and data states", "Check response status and clean up stale requests", "Reuse data fetching with a useFetch hook"],
    code: 'const { data, loading, error } = useFetch(url);',
    links: [{ label: "API Integration tasks", href: "week-14-1/index.html" }]
  },
  {
    id: "week-14-2",
    number: "Week 14_2",
    title: "Node.js",
    description: "Build a Node.js server, calculate grades, and practice file handling, modules, and Git.",
    category: "HTML-CSS",
    tags: ["Node.js", "Backend"],
    learned: ["Create a local HTTP server", "Read files and work with modules", "Practice basic Node.js scripting"],
    code: 'import { createServer } from "node:http";\n\ncreateServer((request, response) => {\n  response.end("Hello from Node.js");\n}).listen(3000);',
    links: [{ label: "Node.js lab", href: "week14_2/index.html" }],
    openDirectly: true
  }
];

export const featuredProject = {
  label: "Featured project",
  title: "API Atlas: Plan a Trip, All in One Place",
  description: "A travel planner with weather, currency conversion, and useful place details.",
  links: [{ label: "Open featured project: API Atlas travel planner", href: "featured-project/index.html" }]
};

export const filters = ["All", "HTML-CSS", "React", "Forms"];

export function getProjectUrl(path) {
  const encodedPath = path.split("/").map((segment) => encodeURIComponent(segment)).join("/");
  return `${import.meta.env.BASE_URL}${encodedPath}`;
}
