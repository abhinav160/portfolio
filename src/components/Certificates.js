import React, { useState } from "react";
import "./Certificates.css"; // fade-in animation

const Certificates = () => {
  const [activeCert, setActiveCert] = useState(null);

  const certificates = [
    {
      name: "Core Network Security",
      details: "Completed a foundational course on network security covering protocols, firewalls, and threat prevention.",
    },
    {
      name: "Cisco Networking Foundations",
      details: "Learned basic networking concepts including IP addressing, routing, and network troubleshooting.",
    },
    {
      name: "The Basics of Scrum - 2025",
      details: "Gained understanding of Agile methodology and Scrum framework for project management.",
    },
    {
      name: "An Introduction to OWASP Top 10 Vulnerabilities",
      details: "Studied the top web application vulnerabilities and how to mitigate them.",
    },
    {
      name: "Generative AI Overview for Project Managers - 2025",
      details: "Learned about generative AI models, their applications, and project management considerations.",
    },
    {
      name: "Cisco Introduction to Cybersecurity",
      details: "Completed Cisco’s foundational course covering cybersecurity basics, threats, and protection techniques.",
    },
  ];

  return (
    <section id="certificates" className="min-h-screen bg-gray-50 px-6 md:px-20 py-20">
      <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center md:text-left">
        Certificates
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {certificates.map((cert, idx) => (
          <div
            key={idx}
            className="w-full sm:w-1/2 lg:w-1/4 bg-white rounded-lg shadow-md p-6 cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-lg"
            onClick={() =>
              setActiveCert(activeCert === cert.name ? null : cert.name)
            }
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">{cert.name}</h3>

            {activeCert === cert.name && (
              <div className="mt-4 p-4 bg-white/40 backdrop-blur-lg border border-white/40 rounded-xl text-gray-800 text-sm shadow-md transition-all duration-300 ease-out transform scale-95 opacity-0 animate-fade-in-up">
                {cert.details}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
