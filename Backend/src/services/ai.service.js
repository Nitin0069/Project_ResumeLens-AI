const { GoogleGenAI } = require("@google/genai");
const {z} = require("zod")
const {zodToJsonSchema} =  require("zod-to-json-schema")


const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});
/*
async function invokeGeminiAi() {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: "Hello Gemini! Explain what an interview is."
        });

        console.log(response.text);
}
        */

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate profile match and score it from 0 to 100"),
    
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The  technical question can be asked in interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this  question, what points to cover, what approach to take etc")
    })).describe("technical question that can be asked in the interview along behavioral question"),

     behavioralQuestions: z.array(
        z.object({
            question: z.string().describe("The technical question can be asked in interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this  question, what points to cover, what approach to take etc")
})).describe("behavioral question that can be asked in the interview along technical question"),
     
skillGap: z.array(
    z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum([ "low","medium","high" ]).describe("severity of skill gap")
    })).describe("List of skill gap in the candidate's profile along with their severity"),

    preparationPlan: z.array(
        z.object({
            day: z.number().describe("The day number in the preparation plan start from this what to prepara and study on day 1 2 3 etc "),
            focus: z.string().describe("the main focus of this day in the preparation plan what to do on that particular day"),
           tasks: z.array(z.string()).describe("A day wise plam for the candidate to follow in order  ")
 })).describe("A day wise preparation plan for the candidate to follow in order"),


})
 

async function generateInterviewReport({resume, selfDescription,jobDescription} ) {

const prompt = `
You are an expert technical interviewer.

Analyse the candidate's resume and job description.

Generate the report strictly according to the provided JSON schema.
Do not add extra fields or change field names.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}
`;

const response = await ai.models.generateContent({
 model: "gemini-3.5-flash-lite",
            contents: prompt ,
            config: {
       responseMimeType: "application/json",
       responseJsonSchema: zodToJsonSchema(interviewReportSchema)
            }
        })
        console.log(JSON.parse(response.text))
}
 
module.exports = generateInterviewReport;








/*

const intervieweportSchema = z.object({
technicalQuestions: z.array(z.object({
question: z.string().describe("technical question"),
intention: z.string().describe("intention "),
answer: z.string().describe("answer")
})),
behavioralQuestion: z.array(z.object({
question: z.string().description()
}))
})
async function generateInterviewReport({resume,selfDesreption, jobDescreption}) {

}

*/