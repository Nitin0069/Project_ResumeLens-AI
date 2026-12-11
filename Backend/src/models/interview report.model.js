const mongoose = require("mongoose")

/**
 * job descreptiom schema
 * resume text
 * Self descreption
 * 
 * matchScore: Number
 * 
 * Ai dega
 * Technical question:  
 *            [{
 * question : "",
 * answer: "",
 * intention for asking this questiom 
 *           }]
 * 
 * Behaviora; question: 
 *         [{
 * question: "",
 * intention: "",
 * answer: " ",
 *         }]
 * 
 * Skill gaps: 
 * [{
 *       skill: "",
 *       severity (skills kitne din me sikh sakte ho
 *        enum: ["low , medium, high"]     
 * )}]
 * preparation plan : [{
 * day: Number,
 * focus: String
 * task: String
 * }]
 */

const technicalQuestionSchema = new mongoose.Schema(
    {
        question: {
            type: String,
            required: [true, "Technical question is required"]
        },
        intention: {
            type: String,
            required: [true, "Question intention is required"]
        },
        answer: {
            type: String,
            required: [true, "Answer is required"]
        }
    },
    { _id: false }
);

const behavioralQuestionSchema = new mongoose.Schema(
    {
        question: {
            type: String,
            required: [true, "Behavioral question is required"]
        },
        intention: {
            type: String,
            required: [true, "Question intention is required"]
        },
        answer: {
            type: String,
            required: [true, "Answer is required"]
        }
    },
    { _id: false }
);

const skillGapSchema = new mongoose.Schema(
    {
        skill: {
            type: String,
            required: [true, "Skill is required"]
        },
        severity: {
            type: String,
            enum: ["low", "medium", "high"],
            required: [true, "Severity is required"]
        }
    },
    { _id: false }
);

const preparationPlanSchema = new mongoose.Schema(
    {
        day: {
            type: Number,
            required: [true, "Day is required"]
        },
        focus: {
            type: String,
            required: [true, "Focus is required"]
        },
        tasks: {
            type: [String],
            required: [true, "Task is required"]
        }
    },
    { _id: false }
);

const interviewReportSchema = new mongoose.Schema(
    {
        jobDescription: {
            type: String,
            required: [true, "Job description is required"]
        },

        resume: {
            type: String
        },

        selfDescription: {
            type: String
        },

        matchScore: {
            type: Number,
            min: 0,
            max: 100
        },

        technicalQuestions: {
            type: [technicalQuestionSchema],
            default: []
        },

        behavioralQuestions: {
            type: [behavioralQuestionSchema],
            default: []
        },

        skillGaps: {
            type: [skillGapSchema],
            default: []
        },

        preparationPlan: {
            type: [preparationPlanSchema],
            default: []
        },
            user: {
type: mongoose.Schema.Types.ObjectId,
ref: "user"
            },
      title: { String,
        required: [true, "Job title is required "]

      }      
    },

    {
        timestamps: true
    },

    
);

const interviewReportModel = mongoose.model(
    "InterviewReport",
    interviewReportSchema
);

module.exports = interviewReportModel;


    