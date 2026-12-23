
import React, { useState } from "react";
import {
  FaHeart,
  FaSearch,
  FaShoppingCart,
  FaTrash,
  FaStar,
  FaArrowRight,
  FaFire,
  FaGift,
  FaClock,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Wishlist = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

const {
    cartItems,
    addToCart,
    changeQuantity
} = useCart();

  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: "Veg Dum Biryani",
      price: 180,
      category: "Biryani",
      rating: 4.8,
      image: "/images/menu/vegBiryani/vegg.png",
      tag: "Bestseller",
    },
    {
      id: 2,
      name: "Paneer Tikka",
      price: 220,
      category: "Veg",
      rating: 4.7,
      image: "/images/menu/pannerBiryan.png",
      tag: "Chef Special",
    },
    {
      id: 3,
      name: "Chicken Biryani",
      price: 250,
      category: "Non-Veg",
      rating: 4.9,
      image: "/images/menu/nonvegBiryani/chicken.png",
      tag: "Popular",
    },
    {
      id: 4,
      name: "Gulab Jamun",
      price: 90,
      category: "Dessert",
      rating: 4.6,
      image: "/images/menu/desserts/gulabjamun.png",
      tag: "Sweet Treat",
    },
  ]);

  const categories = [
    "All",
    "Biryani",
    "Veg",
    "Non-Veg",
    "Dessert",
  ];

  // REMOVE WISHLIST ITEM

  const removeWishlist = (id) => {
    setWishlist((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // FILTER PRODUCTS

  let filteredItems = wishlist.filter((item) => {
    const matchCategory =
      category === "All" || item.category === category;

    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  // SORT PRODUCTS

  if (sort === "low") {
    filteredItems.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredItems.sort((a, b) => b.price - a.price);
  }

  // ADD TO CART

//   const addToCart = (item) => {
//     // Connect this function to your existing cart API.
//     alert(`${item.name} selected for adding to cart!`);
//   };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* WISHLIST HERO */}

      <section className="bg-gradient-to-r from-[#79002e]
      via-[#a50040] to-[#c2185b] text-white">

        <div className="max-w-7xl mx-auto px-5 py-12
        flex flex-col md:flex-row justify-between
        items-center gap-8">

          <div>

            <p className="text-pink-200 font-semibold
            tracking-wider text-sm">

              YOUR PERSONAL FOOD COLLECTION

            </p>

            <h1 className="text-3xl md:text-4xl
            font-bold mt-3">

              My Wishlist <FaHeart className="inline text-red-300" />

            </h1>

            <p className="text-pink-100 mt-3">
              All your favourite flavours, saved in one place.
            </p>

            <div className="flex gap-3 mt-6 flex-wrap">

              <span className="bg-white/20 px-4 py-2
              rounded-full text-sm">

                ❤️ Your Favourites

              </span>

              <span className="bg-white/20 px-4 py-2
              rounded-full text-sm">

                🍛 Made With Love

              </span>

            </div>

          </div>

          {/* WISHLIST COUNT */}

          <div className="bg-white/15 backdrop-blur-md
          border border-white/20 rounded-2xl
          p-7 text-center min-w-40">

            <FaHeart className="text-4xl mx-auto text-pink-200" />

            <h2 className="text-4xl font-bold mt-3">
              {wishlist.length}
            </h2>

            <p className="text-sm mt-1">
              Saved Items
            </p>

          </div>

        </div>

      </section>

      {/* MAIN CONTENT */}

      <section className="max-w-7xl mx-auto px-5 py-10">

        {/* SECTION TITLE */}

        <div className="flex flex-wrap
        justify-between items-center gap-4 mb-7">

          <div>

            <h2 className="text-2xl font-bold text-gray-800">
              Your Favourite Dishes
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Find something delicious today.
            </p>

          </div>

          {/* SORT */}

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 bg-white
            rounded-lg px-4 py-3 outline-none
            focus:border-rose-700"
          >

            <option value="default">Recommended</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>

          </select>

        </div>

        {/* SEARCH */}

        <div className="relative mb-6">

          <FaSearch className="absolute left-4 top-4
          text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your favourite food..."
            className="w-full md:w-96 border border-gray-200
            rounded-xl pl-11 pr-4 py-3 outline-none
            focus:border-rose-700 bg-white"
          />

        </div>

        {/* CATEGORY FILTER */}

        <div className="flex flex-wrap gap-3 mb-8">

          {categories.map((item) => (

            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2.5 rounded-full
              text-sm font-semibold transition duration-300
              ${
                category === item
                  ? "bg-[#99003d] text-white shadow-md"
                  : "bg-white text-gray-700 border hover:border-rose-700"
              }`}
            >

              {item}

            </button>

          ))}

        </div>

        {/* FOOD CARDS */}

        {filteredItems.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-6">

            {filteredItems.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden
                border border-gray-100 shadow-sm
                hover:shadow-xl hover:-translate-y-2
                transition duration-300 group"
              >

                {/* IMAGE */}

                <div className="relative h-52 overflow-hidden
                bg-gray-100">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover
                    group-hover:scale-110 transition duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {/* TAG */}

                  <span className="absolute top-3 left-3
                  bg-yellow-400 text-gray-900
                  px-3 py-1 rounded-full text-xs font-bold">

                    {item.tag}

                  </span>

                  {/* HEART */}

                  <button
                    onClick={() => removeWishlist(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="absolute top-3 right-3
                    bg-white w-10 h-10 rounded-full
                    flex items-center justify-center
                    text-red-500 shadow-md
                    hover:scale-125 transition"
                  >

                    <FaHeart size={19} />

                  </button>

                </div>

                {/* FOOD DETAILS */}

                <div className="p-4">

                  <div className="flex justify-between
                  items-center gap-2">

                    <h3 className="font-bold text-lg
                    text-gray-800">

                      {item.name}

                    </h3>

                    <span className="flex items-center
                    gap-1 bg-green-100 text-green-700
                    px-2 py-1 rounded-md text-xs font-bold">

                      <FaStar /> {item.rating}

                    </span>

                  </div>

                  <p className="text-gray-500 text-sm mt-2">
                    {item.category}
                  </p>

                  <div className="flex justify-between
                  items-center mt-4">

                    <h3 className="text-xl font-bold text-rose-800">

                      ₹{item.price}

                    </h3>

                    <button
                      onClick={() => removeWishlist(item.id)}
                      className="text-gray-400
                      hover:text-red-600 transition"
                      title="Remove item"
                    >

                      <FaTrash />

                    </button>

                  </div>

                  {/* ADD TO CART */}

{/* DYNAMIC CART BUTTON */}

<div className="mt-5">

    {!cartItems[item.id] ? (

        <button
            onClick={() => addToCart(item)}
            className="w-full border-2 border-green-700
            text-green-700 bg-green-50
            hover:bg-green-700 hover:text-white
            font-bold py-2.5 rounded-lg
            transition duration-200"
        >
            ADD
        </button>

    ) : (

        <div className="flex items-center justify-between
        bg-green-700 text-white rounded-lg overflow-hidden">

            <button
                onClick={() => changeQuantity(item.id, -1)}
                className="px-5 py-2.5 hover:bg-green-800"
            >
                −
            </button>

            <span className="font-bold">
                {cartItems[item.id].quantity}
            </span>

            <button
                onClick={() => changeQuantity(item.id, 1)}
                className="px-5 py-2.5 hover:bg-green-800"
            >
                +
            </button>

        </div>

    )}

</div>


                </div>

              </div>

            ))}

          </div>

        ) : (

          /* EMPTY WISHLIST */

          <div className="bg-white rounded-2xl
          border border-gray-100 p-12 text-center">

            <FaHeart className="text-6xl text-pink-200
            mx-auto mb-5" />

            <h2 className="text-2xl font-bold text-gray-800">

              {wishlist.length === 0
                ? "Your Wishlist is Empty!"
                : "No Favourite Dishes Found!"
              }

            </h2>

            <p className="text-gray-500 mt-3">
              Explore our menu and save your favourite dishes.
            </p>

            <button
              onClick={() => navigate("/menu")}
              className="bg-[#99003d] text-white
              px-7 py-3 rounded-lg mt-6 font-bold"
            >

              Explore Menu <FaArrowRight className="inline ml-2" />

            </button>

          </div>

        )}

        {/* RECENTLY VIEWED */}

        <div className="mt-14 bg-white rounded-2xl
        p-6 border border-gray-100">

          <div className="flex items-center gap-3 mb-4">

            <FaClock className="text-rose-700 text-xl" />

            <h2 className="text-xl font-bold">
              Recently Viewed Foods
            </h2>

          </div>

          <p className="text-gray-500 text-sm">
            Your recently viewed dishes will appear here.
          </p>

        </div>

        {/* RECOMMENDATIONS */}

        <div className="mt-8 bg-gradient-to-r
        from-yellow-50 to-orange-50 rounded-2xl
        p-6 flex flex-wrap justify-between
        items-center gap-4">

          <div>

            <h2 className="font-bold text-xl text-gray-800">

              <FaGift className="inline text-orange-500 mr-2" />

              Craving Something Delicious?

            </h2>

            <p className="text-gray-600 mt-2 text-sm">
              Explore more dishes and discover your next favourite.
            </p>

          </div>

          <button
            onClick={() => navigate("/menu")}
            className="bg-[#99003d] text-white
            px-6 py-3 rounded-lg font-bold
            hover:bg-[#72002d] transition"
          >

            Explore Menu <FaArrowRight className="inline ml-2" />

          </button>

        </div>

      </section>

    </div>
  );
};

export default Wishlist;
