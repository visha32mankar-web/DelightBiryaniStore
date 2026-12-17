
const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
    {
        customerName: {
            type: String,
            default: "Customer",
        },
        overallExperience: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        tasteQuality: {
            type: String,
            required: true,
        },
        deliveryOnTime: {
            type: String,
            required: true,
        },
        comments: {
            type: String,
            maxlength: 300,
            default: "",
        },
        wouldOrderAgain: {
            type: String,
            required: true,
            enum: ["Definitely", "Maybe", "No"],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Feedback", feedbackSchema);