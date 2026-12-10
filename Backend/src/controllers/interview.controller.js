const { PDFParse } = require("pdf-parse")
const generateInterviewReport = require("../services/ai.service")
const interviewReportModel = require("../models/interview report.model")


async function generateInterViewReportController(req,res) {
const resumeFile = req.file
const parser = new PDFParse({ data: req.file.buffer })
const resumeData = await parser.getText()
const resumeContent = resumeData.text;
const {jobDescription,selfDescription } = req.body

const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent,
    selfDescription,
    jobDescription
})
const interviewReport = await interviewReportModel.create({
    user: req.user.id,
    resume: resumeContent,
    selfDescription,
    jobDescription,
    ...interviewReportByAi 
})
res.status(201).json({
    message: "Interview report generated successfully",
    interviewReport
})
}

module.exports = {generateInterViewReportController}
