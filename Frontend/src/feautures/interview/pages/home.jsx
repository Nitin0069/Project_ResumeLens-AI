
import React, { useState, useRef } from 'react';
import "../style/home.scss";
import { useInterview } from '../hooks/useInterview';
import { useNavigate } from 'react-router';

const Home = () => {

    const { loading, generateReport } = useInterview();

    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");

    const resumeInputRef = useRef(null);

    const navigate = useNavigate();

    const handleGenerateReport = async () => {

        try {
    const resumeFile = resumeInputRef.current.files[0];

 if (!resumeFile) {
  alert("Please upload your resume");
  return;
            }

 const data = await generateReport({ jobDescription, selfDescription, resumeFile
            });

            if (data?._id) {
                navigate(`/interview/${data._id}`);
            }

        } catch (error) {
            console.error("Error generating report:", error);
        }
    };

    return (
        <main className="home">
            <section className="interview-container">

          <div className="page-heading">
          <h1>Create Your Own Custom Interview Plan</h1>
            </div>

 <div className="interview-input-group">

  <div className="left">
      <label htmlFor="jobDescription">
         Target Job Description
          </label>

 <textarea
   onChange={(e) => setJobDescription(e.target.value)}
     name="jobDescription"
    id="jobDescription"
   placeholder="Paste your target job description here..."
                        />
     </div>

  <div className="right">

    <div className="input-group resume-group">
      <label>Resume</label>

   <label className="file-label" htmlFor="resume">
      <svg
              width="25"
                height="25"
               viewBox="0 0 24 24"
     fill="none"
    stroke="currentColor"
          strokeWidth="1.7"
 strokeLinecap="round"
               strokeLinejoin="round"
                                >
        <path d="M12 16V4" />
        <path d="m7 9 5-5 5 5" />
      <path d="M20 16.5v2A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-2" />
                                </svg>

   <span>Upload your resume</span>
   <small>PDF format only</small>
            </label>

                            <input
                                ref={resumeInputRef}
                                hidden
                                type="file"
                                name="resume"
                                id="resume"
                                accept=".pdf"
                            />
                        </div>

                        <div className="input-group description-group">
                            <label htmlFor="selfDescription">
                                Self Description
                            </label>

                            <textarea
                                onChange={(e) => setSelfDescription(e.target.value)}
                                name="selfDescription"
                                id="selfDescription"
                                placeholder="Tell us about your skills, experience, projects and strengths..."
                            />
                        </div>

                        <button
                            onClick={handleGenerateReport}
                            className="button primary-button"
                            disabled={loading}
                        >
                            {loading ? "Generating..." : "Generate Interview Report"}
                            <span>→</span>
                        </button>

                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
