# Project Overview

This Project is a Single Page Application (SPA) built with React and Vite. This application allows users to view, search, and add portfolio projects dynamically. It demonstrates modern React development practices including reusable component architecture, state management, event handling, prop passing, and unit testing.

The platform is designed with scalability, maintainability, and usability in mind, following professional frontend engineering standards.

# Features:

Core Functionality

- Display a list of portfolio projects
- Search projects dynamically by title
- Add new projects using a controlled form
- Real-time UI updates without page refresh
- Component-based architecture for modular development
- Also has a delete button for any unwanted projects

# Technical Features:

- React functional components
- useState hook for state management
- Controlled form inputs
- Dynamic rendering using props
- Event-driven user interaction
- Modular component hierarchy
- Fully tested using Jest and React Testing Library
- Built with Vite for fast development and optimized builds

# Project Structure:

project-showcase/
│
├── src/
│ ├── components/
│ │ ├── Header.jsx
│ │ ├── SearchBar.jsx
│ │ ├── ProjectList.jsx
│ │ ├── ProjectCard.jsx
│ │ └── AddProjectForm.jsx
│ │
│ ├── tests/
│ │ ├── Header.test.jsx
│ │ ├── SearchBar.test.jsx
│ │ ├── ProjectList.test.jsx
│ │ ├── ProjectCard.test.jsx
│ │ └── AddProjectForm.test.jsx
│ │
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
│
├── package.json
└── README.md
Component Hierarchy
App
│
├── Header
│
├── SearchBar
│
├── AddProjectForm
│
└── ProjectList
└── ProjectCard

Each component has a clear responsibility and is reusable.

• App manages global state
• SearchBar handles filtering input
• AddProjectForm handles project creation
• ProjectList renders filtered projects
• ProjectCard displays individual project details

This demonstrates a proper hierarchical component structure.

# State Management:

State is managed using the React useState hook inside the App component.

State variables include:

• projects → stores all project data
• searchTerm → stores the current search query

Example:

const [projects, setProjects] = useState(initialProjects);
const [searchTerm, setSearchTerm] = useState("");

State is updated dynamically when:

• A new project is added
• The search input changes

This ensures efficient and reactive UI updates.

# Props Usage:

Props are used to pass data and functions between components.

Examples:

SearchBar receives:

<SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

ProjectList receives:

<ProjectList projects={filteredProjects} />

AddProjectForm receives:

<AddProjectForm projects={projects} setProjects={setProjects} />

This enables clear data flow and component communication.

# Event Handling:

Event handling enables dynamic user interaction.

Examples include:

• onChange → updates search input
• onSubmit → adds a new project
• onClick → handles button interactions

Example:

const handleSubmit = (e) => {
e.preventDefault();
setProjects([...projects, newProject]);
};

This ensures responsive and intuitive user interaction.

# Filtering Logic:

Filtering Logic

Projects are filtered dynamically using the search term.

Example:

const filteredProjects = projects.filter(project =>
project.title.toLowerCase().includes(searchTerm.toLowerCase())
);

This allows real-time search functionality.

# Testing:

Testing

This project uses:

• Jest
• React Testing Library

Test coverage includes:

• Component rendering
• User interaction
• Form submission
• State updates
• Prop handling
This ensures application reliability and correctness.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
