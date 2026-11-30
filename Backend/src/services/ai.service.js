
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

async function invokeGeminiAi() {
    try {
        const response = await ai.models.generateContent({
            mo+del: "gemini-3.5-flash-lite",
            contents: "Hello Gemini! Explain what an interview is."
        });

        console.log(response.text);

    } catch (error) {
        console.log("Gemini API Error:", error.message);
    }
}

module.exports = invokeGeminiAi;
