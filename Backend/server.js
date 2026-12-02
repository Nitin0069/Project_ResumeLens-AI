require("dotenv").config()
const app = require("./src/app")
const connectDb = require("./src/config/database")
const invokeGeminiAi = require("./src/services/ai.service")
const generateInterviewReport = require("./src/services/ai.service")
const {resume,selfDescription,jobDescription} = require("./src/services/temp")

connectDb()

generateInterviewReport({resume,selfDescription,jobDescription})
app.listen(process.env.PORT, () => {
    console.log("server sucessfully run on 3003", )
})