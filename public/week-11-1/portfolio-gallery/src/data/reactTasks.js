const taskLinks = (week, tasks) =>
  tasks.map(([label, path]) => ({
    label,
    url: `https://msukhrob.github.io/web-programming/${week}/${path}`,
  }));

export const reactTasks = [
  {
    id: "react-components-props",
    title: "Week 11 · React Components & Props",
    tag: "React",
    info: "Five practice tasks covering React components and props.",
    links: taskLinks("week11", [
      ["Task 1", "task1.html"],
      ["Task 2", "task2.html"],
      ["Task 3", "task3.html"],
      ["Task 4", "task4.html"],
      ["Task 5", "task5.html"],
    ]),
  },
  {
    id: "react-state",
    title: "Week 12 · React State & useState",
    tag: "React",
    info: "Five Monday practice tasks focused on React state and the useState hook.",
    links: taskLinks("week12", [
      ["Task 1", "task1.html"],
      ["Task 2", "task2.html"],
      ["Task 3", "task3.html"],
      ["Task 4", "task4.html"],
      ["Task 5", "task5.html"],
    ]),
  },
  {
    id: "react-effects",
    title: "Week 12_2 · React Effects & useEffect",
    tag: "React",
    info: "Friday practice: Weather, GitHub, Study Guide, Effects Lab, and Sprint Quiz.",
    links: taskLinks("week12_2", [
      ["Weather", "task1.html"],
      ["GitHub", "task2.html"],
      ["Study Guide", "task3.html"],
      ["Effects Lab", "task4.html"],
      ["Sprint Quiz", "task5.html"],
    ]),
  },
  {
    id: "react-forms",
    title: "Week 13 · React Forms & Controlled Components",
    tag: "React",
    info: "The week hub and six Monday practice tasks on forms and controlled inputs.",
    links: taskLinks("week13", [
      ["Week 13 Hub", "index.html"],
      ["Task 1: Profile Editor", "task1.html"],
      ["Task 2: Multi-Step", "task2.html"],
      ["Task 3: Study Guide", "task3.html"],
      ["Task 4: Feedback Form", "task4.html"],
      ["Task 5: Forms Lab", "task5.html"],
      ["Task 6: Sprint Quiz", "task6.html"],
    ]),
  },
];
