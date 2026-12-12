import {getAllInterviewReports,generateInterviewReport,getInterviewReportById} from "../services/interview.api"
import { useContext } from "react"
import { InterviewContext } from "../../../interview.context"
import { jobDescription, selfDescription } from "../../../../../Backend/src/services/temp"

export const useInterview = () => {
const context = useContext(InterviewContext)
if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider")
}
const {loading, setLoading, report, setReport , reports, setReports} = context

const generateReport = async ({jobDescription, selfDescription, resumeFile}) => {
    setLoading(true)
    try {
        const response = await generateInterviewReport({jobDescription, selfDescription, resumeFile})
        setReport(response.interviewReport)
    }  catch(error) {
        console.log(error)
    } finally {
        setLoading(false)
    }
    return response.interviewReport
}

const getReportById = async (interviewId) => {
    setLoading(true)
        let response = null

    try {
        const response = await getInterviewReportById(interviewId)
        setReport(response.interviewReport)
    } catch (error) {
        console.log(error)
    } finally {
        setLoading(false)
    }
        return response.interviewReports

}

const getReports = async () => {
    setLoading(true)
        let response = null

    try {
        const response = await getAllInterviewReports()
        setReports(response.interviewReports)
    } catch (error) {
        console.log(error)
    } finally {
        setLoading(false)
    }
    return response.interviewReports
}

return {loading, report, generateReport, getReportById, getRepoers}
} 