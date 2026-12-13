const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const interviewRouter = express.Router()
const upload = require("../middlewares/file.middleware")


/**
 * @route POST  /api/interview/
 * @description generate new interview report on the basic of user self descreption resume, pdf and job descreption
 * @access private
 */

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"),  interviewController.generateInterViewReportController)

// agar hme koi specific report chaiye vo bhi mil jaye get report by id se

interviewRouter.get("/reports/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)


interviewRouter.get("/",  authMiddleware.authUser, interviewController.getAllInterviewReportsController)

interviewRouter.get("/resume/:interviewId", authMiddleware.authUser, interviewController.generateResumePdfController)

module.exports = interviewRouter