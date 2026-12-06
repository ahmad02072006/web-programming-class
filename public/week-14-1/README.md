# Week 14_1: API Integration with React

| Page | Task |
|---|---|
| `task1-github-portfolio.html` | Homework (slide 39): GitHub repositories with a language filter, project details, the last 3 commits, and an About page |
| `task2-code-challenge.html` | Code challenge (slide 31): repository stats and project details with the last 5 commits |
| `task3-live-lab.html` | API integration demos 01-10; demos 11-12 link to the portfolio and show the `useFetch` source |
| `task4-sprint-quiz.html` | 12 practice questions, mastery mode, and 8 slide quizzes; this is not the official Sprint Quiz |
| `task5-study-guide.html` | Study Guide Exercises 1-4, with explanations, interactive demos, and saved completion progress |
| `task6-repo-explorer.html` | Video lecture's GitHub Repository Explorer practice challenge: search a username and explore recent repositories |

The portfolio uses React Router with `HashRouter`, `Routes`, `Link`, and `useParams`, so project routes work on GitHub Pages. Its reusable `useFetch` hook handles loading, error, and data states and aborts stale requests.

## Still not included

- Original slide 39 Practice Challenge (“page13”)
- Weekly Quiz Google Form submission; submit it yourself

These were not completed because their pages could not be opened while the project was built.

Task 5 is authored in `src/components/StudyGuide.jsx`, `ExerciseCard.jsx`, `TaskCard.jsx`, and `ProgressBar.jsx`, with its React entry in `src/entries/task5.jsx`. The build generates the same task page and bundle structure as Tasks 1-4.

## Build

Run `npm install` and `npm run build` in this folder. Source files are in `src/`; the build script generates the task pages and bundles in `dist/`.
