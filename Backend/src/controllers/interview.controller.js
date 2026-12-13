const { PDFParse } = require("pdf-parse")
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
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

async function getInterviewReportByIdController(req,res){
    const {interviewId} = req.params;
    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if(!interviewReport) {
        return res.status(404).json({
message: "interview report not found"
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully",
        interviewReport
    })
}


// ab sari reports chaiye



async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully",
        interviewReports
    })
}



async function generateResumePdfController(req, res) {
    const report = await interviewReportModel.findOne({ _id: req.params.interviewId, user: req.user.id })
    if (!report) {
        return res.status(404).json({ message: "interview report not found" })
    }
    const { resume, selfDescription, jobDescription } = report
    const pdf = await generateResumePdf({ resume, selfDescription, jobDescription })
    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=resume.pdf"
    })
    res.send(Buffer.from(pdf))
}

module.exports = {generateResumePdfController, generateInterViewReportController,getInterviewReportByIdController, getAllInterviewReportsController}