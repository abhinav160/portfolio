import React from "react";
import Header from "./components/Header";
import LandingPage from "./components/LandingPage";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      {/* Landing Page: header without About Me */}
      <Header isLanding={true} />
      <LandingPage />

      {/* Other sections: header with About Me on right */}
      <Header isLanding={false} />
      <Education />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
