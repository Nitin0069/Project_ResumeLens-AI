import "../style/home.scss";

const Home = () => {
  return (
    <main className="home">
      <section className="interview-container">

        <div className="page-heading">
          <h1>Create Your Own Custom Interview Plan</h1>
         
        </div>

        <div className="interview-input-group">

          <div className="left">
            <label htmlFor="jobDescription"> Target Job Description
            </label>

            <textarea
              name="jobDescription" id="jobDescription" placeholder="Paste your target job description here..."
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

              <input  hidden type="file" name="resume" id="resume" accept=".pdf"
              />
            </div>

            <div className="input-group description-group">
              <label htmlFor="selfDescription">
                Self Description
              </label>

              <textarea name="selfDescription" id="selfDescription" placeholder="Tell us about your skills, experience, projects and strengths..."
              />
            </div>

            <button className="button primary-button">
              Generate Interview Report
              <span>→</span>
            </button>

          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
