import React from "react";

const Education = () => {
  const degrees = [
    {
      degree: "Master of Computer Applications (MCA)",
      specialization: "Specialization in Cyber Security",
      institution: "UPES Dehradun",
      year: "Expected 2026",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Galgotias University",
      year: "2021 - 2024",
    },
  ];

  return (
    <section
      id="education"
      className="min-h-screen bg-gray-50 flex flex-col justify-center px-6 md:px-20 py-20"
    >
      <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center md:text-left animate-fadeIn">
        Education
      </h2>

      <div className="flex flex-col space-y-6">
        {degrees.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 animate-fadeInUp"
          >
            <h3 className="text-2xl font-semibold text-gray-800">{item.degree}</h3>
            {item.specialization && (
              <p className="text-gray-700">{item.specialization}</p>
            )}
            <p className="text-gray-600 mt-1">{item.institution}</p>
            <p className="text-gray-500">{item.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
