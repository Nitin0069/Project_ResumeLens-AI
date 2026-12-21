const express =  require("express")
const authRoutes = require("./routes/auth.routes")
const cookieParser = require("cookie-parser")
const app = express();
const cors = require("cors")
const interviewRouter = require("./routes/interview.routes")

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: ["http://localhost:5173", "https://resumelens-ai-blush.vercel.app"] ,
    credentials: true
}))

app.use("/api/auth" , authRoutes)
app.use("/api/interview" , interviewRouter )
app.use((err, req, res, next) => {
    console.log(err)
    res.status(err.status || 500).json({ message: err.message })
})
module.exports = app