require("dotenv").config()
const app = require("./src/app")
const connectDb = require("./src/config/database")
const invokeGeminiAi = require("./src/services/ai.service")

connectDb()


app.listen(process.env.PORT, () => {
    console.log("server sucessfully run on 3003", )
})