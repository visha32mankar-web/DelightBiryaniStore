import React from "react";
import { Link } from "react-router-dom";

import {
  FaUtensils,
  FaLeaf,
  FaAward,
  FaUsers,
  FaConciergeBell,
  FaBookOpen,
  FaThumbsUp,
  FaShieldAlt,
  FaBolt,
  FaHeadset,
  FaArrowRight,
} from "react-icons/fa";

import aboutVideo1 from "../../assets/videos/BiryaniGarnishing.mp4";

const About = () => {

  const specialities = [
    {
      icon: <FaUtensils />,
      title: "Authentic Taste",
      description: "Traditional recipes with a perfect blend of spices.",
      color: "bg-pink-100",
    },
    {
      icon: <FaLeaf />,
      title: "Fresh Ingredients",
      description: "Handpicked, high-quality ingredients for rich flavour.",
      color: "bg-orange-50",
    },
    {
      icon: <FaAward />,
      title: "Quality Food",
      description: "Hygienic, safe, and prepared with utmost care.",
      color: "bg-pink-100",
    },
  ];

  const stats = [
    { icon: <FaUsers />, number: "5,000+", label: "Happy Customers" },
    { icon: <FaConciergeBell />, number: "50+", label: "Food Items" },
    { icon: <FaBookOpen />, number: "20+", label: "Special Recipes" },
    { icon: <FaThumbsUp />, number: "100%", label: "Customer Satisfaction" },
  ];

  const benefits = [
    { icon: <FaShieldAlt />, title: "Hygienic", subtitle: "Preparation" },
    { icon: <FaBolt />, title: "Fast Delivery", subtitle: "" },
    { icon: <FaHeadset />, title: "Friendly", subtitle: "Support" },
    { icon: <FaLeaf />, title: "Best Value", subtitle: "for Money" },
  ];

  return (
    <div className="min-h-screen bg-[#fffdf9] overflow-hidden">

      {/* ================= HERO BANNER ================= */}

      <section
        className="relative w-full h-[220px] sm:h-[280px] md:h-[350px] lg:h-[420px]"
        style={{
          backgroundImage: "url('/images/aboutBanner.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
      </section>


      {/* ================= OUR STORY & MISSION ================= */}

      <section className="max-w-[1550px] mx-auto px-5 md:px-10 py-12">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr_1fr] gap-8 items-center">

          {/* OUR STORY */}

          <div className="text-gray-700">

            <h2 className="text-2xl md:text-3xl font-bold text-[#990033] mb-5 flex items-center gap-3">
              <FaUtensils />
              Our Story
            </h2>

            <p className="leading-7 text-justify">
              Delight Biryani is rooted in tradition and passion
              for authentic flavors. We bring you the rich and
              aromatic taste of biryani, crafted with carefully
              selected ingredients, age-old recipes, and a
              modern touch for a memorable dining experience.
            </p>

            <p className="leading-7 mt-3 text-justify">
              Our chefs follow traditional cooking techniques
              to ensure rich aroma, authentic taste, and
              unforgettable flavors in every serving.
            </p>

            <Link
              to="/menu"
              className="inline-flex items-center gap-3 mt-6 px-6 py-3
              border-2 border-[#990033] text-[#990033] rounded-full
              font-semibold hover:bg-[#990033] hover:text-white
              transition duration-300"
            >
              Read More <FaArrowRight />
            </Link>

          </div>


          {/* CENTER VIDEO */}

          <div className="relative group">

            <video
              src={aboutVideo1}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-[280px] md:h-[380px]
              object-cover rounded-2xl shadow-xl border-4
              border-white group-hover:scale-[1.02]
              transition duration-500"
            />

            <div className="absolute -bottom-4 left-0 w-full
            text-center border-t-2 border-[#990033] pt-3">

              <h3 className="text-xl md:text-2xl font-bold text-[#990033]">
                Authentic Taste
              </h3>

            </div>

          </div>


          {/* OUR MISSION */}

          <div className="text-gray-700 lg:pl-4">

            <h2 className="text-2xl md:text-3xl font-bold text-[#990033] mb-5 flex items-center gap-3">
              <FaAward />
              Our Mission
            </h2>

            <p className="leading-7 text-justify">
              Our mission is to serve high-quality, hygienic,
              and authentic biryani with exceptional taste.
              We believe every meal should create happiness
              and bring people together through delicious
              food and unforgettable flavors.
            </p>

            <p className="leading-7 mt-3 text-justify">
              We aim to make every dining experience special
              through quality ingredients, great service,
              and a passion for food.
            </p>

          </div>

        </div>

      </section>


      {/* ================= OUR SPECIALITIES ================= */}

      <section className="max-w-7xl mx-auto px-5 py-12">

        <div className="flex items-center justify-center gap-5 mb-10">

          <div className="w-14 h-[2px] bg-[#990033]"></div>

          <h2 className="text-3xl font-bold text-[#990033] text-center">
            Our Specialities
          </h2>

          <div className="w-14 h-[2px] bg-[#990033]"></div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {specialities.map((item, index) => (

            <div
              key={index}
              className={`${item.color} p-7 rounded-3xl text-center
              shadow-md hover:shadow-xl hover:-translate-y-2
              transition duration-300 cursor-pointer`}
            >

              <div className="text-5xl text-[#990033] mb-4 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-[#990033] mb-2">
                {item.title}
              </h3>

              <p className="text-gray-700 leading-6">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* ================= STATISTICS ================= */}

      <section className="max-w-[1450px] mx-auto px-5 py-5">

        <div className="bg-gradient-to-r from-[#a50034] to-[#790026]
        rounded-3xl px-5 py-8 md:py-10 shadow-xl">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {stats.map((item, index) => (

              <div
                key={index}
                className="text-center text-white
                md:border-r md:last:border-r-0 border-white/40"
              >

                <div className="text-4xl flex justify-center mb-3">
                  {item.icon}
                </div>

                <h3 className="text-2xl md:text-3xl font-extrabold">
                  {item.number}
                </h3>

                <p className="mt-2 text-sm md:text-base font-medium">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section className="max-w-7xl mx-auto px-5 py-12">

        <div className="flex items-center justify-center gap-5 mb-10">

          <div className="w-14 h-[2px] bg-[#990033]"></div>

          <h2 className="text-3xl font-bold text-[#990033] text-center">
            Why Choose Us?
          </h2>

          <div className="w-14 h-[2px] bg-[#990033]"></div>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {benefits.map((item, index) => (

            <div
              key={index}
              className="flex items-center justify-center gap-3
              hover:-translate-y-1 transition duration-300"
            >

              <div className="w-14 h-14 shrink-0 rounded-full
              bg-pink-100 flex items-center justify-center
              text-[#990033] text-2xl">
                {item.icon}
              </div>

              <div>

                <h3 className="font-bold text-gray-800">
                  {item.title}
                </h3>

                {item.subtitle && (
                  <p className="font-bold text-gray-800">
                    {item.subtitle}
                  </p>
                )}

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= FINAL CTA SECTION ================= */}

      <section className="max-w-[1500px] mx-auto px-5 pb-12">

        <div className="relative overflow-hidden rounded-3xl
        bg-gradient-to-r from-[#790026] via-[#b0003c] to-[#790026]
        min-h-[230px] flex flex-col md:flex-row
        items-center justify-center gap-8 px-6 py-8 md:px-12">

          {/* BIRYANI IMAGE */}

          <div className="w-full md:w-1/3 flex justify-center">
            {/* D:\MERN\frontend\public\images\biryaniCta.png */}

            <img
              src="/images/biryaniCta.png"
              alt="Delicious Chicken Biryani"
              onError={(e) => {
                console.error("Image not found:", e.target.src);
              }}
              className="w-64 h-52 object-contain
    drop-shadow-2xl hover:scale-110
    transition duration-500"
            />

          </div>


          {/* CTA CONTENT */}

          <div className="text-white text-center md:text-left md:w-2/3">

            <h2 className="text-3xl md:text-4xl font-bold italic mb-4">
              Craving Something Delicious?
            </h2>

            <p className="text-base md:text-lg mb-6">
              Discover our delicious biryani collection
              and enjoy authentic flavours.
            </p>

            <Link
              to="/menu"
              className="inline-flex items-center gap-3
              bg-yellow-400 text-[#790026]
              px-8 py-3 rounded-full font-bold
              hover:bg-yellow-300 hover:scale-105
              transition duration-300 shadow-lg"
            >
              Explore Our Menu <FaArrowRight />
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default About;