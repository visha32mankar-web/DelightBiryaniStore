
const Feedback = require("../models/Feedback");


//submit feebcak

const submitFeedback = async (req, res) => {
    try {
        const {
            overallExperience,
            tasteQuality,
            deliveryOnTime,
            comments,
            wouldOrderAgain,
        } = req.body;

        // Validate required fields
        if (
            !overallExperience ||
            !tasteQuality ||
            !deliveryOnTime ||
            !wouldOrderAgain
        ) {
            return res.status(400).json({
                success: false,
                message: "Please complete all required feedback fields.",
            });
        }

        //create new feedback
        const feedback = await Feedback.create({
            customerName: req.user?.name || "Customer",
            overallExperience,
            tasteQuality,
            deliveryOnTime,
            comments,
            wouldOrderAgain,
        });

        res.status(201).json({
            success: true,
            message: "Thank you! Your feedback has been submitted successfully.",
            feedback,
        });
    } catch (error) {
        console.log("Feedback submission error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to submit feedback",
        });
    }
};

//get all users or customers reviews
const getFeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: feedbacks.length,
            feedbacks,
        });
    } catch (error) {
        console.log("Fetch feedback error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch customer reviews.",
        });
    }
};


//get feedback STATISTICS
const getFeedbackStats = async (req, res) => {
  try {
    const stats = await Feedback.aggregate([
      {
        $group: {
          _id: null,
          totalReviews: { $sum: 1 },
          averageRating: { $avg: "$overallExperience" },
          fiveStarReviews: {
            $sum: {
              $cond: [
                { $eq: ["$overallExperience", 5] },
                1,
                0,
              ],
            },
          },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats: stats[0] || {
        totalReviews: 0,
        averageRating: 0,
        fiveStarReviews: 0,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch feedback statistics.",
    });
  }
};


module.exports = {
  submitFeedback,
  getFeedbacks,
  getFeedbackStats,
};
