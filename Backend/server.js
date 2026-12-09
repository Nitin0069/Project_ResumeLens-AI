require("dotenv").config();
const app = require("./src/app");
const connectDb = require("./src/config/database");
const generateInterviewReport = require("./src/services/ai.service");
const { resume, selfDescription, jobDescription } = require("./src/services/temp");

connectDb();



app.listen(process.env.PORT, () => {
  console.log("server successfully run on", process.env.PORT);
});