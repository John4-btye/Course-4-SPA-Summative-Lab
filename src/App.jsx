import { useState } from 'react'
import Header from './components/Header'
import AddProjectForm from './components/AddProjectForm'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'


function App() {
  // Main project state is stored here in App, and passed down to components as needed

  // Make sure to link existing github projects for better presentation
  const [projects, setProjects] = useState([
    {
      id: 1, 
      title: 'HTML Travel Blog',
      description: 'This is a travel blog built with HTML and CSS. It features a clean design, responsive layout, and showcases various travel destinations with images and descriptions.',
      githubUrl:'https://github.com/John4-btye/html-travel-blog-lab'
    }, 
    {
      id: 2,
      title: 'JavaScript Calculator',
      description: 'This is a JavaScript calculator built with HTML, CSS, and JavaScript. It features a responsive design, basic arithmetic operations, and a user-friendly interface.',
      githubUrl:'https://github.com/John4-btye/Lab-8-JavaScript-Calculator'
    },
    {
      id: 3,
      title: 'Hogwild React Vite App',
      description: 'This is a React application built with Vite. This app allows users to showcase their pigs and their unique personalities. It features a responsive design, dynamic rendering of pig cards, and a user-friendly interface.',
      githubUrl:'https://github.com/John4-btye/react-hogwild-vite'
    },
  ]);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Adding delete functionality to App
  const handleDeleteProject = (id) => {
    setProjects((prevProjects) => 
      prevProjects.filter((project) => project.id !== id)
    );
  };

  return (
    <div className="app-container">
      <Header />
      <AddProjectForm projects={projects} setProjects={setProjects} />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ProjectList projects={projects} searchQuery={searchQuery} onDelete={handleDeleteProject} /> {/* Pass delete handler to ProjectList */ }
    </div>
  );
}

export default App;
