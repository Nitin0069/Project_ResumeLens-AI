const pdfParse = require("pdf-parse")
const generateInterviewReport = require("../services/ai.service")


async function generateInterViewReportController(req,res) {
const resumeFile = req.file
const resumeContent = pdfParse(req.file.buffer)
const {jobDescription,selfDescription } = req.body

const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent,
    selfDescription,
    jobDescription
})
const interview
}

module.exports = {generateInterViewReportController}