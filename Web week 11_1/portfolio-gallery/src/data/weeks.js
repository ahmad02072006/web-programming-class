const CLASS_SITE = "https://ahmad02072006.github.io/web-programming-class/";
const CLASS_REPO =
  "https://github.com/ahmad02072006/web-programming-class/tree/main/";

const courseWeek = (id, label, title, info, tag, path, folder) => ({
  id,
  title: `${label} · ${title}`,
  tag,
  info,
  links: [
    { label: "Live Demo", url: CLASS_SITE + path },
    { label: "GitHub", url: CLASS_REPO + folder },
  ],
});

export const weeks = [
  courseWeek(
    "w2-1",
    "Week 2.1",
    "Semantic HTML",
    "Header, nav, main, footer, figure, time and other semantic tags.",
    "HTML/CSS",
    "Web%20week%202.1/index.html",
    "Web%20week%202.1",
  ),
  courseWeek(
    "w2-2",
    "Week 2.2",
    "HTML: Build a Page that Feels Like You",
    "Headings, navigation, lists, image gallery and a personal contact section.",
    "HTML/CSS",
    "Web%20week%202.2/week2.html",
    "Web%20week%202.2",
  ),
  courseWeek(
    "w3-1",
    "Week 3.1",
    "First Pages, Better Style",
    "Eight assignments: profile pages, navigation, images, recipes and favorites.",
    "HTML/CSS",
    "Web%20week%203.1/index.html",
    "Web%20week%203.1",
  ),
  courseWeek(
    "w3-2",
    "Week 3.2",
    "CSS Exercises",
    "Position, hover card, spinner, CSS variables, fixed nav, responsive grid.",
    "HTML/CSS",
    "Web%20week%203.2/exercise-7-portfolio-page.html",
    "Web%20week%203.2",
  ),
  courseWeek(
    "w4",
    "Week 4",
    "JavaScript: Make It Respond",
    "DOM, events, and six interactive practice exercises.",
    "JavaScript",
    "Web%20week%204/index.html",
    "Web%20week%204",
  ),
  courseWeek(
    "w5",
    "Week 5",
    "Logic: Ask, Repeat, Count",
    "Conditions and loops: a grade checker and a working counter.",
    "JavaScript",
    "Web%20week%205/index.html",
    "Web%20week%205",
  ),
  courseWeek(
    "w6",
    "Week 6",
    "APIs: Bring Data to the Page",
    "Joke fetcher, posts, weather, random users, Pokedex, country explorer.",
    "JavaScript",
    "Web%20week%206/1-joke-fetcher.html",
    "Web%20week%206",
  ),
  courseWeek(
    "w7",
    "Week 7",
    "Book Finder",
    "Search for books with an API.",
    "JavaScript",
    "Web%20week%207/Book%20finder.html",
    "Web%20week%207",
  ),
  courseWeek(
    "w8",
    "Week 8",
    "Forms: Make Every Field Count",
    "Contact form and student registration form.",
    "JavaScript",
    "Web%20week%208/contact.html",
    "Web%20week%208",
  ),
  courseWeek(
    "w9",
    "Week 9",
    "Keep the Notes Close",
    "Week 9 notes (PDF).",
    "JavaScript",
    "Web%20week%209/Web%20week%209.pdf",
    "Web%20week%209",
  ),
  courseWeek(
    "w9-2",
    "Week 9.2",
    "Web Performance Optimization",
    "Lighthouse and performance improvements.",
    "HTML/CSS",
    "Web%20week%209.2/index.html",
    "Web%20week%209.2",
  ),
  {
    id: "week-10-1",
    title: "Week 10_1 · Personal Portfolio (HTML/CSS)",
    tag: "HTML/CSS",
    info: "A portfolio with an introduction, skills, projects, and contact details.",
    links: [
      {
        label: "Personal Portfolio",
        url: "https://ahmad02072006.github.io/web-programming-class/Web%20week%2010_1/webpro-w9/index.html",
      },
    ],
  },
  {
    id: "week-10-2",
    title: "Week 10_2 · Computer Engineering & AI Portfolio (HTML/CSS)",
    tag: "HTML/CSS",
    info: "Interests in computer engineering, AI, data science, and software development.",
    links: [
      {
        label: "Computer Engineering & AI Portfolio",
        url: "https://ahmad02072006.github.io/web-programming-class/Web%2010_2/portfolio-main/index.html",
      },
    ],
  },
  {
    id: "week-11-1",
    title: "Week 11_1 · React Projects (React)",
    tag: "React",
    info: "Three apps for browsing a course catalog, a portfolio gallery, and component practice.",
    links: [
      {
        label: "Course Catalog",
        url: "https://ahmad02072006.github.io/course-catalog-app/",
      },
      {
        label: "Portfolio Gallery",
        url: "https://ahmad02072006.github.io/portfolio-gallery/",
      },
      {
        label: "Task 11",
        url: "https://ahmad02072006.github.io/task11/",
      },
    ],
  },
  {
    id: "week-11-2",
    title: "Week 11_2 · React Components Portfolio (React)",
    tag: "React",
    info: "Interactive demos covering props, state, task management, student search, quizzes, and forms.",
    links: [
      {
        label: "React Components Portfolio",
        url: "https://ahmad02072006.github.io/week11-react/",
      },
    ],
  },
  {
    id: "week-12-1",
    title: "Week 12_1 · StrideLab Sneaker Store (React)",
    tag: "React",
    info: "A sneaker storefront with product collections and interactive shopping features.",
    links: [
      {
        label: "StrideLab Sneaker Store",
        url: "https://ahmad02072006.github.io/week12-react/",
      },
    ],
  },
  {
    id: "week-12-2",
    title: "Week 12_2 · React Effects (React)",
    tag: "React",
    info: "Five React practice projects focused on effects and interactive behavior.",
    links: [
      {
        label: "React Effects",
        url: "https://ahmad02072006.github.io/web-programming-class/Web%20week%2012_2/dist/index.html",
      },
    ],
  },
  {
    id: "week-13-1",
    title: "Week 13_1 · React Forms & Controlled Components (React)",
    tag: "React",
    info: "Six form tasks using controlled inputs, validation, and accessible interactions.",
    links: [
      {
        label: "React Forms & Controlled Components",
        url: "https://ahmad02072006.github.io/web-programming-class/Web%20week%2013_1/index.html",
      },
    ],
  },
];
