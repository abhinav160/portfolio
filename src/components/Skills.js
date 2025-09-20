import React, { useState } from "react";
import "./Skills.css"; // make sure to include this for animations

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  const categories = [
    {
      name: "Programming & AI/ML",
      skills: [
        { name: "Python (Basic)", description: "Basic Python programming for AI/ML projects." },
        { name: "Java", description: "Core Java programming and OOP concepts." },
        { name: "Scikit-learn", description: "Used for machine learning model building." },
        { name: "Pandas, NumPy", description: "Libraries for data manipulation and processing." },
        { name: "Matplotlib, Seaborn", description: "Libraries for data visualization." },
      ],
    },
    {
      name: "Cybersecurity",
      skills: [
        { name: "Encryption Techniques (Fernet, AES)", description: "Methods to encrypt and secure files." },
        { name: "Threat Modeling", description: "Analyzing system vulnerabilities and threats." },
        { name: "OWASP Top 10 for LLMs", description: "Security knowledge for AI/ML applications." },
        { name: "Wireshark, Metasploit, Burp Suite", description: "Tools for network and web security." },
        { name: "Nessus, Hydra, John the Ripper", description: "Penetration testing tools." },
      ],
    },
    {
      name: "AI & Prompt Engineering",
      skills: [
        { name: "OpenAI GPT", description: "Familiarity with OpenAI GPT models." },
        { name: "Google Gemini", description: "Experience with Google Gemini AI." },
        { name: "Claude", description: "Knowledge of Claude AI model." },
        { name: "Prompt Engineering", description: "Designing effective prompts for AI models." },
      ],
    },
    {
      name: "Web Development",
      skills: [
        { name: "Flask", description: "Backend development using Python." },
        { name: "HTML", description: "Frontend structure and markup." },
        { name: "CSS", description: "Styling and layout design." },
        { name: "SQLite", description: "Database management for web apps." },
      ],
    },
    {
      name: "Soft Skills",
      skills: [
        { name: "Communication", description: "Effective communication skills." },
        { name: "Teamwork", description: "Collaborating efficiently in teams." },
        { name: "Time Management", description: "Prioritizing and managing tasks." },
        { name: "Adaptability", description: "Ability to learn and adapt quickly." },
        { name: "Learning agility", description: "Quickly acquiring new skills and knowledge." },
      ],
    },
  ];

  const rows = [
    [categories[0], categories[1]], // Row 1
    [categories[2], categories[3]], // Row 2
    [categories[4]], // Row 3
  ];

  return (
    <section id="skills" className="min-h-screen bg-gray-50 px-6 md:px-20 py-20">
      <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center md:text-left">
        Skills
      </h2>

      {rows.map((row, rowIdx) => (
        <div
          key={rowIdx}
          className={`flex flex-col md:flex-row justify-center mb-6 space-y-6 md:space-y-0 md:space-x-12`}
        >
          {row.map((cat, idx) => (
            <div
              key={idx}
              className="flex-1 max-w-md bg-white rounded-lg shadow-md p-4 cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">{cat.name}</h3>
              <ul className="space-y-2">
                {cat.skills.map((skill, sIdx) => (
                  <li
                    key={sIdx}
                    className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 p-2 rounded transition-colors cursor-pointer relative"
                    onClick={() =>
                      setActiveSkill(activeSkill === skill.name ? null : skill.name)
                    }
                  >
                    {skill.name}

                    {/* Glassmorphic description box */}
                    {activeSkill === skill.name && (
                      <div className="mt-2 p-4 bg-white/40 backdrop-blur-lg border border-white/40 rounded-xl text-gray-800 text-sm shadow-md transition-all duration-300 ease-out transform scale-95 opacity-0 animate-fade-in-up">
                        {skill.description}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
};

export default Skills;
