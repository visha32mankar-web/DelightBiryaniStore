
const express = require("express");

const router = express.Router();

const {
  submitFeedback,
  getFeedbacks,
  getFeedbackStats,
} = require("../controllers/feedbackController");


//submit feedback
router.post("/submit", submitFeedback);

//get users or customers review
router.get("/", getFeedbacks);

//get feedback statics
router.get("/stats", getFeedbackStats);
module.exports =  router;