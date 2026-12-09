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


module.exports = interviewRouter 