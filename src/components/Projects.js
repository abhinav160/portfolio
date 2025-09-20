import React, { useState } from "react";
import "./Projects.css"; // for animations

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [activeTech, setActiveTech] = useState(null);

  const projects = [
    {
      name: "Secure File Transfer",
      tech: [
        { name: "Flask", description: "Flask is a Python micro-framework for backend web development." },
        { name: "Python", description: "Python programming language used for backend logic and encryption." },
        { name: "SQLite", description: "SQLite is a lightweight database for storing user and file data." },
        { name: "HTML", description: "HTML is used for structuring frontend pages." },
        { name: "CSS", description: "CSS is used to style the pages and layouts." },
      ],
      description: "Developed a web-based application to securely encrypt and decrypt files using Fernet encryption. Built user authentication with login and registration pages. Styled pages with responsive layouts for a seamless user experience.",
    },
    {
      name: "Product Demand Predictor",
      tech: [
        { name: "Python", description: "Python used for data processing and machine learning." },
        { name: "Scikit-learn", description: "Library for building regression models and predictions." },
        { name: "Pandas", description: "Used for data manipulation and preprocessing." },
        { name: "NumPy", description: "Numerical computing and array processing." },
        { name: "Matplotlib", description: "Data visualization library." },
        { name: "Seaborn", description: "Advanced data visualization for trends." },
      ],
      description: "Built a machine learning model to predict product demand based on historical sales data and market trends. Implemented regression algorithms and pre-processed data for model training. Visualized trends using Matplotlib and Seaborn.",
    },
  ];

  return (
    <section id="projects" className="min-h-screen bg-gray-50 px-6 md:px-20 py-20">
      <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center md:text-left">
        Projects
      </h2>

      <div className="flex flex-col md:flex-row md:flex-wrap justify-center gap-8">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="flex-1 max-w-md bg-white rounded-lg shadow-md p-6 cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
            onClick={() =>
              setActiveProject(activeProject === project.name ? null : project.name)
            }
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">{project.name}</h3>

            <ul className="space-y-2">
              {project.tech.map((t, tIdx) => (
                <li
                  key={tIdx}
                  className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 p-2 rounded transition-colors cursor-pointer relative"
                  onClick={(e) => {
                    e.stopPropagation(); // prevent triggering project click
                    setActiveTech(activeTech === t.name ? null : t.name);
                  }}
                >
                  {t.name}
                  {activeTech === t.name && (
                    <div className="mt-2 p-4 bg-white/40 backdrop-blur-lg border border-white/40 rounded-xl text-gray-800 text-sm shadow-md transition-all duration-300 ease-out transform scale-95 opacity-0 animate-fade-in-up">
                      {t.description}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {activeProject === project.name && (
              <div className="mt-4 p-4 bg-white/40 backdrop-blur-lg border border-white/40 rounded-xl text-gray-800 text-sm shadow-md transition-all duration-300 ease-out transform scale-95 opacity-0 animate-fade-in-up">
                {project.description}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
