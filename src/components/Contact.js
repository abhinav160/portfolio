import React, { useState } from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted! (Demo only)");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="min-h-screen bg-gray-50 px-6 md:px-20 py-20">
      <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center md:text-left">
        Contact Me
      </h2>

      <div className="flex flex-col md:flex-row justify-between gap-8">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 bg-white/40 backdrop-blur-lg border border-white/40 rounded-xl p-6 shadow-md flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            Send Message
          </button>
        </form>

        {/* Social Links with Icons */}
        <div className="flex-1 flex flex-col justify-center items-center gap-6">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Connect with me</h3>
          <div className="flex gap-6 text-4xl">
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
      </div>
    </section>
  );
};

export default Contact;
