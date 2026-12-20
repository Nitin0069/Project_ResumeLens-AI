# Resume Lens AI 🚀

Resume Lens AI is an AI-powered platform that helps candidates prepare for job interviews. It analyzes your resume against a job description and generates a personalized preparation report using Google's Gemini AI.

Upload your resume, add a job description, and get insights into your skills, gaps, and interview preparation.

## ✨ Features

- **Resume Analysis:** Compare your resume with a job description.
- **Match Score:** Get an AI-generated resume match score.
- **Technical Questions:** Practice role-specific technical questions.
- **Behavioral Questions:** Prepare for common behavioral interviews.
- **Skill Gap Analysis:** Identify skills you need to improve.
- **Preparation Plan:** Get a personalized interview preparation roadmap.
- **Resume PDF:** Generate an ATS-friendly resume.
- **Report History:** Access your previously generated reports.
- **Authentication:** Secure login and registration.

## 🛠️ Tech Stack

**Frontend:** React.js, Vite, JavaScript, Axios, React Router, SCSS

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Multer

**AI & Tools:** Google Gemini API, pdf-parse, Puppeteer, Zod

## ⚙️ How It Works

1. Sign up or log in.
2. Upload your resume in PDF format.
3. Enter the job description and your self-description.
4. The backend extracts text from your resume.
5. Gemini AI analyzes your profile and generates a personalized report.
6. The report is validated and saved in MongoDB.
7. View your report, prepare for interviews, and download your tailored resume PDF.

## 🏗️ Application Architecture

```text
User
  |
React Frontend
  |
Axios
  |
Express Backend
  |
  +---- Authentication (JWT)
  |
  +---- Resume Parser (PDF)
  |
  +---- Gemini AI Service
  |          |
  |      Zod Validation
  |
  +---- MongoDB
  |
  +---- Puppeteer (PDF Generation)
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Google AI Studio API key

### 1. Clone the repository

```bash
git clone https://github.com/Nitin0069/Project_ResumeLens-AI.git
cd Project_ResumeLens-AI
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` folder:

```env
PORT=3003
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Sta=
**Nitin Rana**

[GitHub Profile](https://github.com/Nitin0069)

---

*Built with React, Node.js, and Gemini AI.*