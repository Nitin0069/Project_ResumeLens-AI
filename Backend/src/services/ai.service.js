const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const interviewReportSchema = z.object({
  matchScore: z.number().describe("Score from 0 to 100 for how well the candidate matches the job"),

  technicalQuestions: z.array(z.object({
    question: z.string().describe("A technical question that can be asked in the interview"),
    intention: z.string().describe("Why the interviewer asks this question"),
    answer: z.string().describe("How to answer: points to cover and approach"),
  })),

  behavioralQuestions: z.array(z.object({
    question: z.string().describe("A behavioral question that can be asked in the interview"),
    intention: z.string().describe("Why the interviewer asks this question"),
    answer: z.string().describe("How to answer: points to cover and approach"),
  })),

  skillGaps: z.array(z.object({
    skill: z.string().describe("A skill the candidate is lacking"),
    severity: z.enum(["low", "medium", "high"]).describe("Severity of the gap"),
  })),

  preparationPlan: z.array(z.object({
    day: z.number().describe("Day number, starting from 1"),
    focus: z.string().describe("Main focus of this day"),
    tasks: z.array(z.string()).describe("Tasks to do on this day"),

  })),
  title: z.string().describe("The title of the job for which the interview report is generated")
});

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  const prompt = `
You are an expert technical interviewer.
Analyse the candidate's resume, self description and the job description.
Generate the report strictly according to the provided JSON schema.

Resume:
${resume}
 
Self Description:
${selfDescription}

Job Description:
${jobDescription}
`;

  const jsonSchema = z.toJSONSchema(interviewReportSchema);

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: jsonSchema,
    },
  });

  return interviewReportSchema.parse(JSON.parse(response.text));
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