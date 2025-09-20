import React from "react";
import { Link } from "react-scroll";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Header = ({ isLanding }) => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-md z-50 animate-fadeIn">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {isLanding ? (
          <div className="text-xl font-bold">My Portfolio</div>
        ) : (
          <div className="flex justify-between w-full items-center">
            {/* Navigation Links */}
            <div className="flex gap-6">
              {["home", "education", "skills", "projects", "certificates", "contact"].map((section) => (
                <Link
                  key={section}
                  to={section}
                  smooth={true}
                  duration={800}
                  className="cursor-pointer hover:text-blue-600 transition-colors"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </Link>
              ))}
            </div>

            {/* Social Icons on the right */}
            <div className="flex gap-4 text-2xl">
              <a
                href="https://www.linkedin.com/in/abhinav-a2a871236/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:text-blue-900 transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/abhinav160"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-800 hover:text-gray-900 transition-colors"
              >
                <FaGithub />
              </a>
              <a
                href="mailto:abhinavkishore44@gmail.com"
                className="text-red-600 hover:text-red-800 transition-colors"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
