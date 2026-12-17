import React, { useState, useEffect } from "react";
import feedbackImg from "../../assets/images/feedbackImg.png";
import axios from "axios";

import {
  FaStar,
  FaHeart,
  FaPaperPlane,
  FaUsers,
  FaCheckCircle,
  FaQuoteLeft,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

// ================= OPTION BUTTON COMPONENT =================

const OptionButton = ({ name, value, emoji, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(name, value)}
      aria-pressed={selected}
      className={`px-3 py-2 rounded-lg border text-sm font-medium
        flex items-center justify-center gap-2 transition-all duration-300
        ${selected
          ? "border-[#990033] bg-pink-50 text-[#990033] shadow-sm"
          : "border-gray-200 bg-white text-gray-700 hover:border-[#990033] hover:bg-pink-50"
        }`}
    >
      {emoji && <span>{emoji}</span>}
      {value}
      {selected && <FaCheckCircle />}
    </button>
  );
};

// ================= MAIN FEEDBACK COMPONENT =================

const Feedback = () => {

  // INITIAL FORM DATA
  const initialData = {
    overallExperience: 0,
    tasteQuality: "",
    deliveryOnTime: "",
    comments: "",
    wouldOrderAgain: "",
  };

const [loading, setLoading] = useState(false);
const [customerReviews, setCustomerReviews] = useState([]);
const [error, setError] = useState("");

  // STATES
  const [formData, setFormData] = useState(initialData);
  const [hoverRating, setHoverRating] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeReview, setActiveReview] = useState(0);

  // STAR RATINGS
  const ratings = [
    { value: 1, label: "Poor" },
    { value: 2, label: "Average" },
    { value: 3, label: "Good" },
    { value: 4, label: "Very Good" },
    { value: 5, label: "Excellent" },
  ];

  const fetchCustomerReviews = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/feedback"
      );

      if (response.data.success) {
        setCustomerReviews(response.data.feedbacks || []);
        setActiveReview(0);
        setError("");
      }
    } catch (err) {
      console.error("Error fetching reviews:", err);
      setError("Unable to load customer reviews.");
    }
  };

  // UPDATE FORM
  const updateField = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT FEEDBACK
  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "overallExperience",
      "tasteQuality",
      "deliveryOnTime",
      "wouldOrderAgain",
    ];

    const incomplete = requiredFields.some(
      (field) => !formData[field]
    );

    if (incomplete) {
      alert("Please complete all required feedback questions.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/feedback/submit",
        formData
      );

      if (response.data.success) {
        setShowSuccess(true);
        setFormData(initialData);
        setHoverRating(0);

        // Refresh customer reviews after submission
        await fetchCustomerReviews();
      }
    } catch (error) {
      console.error("Feedback submission error:", error);

      alert(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomerReviews();
  }, []);
  // CUSTOMER REVIEWS
  // const customerReviews = [
  //   {
  //     name: "Priya Sharma",
  //     location: "Pune",
  //     rating: 5,
  //     date: "Recently",
  //     review:
  //       "Amazing biryani! The taste, spices and aroma were perfect. I loved every bite!",
  //     emoji: "👩",
  //   },
  //   {
  //     name: "Rahul Patil",
  //     location: "Mumbai",
  //     rating: 5,
  //     date: "2 days ago",
  //     review:
  //       "Delicious food and excellent service. The biryani was fresh and delivered on time.",
  //     emoji: "👨",
  //   },
  //   {
  //     name: "Sneha Kulkarni",
  //     location: "Pune",
  //     rating: 4,
  //     date: "3 days ago",
  //     review:
  //       "Really tasty biryani with good quality ingredients. Would definitely order again!",
  //     emoji: "👩",
  //   },
  //   {
  //     name: "Amit Deshmukh",
  //     location: "Nashik",
  //     rating: 5,
  //     date: "Last week",
  //     review:
  //       "One of the best biryanis I have tried. Great quantity, flavour and packaging!",
  //     emoji: "👨",
  //   },
  // ];

  // NEXT REVIEW
  const nextReview = () => {
    if (customerReviews.length === 0) return;

    setActiveReview(
      (prev) => (prev + 1) % customerReviews.length
    );
  };

  // PREVIOUS REVIEW
  const previousReview = () => {
    if (customerReviews.length === 0) return;

    setActiveReview(
      (prev) =>
        (prev - 1 + customerReviews.length) % customerReviews.length
    );
  };

  return (
    <section className="bg-[#fffaf5] min-h-screen pb-12">
      {/* ================= HERO SECTION ================= */}

      <div
        className="relative min-h-[200px] md:min-h-[240px]
        flex items-center justify-center text-white"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(65,0,20,.88), rgba(65,0,20,.45)), url(${feedbackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center px-5 py-8">
          <h1 className="text-3xl md:text-5xl font-extrabold italic">
            Customer Feedback

            <FaHeart className="inline-block text-yellow-400 text-2xl ml-3" />
          </h1>

          <p className="mt-3 text-base md:text-xl">
            Your Experience Matters to Us ❤️
          </p>

          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded-full" />
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="max-w-[1500px] mx-auto px-4 md:px-8 -mt-5 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.8fr] gap-5 items-start">

          {/* ================= FEEDBACK FORM ================= */}
          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-5 border border-gray-100">

            {/* FEEDBACK HEADER */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-pink-100 text-[#990033]
                flex items-center justify-center text-lg flex-shrink-0">

                <FaQuoteLeft />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#990033]">
                  Share Your Experience
                </h2>

                <p className="text-xs md:text-sm text-gray-500">
                  Help us serve you better with your valuable feedback.
                </p>
              </div>
            </div>

            {/* ================= FEEDBACK FORM ================= */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Q1 OVERALL EXPERIENCE */}
              <div>
                <label className="block font-bold text-gray-800 text-sm mb-2">
                  1. How would you rate your overall experience?
                </label>

                <div className="flex flex-wrap items-center gap-3">

                  <div className="flex gap-2">

                    {ratings.map((rating) => (

                      <button
                        key={rating.value}
                        type="button"
                        onMouseEnter={() => setHoverRating(rating.value)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() =>
                          updateField("overallExperience", rating.value)
                        }
                        className="text-2xl hover:scale-125 transition duration-200"
                        aria-label={`${rating.value} stars`}
                      >

                        <FaStar
                          className={
                            rating.value <=
                              (hoverRating || formData.overallExperience)
                              ? "text-yellow-400"
                              : "text-gray-200"
                          }
                        />
                      </button>
                    ))}
                  </div>

                  {formData.overallExperience > 0 && (
                    <span className="bg-[#990033] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {formData.overallExperience}/5
                    </span>
                  )}
                </div>
              </div>

              {/* Q2 FOOD QUALITY */}
              <div>

                <label className="block font-bold text-gray-800 text-sm mb-3">
                  2. How was the taste and quality of our biryani?
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    ["Excellent", "🍛"],
                    ["Good", "👍"],
                    ["Average", "😐"],
                    ["Poor", "😞"],
                  ].map(([value, emoji]) => (

                    <OptionButton
                      key={value}
                      name="tasteQuality"
                      value={value}
                      emoji={emoji}
                      selected={formData.tasteQuality === value}
                      onSelect={updateField}
                    />
                  ))}
                </div>
              </div>

              {/* Q3 DELIVERY EXPERIENCE */}
              <div>
                <label className="block font-bold text-gray-800 text-sm mb-3">
                  3. How was your delivery experience?
                </label>

                <div className="flex flex-wrap gap-2">

                  {[
                    ["On Time", "🚀"],
                    ["Delayed", "⏳"],
                  ].map(([value, emoji]) => (

                    <OptionButton
                      key={value}
                      name="deliveryOnTime"
                      value={value}
                      emoji={emoji}
                      selected={formData.deliveryOnTime === value}
                      onSelect={updateField}
                    />
                  ))}
                </div>
              </div>

              {/* Q4 COMMENTS */}

              <div>

                <label className="block font-bold text-gray-800 text-sm mb-2">
                  4. Any suggestions or comments?
                </label>

                <textarea
                  rows={3}
                  maxLength={300}
                  value={formData.comments}
                  onChange={(e) =>
                    updateField("comments", e.target.value)
                  }
                  placeholder="Share your experience or suggestions with us..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm
                  focus:outline-none focus:ring-2 focus:ring-[#990033]
                  transition resize-none"
                />

                <p className="text-right text-xs text-gray-500 mt-1">
                  {formData.comments.length}/300 characters
                </p>

              </div>

              {/* Question 5: Order Again */}
              <div>
                <label className="block text-gray-800 font-semibold mb-3">
                  5. Would you order from us again?
                </label>

                <div className="flex flex-wrap gap-3">
                  {["Definitely", "Maybe", "No"].map((option) => (
                    <OptionButton
                      key={option}
                      name="wouldOrderAgain"
                      value={option}
                      selected={formData.wouldOrderAgain === option}
                      onSelect={updateField}
                    />
                  ))}
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#990033] hover:bg-[#760026]
                text-white py-3 rounded-xl font-bold text-base
                flex justify-center items-center gap-3
                transition duration-300 shadow-md hover:shadow-lg"
              >
                <FaPaperPlane />
                {loading ? "Submitting..." : "Submit Feedback"}
              </button>
            </form>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="flex flex-col gap-5">

            {/* PROMOTIONAL IMAGE */}
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">

              <img
                src={feedbackImg}
                alt="Love Our Biryani? Tell Us What You Think!"
                className="w-full h-[180px] md:h-[220px] object-cover
                group-hover:scale-105 transition duration-500"
              />
            </div>

            {/* ================= CUSTOMER REVIEWS ================= */}
            <div className="bg-gradient-to-br from-pink-50 via-white to-orange-50
  rounded-2xl p-4 shadow-lg border border-pink-100">

              {/* REVIEW HEADING */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">

                  <div className="w-9 h-9 bg-[#990033] text-white rounded-full
        flex items-center justify-center text-base">
                    <FaUsers />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-[#990033]">
                      Customer Reviews
                    </h2>

                    <p className="text-[11px] text-gray-500">
                      What our customers say ❤️
                    </p>
                  </div>

                </div>

                <FaQuoteLeft className="text-2xl text-pink-200" />
              </div>

              {/* DYNAMIC REVIEWS */}
              {customerReviews.length > 0 ? (
                <>
                  {/* REVIEW CARD */}
                  <div className="bg-white rounded-xl p-4 shadow-sm border border-pink-100">

                    {/* CUSTOMER DETAILS */}
                    <div className="flex items-center gap-3">

                      <div className="w-9 h-9 rounded-full bg-pink-100
            flex items-center justify-center text-2xl">
                        👤
                      </div>

                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-sm">
                          {customerReviews[activeReview]?.customerName || "Customer"}
                        </h3>

                        <p className="text-xs text-gray-500">
                          Customer
                        </p>
                      </div>

                      <span className="text-xs text-gray-400">
                        {customerReviews[activeReview]?.createdAt
                          ? new Date(
                            customerReviews[activeReview].createdAt
                          ).toLocaleDateString("en-IN")
                          : ""}
                      </span>

                    </div>

                    {/* STAR RATING */}
                    <div className="flex gap-1 mt-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={
                            star <=
                              (customerReviews[activeReview]?.overallExperience || 0)
                              ? "text-yellow-400"
                              : "text-gray-200"
                          }
                        />
                      ))}
                    </div>

                    {/* REVIEW TEXT */}
                    <p className="text-gray-700 leading-6 text-sm mt-3 italic min-h-[90px]">
                      "{customerReviews[activeReview]?.comments ||
                        "No additional comments provided."}"
                    </p>

                    {/* CUSTOMER BADGE */}
                    <div className="border-t border-pink-100 pt-3 mt-3">
                      <span className="inline-flex items-center gap-2
            bg-green-50 text-green-700 px-3 py-1.5 rounded-full
            text-xs font-semibold">

                        <span>✓</span>
                        Customer Experience

                      </span>
                    </div>

                  </div>

                  {/* REVIEW NAVIGATION */}
                  <div className="flex justify-between items-center mt-4">

                    <button
                      type="button"
                      onClick={previousReview}
                      className="flex items-center gap-2 bg-[#990033]
            text-white px-3 py-2 rounded-lg text-xs
            font-semibold hover:bg-[#760026] transition"
                    >
                      <FaChevronLeft />
                      Previous
                    </button>

                    <span className="text-xs font-semibold text-gray-600">
                      {activeReview + 1} / {customerReviews.length}
                    </span>

                    <button
                      type="button"
                      onClick={nextReview}
                      className="flex items-center gap-2 bg-[#990033]
            text-white px-3 py-2 rounded-lg text-xs
            font-semibold hover:bg-[#760026] transition"
                    >
                      Next
                      <FaChevronRight />
                    </button>

                  </div>

                  {/* REVIEW INDICATORS */}
                  <div className="flex justify-center gap-2 mt-4">

                    {customerReviews.map((review, index) => (
                      <button
                        key={review._id || index}
                        type="button"
                        onClick={() => setActiveReview(index)}
                        className={`h-2 rounded-full transition-all ${activeReview === index
                          ? "w-7 bg-[#990033]"
                          : "w-2 bg-pink-200"
                          }`}
                        aria-label={`Show review ${index + 1}`}
                      />
                    ))}

                  </div>
                </>
              ) : (

                /* EMPTY REVIEWS */
                <div className="bg-white rounded-xl p-6 text-center">

                  <FaQuoteLeft className="text-3xl text-pink-200 mx-auto mb-3" />

                  <h3 className="font-bold text-gray-700">
                    No Reviews Yet
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Be the first to share your experience!
                  </p>

                </div>

              )}
              {error && (
                <p className="text-sm text-red-500 mb-3">
                  {error}
                </p>
              )}
            </div>

          </div>

          {/* ================= WHY FEEDBACK MATTERS ================= */}
          {/* <div className="bg-white rounded-2xl p-5 shadow-md">

              <h2 className="text-lg font-bold text-[#990033] mb-4">
                Why Your Feedback Matters
              </h2>

              <div className="space-y-3 text-sm text-gray-700">

                {[
                  "Improve food quality",
                  "Better customer service",
                  "Improve delivery experience",
                  "Serve you better every day",
                ].map((item) => (

                  <p key={item} className="flex items-center gap-3">

                    <FaCheckCircle className="text-green-600 flex-shrink-0" />

                    {item}

                  </p>

                ))}

              </div>

           </div> */}
        </div>
      </div>


      {/* ================= SUCCESS POPUP ================= */}
      {
        showSuccess && (
          <div className="fixed inset-0 z-50 bg-black/60
          flex items-center justify-center px-4">

            <div className="bg-white rounded-3xl p-8 max-w-md w-full
            text-center shadow-2xl relative">

              {/* CLOSE POPUP */}
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
                aria-label="Close popup"
              >
                <FaTimes />
              </button>


              {/* SUCCESS ICON */}
              <div className="w-20 h-20 bg-green-100 text-green-600
              rounded-full flex items-center justify-center
              text-4xl mx-auto mb-5">

                <FaCheckCircle />

              </div>

              {/* SUCCESS MESSAGE */}
              <h2 className="text-2xl font-bold text-[#990033] mb-3">
                Thank You! ❤️
              </h2>

              <p className="text-gray-600 leading-7">
                We appreciate your valuable feedback.
                Your experience matters to Delight Biryani!
              </p>

              {/* CONTINUE BUTTON */}
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                className="mt-7 bg-[#990033] text-white px-8 py-3
              rounded-full font-semibold hover:bg-[#760026] transition"
              >
                Continue
              </button>

            </div>

          </div>

        )
      }

    </section >
  );
};

export default Feedback;