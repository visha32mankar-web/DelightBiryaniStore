import React, { useState } from "react";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaChevronDown,
  FaHeart,
  FaPaperPlane,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

const ContactUs = () => {

  // FAQ State
  const [activeFAQ, setActiveFAQ] = useState(null);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  // FAQ Data
  const faqs = [
    {
      question: "What are your delivery timings?",
      answer:
        "Our delivery timings depend on your location and restaurant availability. Check your location while placing an order.",
    },
    {
      question: "Do you provide home delivery?",
      answer:
        "Yes! We provide home delivery in our available service areas.",
    },
    {
      question: "How can I track my order?",
      answer:
        "You can track your order from the My Orders section after logging in.",
    },
    {
      question: "Can I cancel my order?",
      answer:
        "You can check the cancellation option in your order details.",
    },
  ];

  // Contact Information
  const contactDetails = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Visit Us",
      description: "Shahu Colony, Karve Nagar, Pune",
    },
    {
      icon: <FaPhoneAlt />,
      title: "Call Us",
      description: "We're happy to help with your order",
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      description: "Reach our customer support team",
    },
  ];

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccessMessage(
      "Thank you! Your message has been submitted successfully ❤️"
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSuccessMessage("");
    }, 4000);
  };

  return (

    <main className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-12">

     <div className="max-w-[1600px] w-full mx-auto space-y-12 px-4">

        {/* ================================= */}
        {/* PAGE HEADING */}
        {/* ================================= */}

        <div className="text-center animate-fade-down">

          <p className="text-sm uppercase tracking-[3px]
                        text-[#930035] font-semibold mb-2">

            We're here for you

          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">

            Contact Us

          </h1>

          <p className="text-gray-500 mt-3 text-sm md:text-base">

            Have questions? We'd love to hear from you.

          </p>

        </div>


        {/* ================================= */}
        {/* FIRST SECTION */}
        {/* FAQ LEFT + CONTACT RIGHT */}
        {/* ================================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">


          {/* LEFT SIDE - FAQ */}

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md
                          animate-fade-left
                          transition-all duration-500
                          hover:shadow-xl">

            {/* Heading */}

            <div className="mb-7">

              <p className="text-sm font-semibold text-[#930035]
                            uppercase tracking-widest mb-2">

                Need a little help?

              </p>

              <h2 className="text-2xl font-bold text-gray-800">

                Frequently Asked Questions

              </h2>

              <p className="text-sm text-gray-500 mt-2">

                Find answers to some common questions.

              </p>

            </div>


            {/* FAQ Items */}

            <div className="space-y-3">

              {faqs.map((faq, index) => (

                <div
                  key={index}
                  className={`border rounded-xl overflow-hidden
                    transition-all duration-300
                    ${
                      activeFAQ === index
                        ? "border-[#930035] bg-pink-50"
                        : "border-gray-200 hover:border-[#930035]"
                    }`}
                >

                  <button
                    type="button"
                    onClick={() =>
                      setActiveFAQ(
                        activeFAQ === index ? null : index
                      )
                    }
                    aria-expanded={activeFAQ === index}
                    className="w-full flex justify-between
                               items-center text-left
                               p-4 font-semibold text-gray-800
                               hover:bg-pink-50 transition-colors"
                  >

                    <span className="text-sm md:text-base">

                      {faq.question}

                    </span>

                    <FaChevronDown
                      className={`text-[#930035] text-sm
                        transition-transform duration-300
                        flex-shrink-0 ml-3
                        ${
                          activeFAQ === index
                            ? "rotate-180"
                            : ""
                        }`}
                    />

                  </button>


                  {/* FAQ Answer */}

                  <div
                    className={`grid transition-all duration-300
                      ease-in-out
                      ${
                        activeFAQ === index
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                  >

                    <div className="overflow-hidden">

                      <p className="px-4 pb-4 text-sm
                                    text-gray-600 leading-6">

                        {faq.answer}

                      </p>

                    </div>

                  </div>

                </div>

              ))}

            </div>


            {/* BRANDING CARD */}

            <div className="mt-8 bg-[#930035] rounded-2xl
                            p-7 text-center text-white
                            transition-all duration-500
                            hover:-translate-y-1 hover:shadow-xl
                            relative overflow-hidden">

              <FaHeart className="text-3xl text-pink-300
                                  mx-auto mb-3 animate-pulse" />

              <h2 className="text-2xl font-bold mb-3">

                Delight Biryani ❤️

              </h2>

              <p className="text-sm text-white/90">

                Fresh flavours. Happy moments. Every order.

              </p>

              <div className="flex justify-center items-center
                              gap-2 mt-4 text-xs text-white/80">

                <FaCheckCircle />

                <span>Made with love, served with happiness</span>

              </div>

            </div>

          </div>


          {/* RIGHT SIDE - CONTACT INFORMATION */}

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md
                          animate-fade-right
                          transition-all duration-500
                          hover:shadow-xl">

            {/* Heading */}

            <div className="mb-8">

              <p className="text-sm font-semibold text-[#930035]
                            uppercase tracking-widest mb-2">

                We'd love to hear from you

              </p>

              <h2 className="text-3xl font-bold text-gray-800">

                Contact Us

              </h2>

              <p className="text-gray-500 text-sm mt-3 leading-6">

                Questions, feedback or a craving?
                We're just a message away.

              </p>

            </div>


            {/* Contact Cards */}

            <div className="space-y-5">

              {contactDetails.map((item, index) => (

                <div
                  key={index}
                  style={{
                    animationDelay: `${index * 150}ms`,
                  }}
                  className="flex items-center gap-5 p-5
                             rounded-xl bg-gray-50
                             border border-gray-100
                             hover:bg-pink-50
                             hover:border-[#930035]
                             hover:translate-x-2
                             hover:shadow-md
                             transition-all duration-300
                             animate-card"
                >

                  {/* Icon */}

                  <div className="w-14 h-14 rounded-xl
                                  bg-[#930035] text-white
                                  flex items-center justify-center
                                  text-xl flex-shrink-0
                                  transition-transform duration-300
                                  hover:scale-110">

                    {item.icon}

                  </div>


                  {/* Content */}

                  <div>

                    <h3 className="font-bold text-gray-800 text-lg">

                      {item.title}

                    </h3>

                    <p className="text-sm text-gray-600 mt-1">

                      {item.description}

                    </p>

                  </div>

                </div>

              ))}

            </div>


            {/* SUPPORT TIMING */}

            <div className="mt-8 p-5 rounded-xl
                            bg-pink-50 border border-pink-100
                            flex items-center gap-4">

              <div className="w-11 h-11 rounded-full
                              bg-white text-[#930035]
                              flex items-center justify-center
                              text-lg">

                <FaClock />

              </div>

              <div>

                <h3 className="font-bold text-gray-800 text-sm">

                  We're Happy to Help!

                </h3>

                <p className="text-xs text-gray-500 mt-1">

                  Reach out to us for any assistance.

                </p>

              </div>

            </div>

          </div>

        </div>



        {/* ================================= */}
        {/* SECOND SECTION */}
        {/* GOOGLE MAP + CONTACT FORM */}
        {/* ================================= */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">


          {/* LEFT SIDE - GOOGLE MAP */}

          <div className="bg-white rounded-2xl shadow-md
                          overflow-hidden animate-fade-left
                          transition-all duration-500
                          hover:shadow-xl">

            <div className="p-6">

              <p className="text-sm font-semibold text-[#930035]
                            uppercase tracking-widest mb-2">

                Find Us

              </p>

              <h2 className="text-2xl font-bold text-gray-800">

                Our Location

              </h2>

              <p className="text-sm text-gray-500 mt-2">

                Visit us at Shahu Colony, Karve Nagar, Pune.

              </p>

            </div>


            {/* Google Map */}

            <div className="h-[350px] md:h-[400px]">

              <iframe
                title="Delight Biryani Location"
                src="https://www.google.com/maps?q=Shahu%20Colony%2C%20Karve%20Nagar%2C%20Pune&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>

            </div>

          </div>



          {/* RIGHT SIDE - CONTACT FORM */}

          <div className="bg-white rounded-2xl shadow-md
                          p-6 md:p-8 animate-fade-right
                          transition-all duration-500
                          hover:shadow-xl">

            <div className="mb-7">

              <p className="text-sm font-semibold text-[#930035]
                            uppercase tracking-widest mb-2">

                Send us a message

              </p>

              <h2 className="text-2xl font-bold text-gray-800">

                Get in Touch

              </h2>

              <p className="text-sm text-gray-500 mt-2">

                Share your questions or suggestions with us.

              </p>

            </div>


            {/* Contact Form */}

            <form onSubmit={handleSubmit} className="space-y-5">


              {/* Name */}

              <div>

                <label className="block text-sm font-medium
                                  text-gray-700 mb-2">

                  Name

                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  minLength={2}
                  className="w-full border border-gray-300
                             rounded-lg px-4 py-3
                             outline-none
                             focus:border-[#930035]
                             focus:ring-2 focus:ring-pink-100
                             transition-all duration-300"
                />

              </div>


              {/* Email */}

              <div>

                <label className="block text-sm font-medium
                                  text-gray-700 mb-2">

                  Email

                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300
                             rounded-lg px-4 py-3
                             outline-none
                             focus:border-[#930035]
                             focus:ring-2 focus:ring-pink-100
                             transition-all duration-300"
                />

              </div>


              {/* Message */}

              <div>

                <label className="block text-sm font-medium
                                  text-gray-700 mb-2">

                  Message

                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  maxLength={500}
                  minLength={10}
                  placeholder="Write your message..."
                  required
                  className="w-full border border-gray-300
                             rounded-lg px-4 py-3
                             outline-none resize-none
                             focus:border-[#930035]
                             focus:ring-2 focus:ring-pink-100
                             transition-all duration-300"
                ></textarea>

                <p className="text-xs text-gray-400 text-right mt-1">

                  {formData.message.length}/500 characters

                </p>

              </div>


              {/* Submit Button */}

              <button
                type="submit"
                className="w-full bg-[#930035] text-white
                           py-3 rounded-lg font-semibold
                           flex items-center justify-center gap-3
                           hover:bg-[#FFB600]
                           hover:text-[#930035]
                           hover:-translate-y-1
                           hover:shadow-lg
                           transition-all duration-300
                           active:scale-95"
              >

                <FaPaperPlane />

                Send Message

              </button>


              {/* Success Message */}

              {successMessage && (

                <div className="bg-green-50 border border-green-200
                                text-green-700 rounded-lg p-4
                                text-sm flex items-center gap-3
                                animate-fade-down">

                  <FaCheckCircle className="text-lg flex-shrink-0" />

                  {successMessage}

                </div>

              )}

            </form>

          </div>

        </div>

      </div>

    </main>

  );
};

export default ContactUs;