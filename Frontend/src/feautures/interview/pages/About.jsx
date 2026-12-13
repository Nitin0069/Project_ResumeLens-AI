import { useState } from "react";
import "../style/about.scss";

const About = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="about-btn" onClick={() => setOpen(true)}>
        About
      </button>

      {open && (
        <div className="about-overlay" onClick={() => setOpen(false)}>
          <div className="about-card" onClick={(e) => e.stopPropagation()}>
            <h2>About Me</h2>
            <p>Hi, I am <strong>Nitin</strong>. I made this project.</p>
            <p>
              <strong>ResumeLens AI</strong> helps you prepare for interviews. Upload your
              resume and a job description to get your match score, interview
              questions, skill gaps, a preparation plan and a tailored resume.
            </p>
            <p><strong>Built with:</strong> React, Node.js, Express, MongoDB and Gemini AI.</p>
            <a href="https://github.com/Nitin0069" target="_blank" rel="noreferrer">
              My GitHub
            </a>
            <button type="button" className="about-close" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default About;