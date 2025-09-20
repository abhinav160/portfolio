import React from "react";
import profilePic from "../assets/profile.jpeg"; // Keep your profile picture

const LandingPage = () => {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row items-center justify-center h-screen px-6 md:px-20 pt-20 bg-gray-50"
    >
      {/* Left: Name & About Me */}
      <div className="md:w-1/2 flex flex-col justify-center text-center md:text-left space-y-4 animate-fadeIn">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
          Abhinav
        </h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Motivated Master's in Computer Applications student specializing in cybersecurity, with proven experience in encryption tools and a fundamental understanding of machine learning and prompt engineering. Seeking an opportunity to contribute to innovative and secure applications.
        </p>
      </div>

      {/* Right: Profile Picture */}
      <div className="md:w-1/2 flex justify-center mt-8 md:mt-0 animate-fadeIn">
        <img
          src={profilePic}
          alt="Abhinav "
          className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-lg object-cover"
        />
      </div>
    </section>
  );
};

export default LandingPage;
