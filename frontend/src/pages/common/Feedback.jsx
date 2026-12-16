import React, { useState } from "react";
import feedbackImg from "../../assets/images/feedbackImg.png";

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
  FaMapMarkerAlt,
} from "react-icons/fa";

const Feedback = () => {

  const initialData = {
    overallExperience: 0,
    tasteQuality: "",
    spiceLevel: "",
    websiteEase: "",
    deliveryOnTime: "",
    serviceSatisfaction: "",
    recommend: "",
    comments: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [hoverRating, setHoverRating] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const ratings = [
    { value: 1, label: "Poor" },
    { value: 2, label: "Average" },
    { value: 3, label: "Good" },
    { value: 4, label: "Very Good" },
    { value: 5, label: "Excellent" },
  ];

  // UPDATE FORM
  const updateField = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // OPTION BUTTON
  const OptionButton = ({ name, value, emoji, selected }) => (
    <button
      type="button"
      onClick={() => updateField(name, value)}
      aria-pressed={selected}
      className={`px-4 py-2.5 rounded-full border text-sm font-medium
      flex items-center gap-2 transition-all duration-300
      ${selected
          ? "border-[#990033] bg-pink-50 text-[#990033] shadow-md scale-105"
          : "border-gray-200 bg-white text-gray-700 hover:border-[#990033] hover:bg-pink-50"
        }`}
    >
      {emoji && <span>{emoji}</span>}
      {value}
      {selected && <FaCheckCircle />}
    </button>
  );

  // SUBMIT UI ONLY
  const handleSubmit = (e) => {
    e.preventDefault();

    const requiredFields = [
      "overallExperience",
      "tasteQuality",
      "spiceLevel",
      "websiteEase",
      "deliveryOnTime",
      "serviceSatisfaction",
      "recommend",
    ];

    const incomplete = requiredFields.some(
      (field) => !formData[field]
    );

    if (incomplete) {
      alert("Please complete all feedback questions.");
      return;
    }

    setShowSuccess(true);
    setFormData(initialData);
    setHoverRating(0);
  };

  const customerReviews = [
    {
      name: "Priya Sharma",
      location: "Pune",
      rating: 5,
      date: "Recently",
      review:
        "Amazing biryani! The taste, spices and aroma were perfect. I loved every bite!",
      emoji: "👩",
    },
    {
      name: "Rahul Patil",
      location: "Mumbai",
      rating: 5,
      date: "2 days ago",
      review:
        "Delicious food and excellent service. The biryani was fresh and delivered on time.",
      emoji: "👨",
    },
    {
      name: "Sneha Kulkarni",
      location: "Pune",
      rating: 4,
      date: "3 days ago",
      review:
        "Really tasty biryani with good quality ingredients. Would definitely order again!",
      emoji: "👩",
    },
    {
      name: "Amit Deshmukh",
      location: "Nashik",
      rating: 5,
      date: "Last week",
      review:
        "One of the best biryanis I have tried. Great quantity, flavour and packaging!",
      emoji: "👨",
    },
  ];

  const [activeReview, setActiveReview] = useState(0);

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % customerReviews.length);
  };

  const previousReview = () => {
    setActiveReview(
      (prev) => (prev - 1 + customerReviews.length) % customerReviews.length
    );
  };
  return (
    <section className="bg-[#fffaf5] min-h-screen pb-14">

      {/* ================= HERO SECTION ================= */}

      <div
        className="relative min-h-[220px] md:min-h-[260px]
        flex items-center justify-center text-white"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(65,0,20,.88), rgba(65,0,20,.45)), url(${feedbackImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center px-5 py-10">

          <h1 className="text-4xl md:text-6xl font-extrabold italic">
            Customer Feedback

            <FaHeart className="inline-block text-yellow-400 text-3xl ml-3" />
          </h1>

          <p className="mt-5 text-lg md:text-2xl">
            Your Experience Matters to Us ❤️
          </p>

          <div className="w-32 h-1 bg-yellow-400 mx-auto mt-5 rounded-full" />

        </div>
      </div>


      {/* ================= MAIN CONTENT ================= */}

      <div className="max-w-[1600px] mx-auto px-4 md:px-8 -mt-6 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.8fr] gap-6 items-start">

          {/* ================= FEEDBACK FORM ================= */}

          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 border border-gray-100">

            <div className="flex items-center gap-3 mb-7">

              <div className="w-12 h-12 rounded-full bg-pink-100 text-[#990033] flex items-center justify-center text-xl">
                <FaQuoteLeft />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#990033]">
                  Share Your Experience
                </h2>

                <p className="text-sm text-gray-500">
                  Help us serve you better with your valuable feedback.
                </p>
              </div>

            </div>


            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Q1 STAR RATING */}

              <div>

                <label className="block font-bold text-gray-800 2">
                  1. How would you rate your overall experience?
                </label>

                <div className="flex flex-wrap items-center gap-4">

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
                        className="text-3xl hover:scale-125 transition duration-200"
                        aria-label={`${rating.value} stars`}
                      >

                        <FaStar
                          className={
                            rating.value <= (
                              hoverRating || formData.overallExperience
                            )
                              ? "text-yellow-400"
                              : "text-gray-200"
                          }
                        />

                      </button>

                    ))}

                  </div>

                  {formData.overallExperience > 0 && (

                    <span className="bg-[#990033] text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {formData.overallExperience}/5
                    </span>

                  )}

                </div>

              </div>


              {/* Q2 FOOD QUALITY */}

              <div>

                <label className="block font-bold text-gray-800 mb-4">
                  2. How was the taste and quality of the biryani?
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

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
                    />

                  ))}

                </div>

              </div>


              {/* Q3 SPICE LEVEL */}

              <div>

                <label className="block font-bold text-gray-800 mb-3">
                  3. Was the spice level as per your preference?
                </label>

                <div className="flex flex-wrap gap-3">

                  {["Yes", "Too Spicy", "Less Spicy"].map((value) => (

                    <OptionButton
                      key={value}
                      name="spiceLevel"
                      value={value}
                      selected={formData.spiceLevel === value}
                    />

                  ))}

                </div>

              </div>


              {/* Q4 WEBSITE EXPERIENCE */}

              <div>

                <label className="block font-bold text-gray-800 mb-3">
                  4. How easy was it to use our website?
                </label>

                <div className="flex flex-wrap gap-3">

                  {["Very Easy", "Easy", "Average", "Difficult"].map((value) => (

                    <OptionButton
                      key={value}
                      name="websiteEase"
                      value={value}
                      selected={formData.websiteEase === value}
                    />

                  ))}

                </div>

              </div>


              {/* Q5 DELIVERY */}

              <div>

                <label className="block font-bold text-gray-800 mb-3">
                  5. Was your order delivered on time?
                </label>

                <div className="flex flex-wrap gap-3">

                  <OptionButton
                    name="deliveryOnTime"
                    value="Yes"
                    emoji="🚀"
                    selected={formData.deliveryOnTime === "Yes"}
                  />

                  <OptionButton
                    name="deliveryOnTime"
                    value="No"
                    emoji="⏳"
                    selected={formData.deliveryOnTime === "No"}
                  />

                </div>

              </div>


              {/* Q6 SERVICE */}

              <div>

                <label className="block font-bold text-gray-800 mb-3">
                  6. How satisfied are you with our service?
                </label>

                <div className="flex flex-wrap gap-3">

                  {[
                    ["Very Satisfied", "😍"],
                    ["Satisfied", "😊"],
                    ["Neutral", "😐"],
                    ["Unsatisfied", "😞"],
                  ].map(([value, emoji]) => (

                    <OptionButton
                      key={value}
                      name="serviceSatisfaction"
                      value={value}
                      emoji={emoji}
                      selected={formData.serviceSatisfaction === value}
                    />

                  ))}

                </div>

              </div>


              {/* Q7 RECOMMEND */}

              <div>

                <label className="block font-bold text-gray-800 mb-3">
                  7. Would you recommend our biryani to others?
                </label>

                <div className="flex gap-3">

                  <OptionButton
                    name="recommend"
                    value="Yes"
                    emoji="❤️"
                    selected={formData.recommend === "Yes"}
                  />

                  <OptionButton
                    name="recommend"
                    value="No"
                    emoji="👎"
                    selected={formData.recommend === "No"}
                  />

                </div>

              </div>


              {/* Q8 COMMENTS */}

              <div>

                <label className="block font-bold text-gray-800 mb-3">
                  8. Any suggestions or comments?
                </label>

                <textarea
                  rows="4"
                  maxLength={300}
                  value={formData.comments}
                  onChange={(e) =>
                    updateField("comments", e.target.value)
                  }
                  placeholder="Write your feedback or suggestions here..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3
                  focus:outline-none focus:ring-2 focus:ring-[#990033]
                  transition resize-none"
                />

                <p className="text-right text-xs text-gray-500 mt-1">
                  {formData.comments.length}/300 characters
                </p>

              </div>


              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="w-full bg-[#990033] hover:bg-[#760026]
                text-white py-4 rounded-xl font-bold text-lg
                flex justify-center items-center gap-3
                transition duration-300 shadow-lg hover:shadow-xl"
              >
                <FaPaperPlane />
                Submit Feedback
              </button>

            </form>

          </div>


          {/* ================= RIGHT SIDE ================= */}

          <div className="flex flex-col gap-6">

            {/* PROMOTIONAL IMAGE */}

            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src={feedbackImg}
                alt="Love Our Biryani? Tell Us What You Think!"
                className="w-full h-[180px] md:h-[250px] object-cover
  group-hover:scale-105 transition duration-500"
              />

            </div>


            {/* CUSTOMER LOVE CARD */}

            {/* DYNAMIC CUSTOMER REVIEWS */}

            <div className="bg-gradient-to-br from-pink-50 via-white to-orange-50
rounded-2xl p-4 shadow-lg border border-pink-100">

              {/* Heading */}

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


              {/* Review Card */}

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">

                {/* Customer Details */}

                <div className="flex items-center gap-3">

                  <div className="w-9 h-9 rounded-full bg-pink-100
      flex items-center justify-center text-2xl">
                    {customerReviews[activeReview].emoji}
                  </div>

                  <div className="flex-1">

                    <h3 className="font-bold text-gray-800">
                      {customerReviews[activeReview].name}
                    </h3>

                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <FaMapMarkerAlt className="text-[#990033]" />
                      {customerReviews[activeReview].location}
                    </p>

                  </div>

                  <span className="text-xs text-gray-400">
                    {customerReviews[activeReview].date}
                  </span>

                </div>


                {/* Star Rating */}

                <div className="flex gap-1 mt-5">

                  {[1, 2, 3, 4, 5].map((star) => (

                    <FaStar
                      key={star}
                      className={
                        star <= customerReviews[activeReview].rating
                          ? "text-yellow-400"
                          : "text-gray-200"
                      }
                    />

                  ))}

                </div>


                {/* Review Text */}

                <p className="text-gray-700 leading-7 mt-4 italic min-h-[100px]">
                  "{customerReviews[activeReview].review}"
                </p>


                {/* Customer Badge */}

                <div className="border-t border-pink-100 pt-4 mt-4">

                  <span className="inline-flex items-center gap-2
      bg-green-50 text-green-700 px-3 py-2 rounded-full text-xs font-semibold">

                    <span>✓</span>
                    Customer Experience

                  </span>

                </div>

              </div>


              {/* Navigation */}

              <div className="flex items-center justify-between mt-5">

                <p className="text-sm text-gray-500">
                  Review {activeReview + 1} of {customerReviews.length}
                </p>

                <div className="flex gap-3">

                  <button
                    type="button"
                    onClick={previousReview}
                    className="w-10 h-10 rounded-full border border-[#990033]
        text-[#990033] flex items-center justify-center
        hover:bg-[#990033] hover:text-white transition"
                    aria-label="Previous review"
                  >
                    <FaChevronLeft />
                  </button>

                  <button
                    type="button"
                    onClick={nextReview}
                    className="w-10 h-10 rounded-full bg-[#990033]
        text-white flex items-center justify-center
        hover:bg-[#760026] transition"
                    aria-label="Next review"
                  >
                    <FaChevronRight />
                  </button>

                </div>

              </div>


              {/* Review Indicators */}

              <div className="flex justify-center gap-2 mt-5">

                {customerReviews.map((review, index) => (

                  <button
                    key={index}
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

            </div>


            {/* WHY FEEDBACK MATTERS */}

            <div className="bg-white rounded-2xl p-7 shadow-md">

              <h2 className="text-xl font-bold text-[#990033] mb-5">
                Why Your Feedback Matters
              </h2>

              <div className="space-y-4 text-gray-700">

                {[
                  "Improve food quality",
                  "Better customer service",
                  "Improve delivery experience",
                  "Serve you better every day",
                ].map((item) => (

                  <p key={item} className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-600" />
                    {item}
                  </p>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= SUCCESS POPUP ================= */}

      {showSuccess && (

        <div className="fixed inset-0 z-50 bg-black/60
        flex items-center justify-center px-4">

          <div className="bg-white rounded-3xl p-8 max-w-md w-full
          text-center shadow-2xl relative animate-[fadeIn_.3s_ease-out]">

            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
              aria-label="Close popup"
            >
              <FaTimes />
            </button>

            <div className="w-20 h-20 bg-green-100 text-green-600
            rounded-full flex items-center justify-center
            text-4xl mx-auto mb-5">
              <FaCheckCircle />
            </div>

            <h2 className="text-2xl font-bold text-[#990033] mb-3">
              Thank You! ❤️
            </h2>

            <p className="text-gray-600 leading-7">
              We appreciate your valuable feedback.
              Your experience matters to Delight Biryani!
            </p>

            <button
              onClick={() => setShowSuccess(false)}
              className="mt-7 bg-[#990033] text-white px-8 py-3
              rounded-full font-semibold hover:bg-[#760026] transition"
            >
              Continue
            </button>

          </div>

        </div>

      )}

    </section>
  );
};

export default Feedback;