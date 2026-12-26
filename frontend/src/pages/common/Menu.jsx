import { useCart } from "../../context/CartContext";
import React, { useRef, useState, useMemo, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaSearch,
  FaFilter,
  FaCrown,
  FaFire,
  FaUtensils,
} from "react-icons/fa";


// CATEGORY DATA

const tiers = [
  {
    id: 1,
    name: "Veg Biryani",
    key: "veg",
    image: "/images/menu/vegBiryani/veg.png",
  },
  {
    id: 2,
    name: "Non-Veg Biryani",
    key: "nonveg",
    image: "/images/menu/nonveg.png",
  },
  {
    id: 3,
    name: "Paneer Tikka",
    key: "paneer",
    image: "/images/menu/panner tikka.png",
  },
  {
    id: 4,
    name: "Soya Chaap",
    key: "chaap",
    image: "/images/menu/rolls/soya.png",
  },
  {
    id: 5,
    name: "Rolls",
    key: "rolls",
    image: "/images/menu/roll1.png",
  },
  {
    id: 6,
    name: "Soft Drinks",
    key: "softdrinks",
    image: "/images/menu/softDrinks/cocola.png",
  },
  {
    id: 7,
    name: "Fresh Juices",
    key: "juice",
    image: "/images/menu/juices.png",
  },
  {
    id: 8,
    name: "Sweets",
    key: "sweets",
    image: "/images/menu/desserts/sweet.png",
  },
];

// FOOD DATA

// const dishes = [
//   {
//     id: 1,
//     name: "Veg Biryani",
//     category: "veg",
//     type: "veg",
//     price: 180,
//     desc: "Delicious and aromatic veg biryani",
//     image: "/images/menu/vegBiryani/vegg.png",
//     rating: 4.6,
//     badge: "Bestseller",
//   },
//   {
//     id: 2,
//     name: "Paneer Tikka",
//     category: "paneer",
//     type: "veg",
//     price: 220,
//     desc: "Grilled paneer with rich spices",
//     image: "/images/menu/pannerBiryan.png",
//     rating: 4.7,
//     badge: "Popular",
//   },
//   {
//     id: 3,
//     name: "Chicken Biryani",
//     category: "nonveg",
//     type: "nonveg",
//     price: 260,
//     desc: "Authentic Hyderabadi chicken biryani",
//     image: "/images/menu/nonvegBiryani/hydrabadiBiryani.png",
//     rating: 4.8,
//     badge: "Popular",
//   },
//   {
//     id: 4,
//     name: "Soya Chaap",
//     category: "chaap",
//     type: "veg",
//     price: 200,
//     desc: "Delicious and spicy soya chaap",
//     image: "/images/menu/rolls/soya.png",
//     rating: 4.5,
//   },
//   {
//     id: 5,
//     name: "Veg Roll",
//     category: "rolls",
//     type: "veg",
//     price: 120,
//     desc: "Crispy and delicious veg roll",
//     image: "/images/menu/roll1.png",
//     rating: 4.4,
//   },
//   {
//     id: 6,
//     name: "Orange Juice",
//     category: "juice",
//     type: "veg",
//     price: 90,
//     desc: "Fresh orange juice",
//     image: "/images/menu/juices.png",
//     rating: 4.5,
//   },
//   {
//     id: 7,
//     name: "Gulab Jamun",
//     category: "sweets",
//     type: "veg",
//     price: 70,
//     desc: "Soft and sweet dessert",
//     image: "/images/menu/desserts/gulabjamun.png",
//     rating: 4.6,
//   },
//   {
//     id: 8,
//     name: "Rasmalai",
//     category: "sweets",
//     type: "veg",
//     price: 70,
//     desc: "Delicious creamy rasmalai",
//     image: "/images/menu/desserts/rasmali.png",
//     rating: 4.5,
//   },
//   {
//     id: 9,
//     name: "Mutton Biryani",
//     category: "nonveg",
//     type: "nonveg",
//     price: 280,
//     desc: "Authentic mutton biryani",
//     image: "/images/menu/muttonbiryani.png",
//     rating: 4.8,
//     badge: "Bestseller",
//   },
//   {
//     id: 10,
//     name: "Coca Cola",
//     category: "softdrinks",
//     type: "veg",
//     price: 60,
//     desc: "Chilled soft drink",
//     image: "/images/menu/softDrinks/cocola.png",
//     rating: 4.3,
//   },
//   {
//     id: 11,
//     name: "Orange Mojito",
//     category: "softdrinks",
//     type: "veg",
//     price: 100,
//     desc: "Refreshing orange mojito",
//     image: "/images/menu/softDrinks/orangeDrink.png",
//     rating: 4.5,
//   },

//   {
//     id: 33,
//     name: "Manchurian Roll",
//     category: "rolls",
//     type: "veg",
//     price: 100,
//     desc: "Spicy Manchurian balls wrapped in a soft roll",
//     image: "/images/menu/rolls/manchurian.png",
//     rating: 4.7,
//     badge: "Popular",
//   },

//   {
//     id: 34,
//     name: "Mutton Roll",
//     category: "rolls",
//     type: "nonveg",
//     price: 150,
//     desc: "Juicy and spicy mutton filling wrapped in a roll",
//     image: "/images/menu/rolls/muttonRoll.png",
//     rating: 4.8,
//     badge: "Bestseller",
//   },

//   {
//     id: 35,
//     name: "Paneer Roll",
//     category: "rolls",
//     type: "veg",
//     price: 120,
//     desc: "Delicious grilled paneer with fresh vegetables",
//     image: "/images/menu/rolls/panner.png",
//     rating: 4.7,
//     badge: "Popular",
//   },

//   {
//     id: 36,
//     name: "Soya Roll",
//     category: "rolls",
//     type: "veg",
//     price: 100,
//     desc: "Spicy soya chunks with fresh vegetables and sauces",
//     image: "/images/menu/rolls/soya.png",
//     rating: 4.6,
//   },



//   // SWEETS & DESSERTS


//   {
//     id: 14,
//     name: "Kheer",
//     category: "sweets",
//     type: "veg",
//     price: 90,
//     desc: "Traditional creamy rice pudding with dry fruits",
//     image: "/images/menu/desserts/kheer.png",
//     rating: 4.7,
//     badge: "Popular",
//   },
//   {
//     id: 15,
//     name: "Ukadiche Modak",
//     category: "sweets",
//     type: "veg",
//     price: 120,
//     desc: "Traditional steamed modak filled with coconut and jaggery",
//     image: "/images/menu/desserts/ukdichamodak.png",
//     rating: 4.9,
//     badge: "Special",
//   },
//   {
//     id: 16,
//     name: "Motichoor Ladoo",
//     category: "sweets",
//     type: "veg",
//     price: 80,
//     desc: "Delicious traditional motichoor ladoo",
//     image: "/images/menu/desserts/motichoorladoo.png",
//     rating: 4.7,
//   },
//   {
//     id: 17,
//     name: "Barfi",
//     category: "sweets",
//     type: "veg",
//     price: 100,
//     desc: "Rich and delicious traditional Indian barfi",
//     image: "/images/menu/desserts/barfi.png",
//     rating: 4.6,
//   },
//   {
//     id: 18,
//     name: "Chocolate Brownie",
//     category: "sweets",
//     type: "veg",
//     price: 120,
//     desc: "Soft and fudgy chocolate brownie",
//     image: "/images/menu/desserts/brownie.png",
//     rating: 4.8,
//     badge: "Bestseller",
//   },
//   {
//     id: 19,
//     name: "Gajar Halwa",
//     category: "sweets",
//     type: "veg",
//     price: 110,
//     desc: "Warm carrot halwa prepared with milk and dry fruits",
//     image: "/images/menu/desserts/gajarhalwa.png",
//     rating: 4.8,
//   },
//   {
//     id: 20,
//     name: "Kaju Katli",
//     category: "sweets",
//     type: "veg",
//     price: 150,
//     desc: "Premium cashew sweet with a rich traditional taste",
//     image: "/images/menu/desserts/Kajukatli.png",
//     rating: 4.9,
//     badge: "Popular",
//   },
//   {
//     id: 21,
//     name: "Fruit Custard",
//     category: "sweets",
//     type: "veg",
//     price: 100,
//     desc: "Creamy custard loaded with fresh seasonal fruits",
//     image: "/images/menu/desserts/fruitCusturd.png",
//     rating: 4.7,
//   },

//   // SOFT DRINKS & JUICES
//   {
//     id: 22,
//     name: "Grapes Juice",
//     category: "juice",
//     type: "veg",
//     price: 100,
//     desc: "Fresh and refreshing grapes juice",
//     image: "/images/menu/softDrinks/grapes.png",
//     rating: 4.6,
//   },

//   {
//     id: 23,
//     name: "Jeera Soda",
//     category: "softdrinks",
//     type: "veg",
//     price: 50,
//     desc: "Refreshing fizzy jeera soda",
//     image: "/images/menu/softDrinks/jiraSoda.png",
//     rating: 4.5,
//   },

//   {
//     id: 24,
//     name: "Limca",
//     category: "softdrinks",
//     type: "veg",
//     price: 40,
//     desc: "Chilled lemon and lime drink",
//     image: "/images/menu/softDrinks/limca.png",
//     rating: 4.4,
//   },

//   {
//     id: 25,
//     name: "Maaza",
//     category: "softdrinks",
//     type: "veg",
//     price: 40,
//     desc: "Refreshing mango drink",
//     image: "/images/menu/softDrinks/maaza.png",
//     rating: 4.6,
//   },

//   {
//     id: 26,
//     name: "Fresh Orange Drink",
//     category: "juice",
//     type: "veg",
//     price: 90,
//     desc: "Refreshing orange-flavoured drink",
//     image: "/images/menu/softDrinks/orangeDrink.png",
//     rating: 4.5,
//   },

//   {
//     id: 27,
//     name: "Red Bull",
//     category: "softdrinks",
//     type: "veg",
//     price: 125,
//     desc: "Chilled energy drink",
//     image: "/images/menu/softDrinks/resBull.png",
//     rating: 4.4,
//   },

//   {
//     id: 28,
//     name: "Slice",
//     category: "softdrinks",
//     type: "veg",
//     price: 40,
//     desc: "Thick and delicious mango drink",
//     image: "/images/menu/softDrinks/slice.png",
//     rating: 4.5,
//   },

//   {
//     id: 29,
//     name: "Sprite",
//     category: "softdrinks",
//     type: "veg",
//     price: 40,
//     desc: "Chilled lemon-lime soft drink",
//     image: "/images/menu/softDrinks/sprite.png",
//     rating: 4.5,
//   },

//   {
//     id: 30,
//     name: "Sting",
//     category: "softdrinks",
//     type: "veg",
//     price: 25,
//     desc: "Refreshing energy drink",
//     image: "/images/menu/softDrinks/sting.png",
//     rating: 4.3,
//   },

//   {
//     id: 31,
//     name: "Taak",
//     category: "softdrinks",
//     type: "veg",
//     price: 40,
//     desc: "Traditional refreshing buttermilk",
//     image: "/images/menu/softDrinks/taak.png",
//     rating: 4.7,
//   },

//   {
//     id: 32,
//     name: "Watermelon Juice",
//     category: "juice",
//     type: "veg",
//     price: 80,
//     desc: "Fresh watermelon juice",
//     image: "/images/menu/softDrinks/watermelon.png",
//     rating: 4.6,
//   },


//   // NON-VEG BIRYANI


//   {
//     id: 37,
//     name: "Egg Biryani",
//     category: "nonveg",
//     type: "nonveg",
//     price: 180,
//     desc: "Flavorful aromatic biryani served with boiled eggs",
//     image: "/images/menu/nonvegBiryani/eggBiryani.png",
//     rating: 4.6,
//     badge: "Popular",
//   },

//   {
//     id: 38,
//     name: "Hyderabadi Biryani",
//     category: "nonveg",
//     type: "nonveg",
//     price: 280,
//     desc: "Authentic Hyderabadi dum biryani with rich spices",
//     image: "/images/menu/nonvegBiryani/hydrabadiBiryani.png",
//     rating: 4.9,
//     badge: "Bestseller",
//   },

//   {
//     id: 39,
//     name: "Lakhnawi Biryani",
//     category: "nonveg",
//     type: "nonveg",
//     price: 300,
//     desc: "Traditional aromatic Lakhnawi biryani",
//     image: "/images/menu/nonvegBiryani/lakhnawi.png",
//     rating: 4.7,
//     badge: "Special",
//   },

//   {
//     id: 40,
//     name: "Prawns Biryani",
//     category: "nonveg",
//     type: "nonveg",
//     price: 320,
//     desc: "Delicious spicy prawns cooked with aromatic basmati rice",
//     image: "/images/menu/nonvegBiryani/prawns.png",
//     rating: 4.8,
//     badge: "Popular",
//   },

//   {
//     id: 41,
//     name: "Tandoori Biryani",
//     category: "nonveg",
//     type: "nonveg",
//     price: 290,
//     desc: "Smoky tandoori chicken served with flavorful biryani rice",
//     image: "/images/menu/nonvegBiryani/tandooriBiryani.png",
//     rating: 4.8,
//     badge: "Bestseller",
//   },
// ];

const API_URL = "http://localhost:5000/api";

// MAIN COMPONENT
const Menu = () => {
  const scrollRef = useRef(null);

  const [dishes, setDishes] = useState([]);
  const [loadingFoods, setLoadingFoods] = useState(true);
  const [foodsError, setFoodsError] = useState("");

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoadingFoods(true);

        const response = await axios.get(
          `${API_URL}/foods`
        );

        if (response.data.success) {
          setDishes(response.data.foods);
        }

      } catch (error) {
        console.error(
          "Fetch Foods Error:",
          error.response?.data || error.message
        );

        setFoodsError("Unable to load menu items. Please check your internet connection and try again.");

      } finally {
        setLoadingFoods(false);
      }
    };

    fetchFoods();
  }, []);

  // Shared cart state used by Menu, Wishlist and Cart pages
  const {
    cartItems,
    addToCart,
    changeQuantity,
    cartCount,
    cartTotal,
  } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [foodType, setFoodType] = useState("all");
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [ratingOnly, setRatingOnly] = useState(false);

  const [wishlist, setWishlist] = useState([]);

  const navigate = useNavigate();

  // HORIZONTAL CATEGORY SCROLLING

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -450,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 450,
      behavior: "smooth",
    });
  };


  // WISHLIST

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };


  // FILTER AND SORT
  const filteredDishes = useMemo(() => {
    let result = dishes.filter((item) => {

      const categoryMatch =
        selectedCategory === "all" ||
        item.category === selectedCategory;

      const typeMatch =
        foodType === "all" ||
        (item.type || item.category)  === foodType;

      const searchMatch =
        item.name?.toLowerCase().includes(search.toLowerCase());

      const priceMatch =
        priceFilter === "all" ||
        (priceFilter === "100" && item.price <= 100) ||
        (priceFilter === "200" && item.price <= 200) ||
        (priceFilter === "300" && item.price <= 300);

      const ratingMatch =
        !ratingOnly || (item.rating || 0) >= 4;

      return (
        categoryMatch &&
        typeMatch &&
        searchMatch &&
        priceMatch &&
        ratingMatch &&
        item.isAvailable !== false
      );
    });

    if (sortBy === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [
    dishes,
    selectedCategory,
    foodType,
    search,
    priceFilter,
    sortBy,
    ratingOnly,
  ]);

  // RESET FILTERS
  const resetFilters = () => {
    setSelectedCategory("all");
    setFoodType("all");
    setSearch("");
    setPriceFilter("all");
    setSortBy("popular");
    setRatingOnly(false);
  };


  // JSX


  return (
    <section className="min-h-screen bg-[#fffaf7] pb-28">

      {/* MENU HEADING */}

      <div className="text-center pt-10 pb-7 px-4">

        <p className="text-sm font-semibold uppercase tracking-[3px]
                      text-[#930035] mb-2">
          Delicious food, happy moments
        </p>

        <h1 className="text-3xl md:text-4xl font-extrabold
                       text-[#930035]">
          Choose the right option for you
        </h1>

        <div className="w-24 h-1 bg-[#FFB600]
                        mx-auto mt-4 rounded-full" />

      </div>


      {/* ================================= */}
      {/* HORIZONTAL CATEGORY CAROUSEL */}
      {/* ================================= */}

      <div className="relative w-full px-4 md:px-8 mb-10">

        {/* LEFT ARROW */}

        <button
          type="button"
          onClick={scrollLeft}
          aria-label="Scroll categories left"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20
                     bg-white shadow-lg rounded-full w-10 h-10
                     flex items-center justify-center
                     text-[#930035] hover:bg-[#930035]
                     hover:text-white transition-all duration-300"
        >
          <FaChevronLeft />
        </button>


        {/* SCROLL CONTAINER */}

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto
                     scrollbar-hide scroll-smooth
                     px-10 py-4 snap-x snap-mandatory"
        >

          {/* ALL CATEGORY */}

          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`min-w-[145px] max-w-[145px]
                        h-[150px] flex-shrink-0
                        rounded-2xl flex flex-col
                        items-center justify-center gap-3
                        snap-start transition-all duration-300
                        ${selectedCategory === "all"
                ? "border-2 border-[#930035] bg-pink-50 shadow-lg"
                : "border border-gray-200 bg-white hover:border-[#930035]"
              }`}
          >
            <img
              src="/images/menu/allImg.png"
              alt="All food"
              className="w-24 h-24 object-cover rounded-full"
            />

            <span className="font-bold text-sm text-gray-800">
              All
            </span>

          </button>


          {/* OTHER CATEGORIES */}

          {tiers.map((tier) => (
            <button
              type="button"
              key={tier.id}
              onClick={() => setSelectedCategory(tier.key)}
              className={`min-w-[145px] max-w-[145px]
                          h-[150px] flex-shrink-0
                          rounded-2xl overflow-hidden
                          flex flex-col items-center
                          justify-center gap-2 snap-start
                          transition-all duration-300
                          ${selectedCategory === tier.key
                  ? "border-2 border-[#930035] bg-pink-50 shadow-lg"
                  : "border border-gray-200 bg-white hover:border-[#930035]"
                }`}
            >

              <div className="w-24 h-24 rounded-full overflow-hidden">

                <img
                  src={tier.image}
                  alt={tier.name}
                  onError={(e) => {
                    e.currentTarget.src = "/images/menu/allImg.png";
                  }}
                  className="w-full h-full object-cover
                             transition-transform duration-500
                             hover:scale-110"
                />

              </div>

              <span className="text-xs font-bold text-gray-800
                               text-center px-1">
                {tier.name}
              </span>

            </button>
          ))}

        </div>


        {/* RIGHT ARROW */}

        <button
          type="button"
          onClick={scrollRight}
          aria-label="Scroll categories right"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20
                     bg-white shadow-lg rounded-full w-10 h-10
                     flex items-center justify-center
                     text-[#930035] hover:bg-[#930035]
                     hover:text-white transition-all duration-300"
        >
          <FaChevronRight />
        </button>

      </div>


      {/* ================================= */}
      {/* FILTER SECTION */}
      {/* ================================= */}

      <div className="mx-4 md:mx-8 mb-8">

        <div className="bg-white rounded-2xl border border-pink-100
                        shadow-sm p-4 flex flex-wrap
                        items-center justify-between gap-4">

          {/* FOOD TYPE */}

          <div className="flex items-center gap-2 flex-wrap">

            <FaFilter className="text-[#930035]" />

            <span className="font-bold text-gray-800">
              Filter:
            </span>

            {[
              { label: "All", value: "all" },
              { label: "🌿 Veg", value: "veg" },
              { label: "🍗 Non-Veg", value: "nonveg" },
            ].map((filter) => (
              <button
                type="button"
                key={filter.value}
                onClick={() => setFoodType(filter.value)}
                className={`px-5 py-2 rounded-full text-sm font-semibold
                            transition-all
                            ${foodType === filter.value
                    ? "bg-[#930035] text-white"
                    : "border border-gray-200 hover:border-[#930035]"
                  }`}
              >
                {filter.label}
              </button>
            ))}

          </div>


          {/* SEARCH */}

          <div className="relative flex-1 min-w-[180px] max-w-xs">

            <FaSearch className="absolute left-3 top-1/2
                                 -translate-y-1/2 text-gray-400" />

            <input
              type="search"
              placeholder="Search food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200
                         rounded-full py-2 pl-9 pr-4
                         text-sm outline-none
                         focus:border-[#930035]"
            />

          </div>


          {/* PRICE */}

          <div className="flex items-center gap-2">

            <span className="font-semibold text-sm">
              Price:
            </span>

            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="border border-gray-200 rounded-xl
                         px-3 py-2 text-sm outline-none
                         focus:border-[#930035]"
            >
              <option value="all">All Prices</option>
              <option value="100">Under ₹100</option>
              <option value="200">Under ₹200</option>
              <option value="300">Under ₹300</option>
            </select>

          </div>


          {/* SORT */}

          <div className="flex items-center gap-2">

            <span className="font-semibold text-sm">
              Sort:
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-xl
                         px-3 py-2 text-sm outline-none
                         focus:border-[#930035]"
            >
              <option value="popular">Popular</option>
              <option value="low">Price Low to High</option>
              <option value="high">Price High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

          </div>


          {/* RATING */}

          <label className="flex items-center gap-2 text-sm cursor-pointer">

            <input
              type="checkbox"
              checked={ratingOnly}
              onChange={(e) => setRatingOnly(e.target.checked)}
              className="accent-[#930035] w-4 h-4"
            />

            Rating 4+ ⭐

          </label>

        </div>

      </div>


      {/* ================================= */}
      {/* DEAL OF THE DAY */}
      {/* ================================= */}

      {selectedCategory === "all" && (
        <div className="mx-4 md:mx-8 mb-9">

          <div className="relative overflow-hidden rounded-3xl
                          bg-gradient-to-r from-[#780027]
                          via-[#a00040] to-[#930035]
                          text-white p-6 md:p-8
                          flex flex-col md:flex-row
                          items-center justify-between gap-5
                          shadow-lg">

            <div className="text-center md:text-left">

              <p className="text-[#FFB600] font-bold text-lg">
                <FaCrown className="inline mr-2" />
                Deal of the Day
              </p>

              <h2 className="text-2xl md:text-3xl font-extrabold mt-2">
                Delicious Biryani Specials
              </h2>

              <p className="text-sm mt-2 text-white/90">
                Freshly prepared with authentic spices.
              </p>

            </div>

            <div className="bg-[#FFB600] text-[#930035]
                            w-24 h-24 rounded-full
                            flex flex-col items-center justify-center
                            rotate-6 shadow-lg flex-shrink-0">

              <span className="text-xs font-bold">SPECIAL</span>
              <span className="text-2xl font-extrabold">20%</span>
              <span className="text-xs font-bold">OFFER</span>

            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory("nonveg");
                setFoodType("all");
              }}
              className="bg-white text-[#930035]
                         px-7 py-3 rounded-full font-bold
                         hover:bg-[#FFB600]
                         transition-all duration-300"
            >
              Explore Now →
            </button>

          </div>

        </div>
      )}


      {/* ================================= */}
      {/* FOOD ITEMS */}
      {/* ================================= */}

      <div className="px-4 md:px-8">

        <div className="flex justify-between items-center mb-6">

          <div>

            <h2 className="text-2xl font-bold text-gray-800">
              Explore Our Menu
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {filteredDishes.length} delicious items available
            </p>

          </div>

        </div>


        {/* LOADING MESSAGE */}
        {loadingFoods && (
          <div className="text-center py-16">
            <div className="w-12 h-12 border-4 border-pink-200 border-t-[#930035] rounded-full animate-spin mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-700">Loading menu items...</h3>
            <p className="text-sm text-gray-500 mt-2">Please wait while we get the latest food menu.</p>
          </div>
        )}

        {/* ERROR MESSAGE */}
        {!loadingFoods && foodsError && (
          <div className="text-center py-16 px-4">
            <FaUtensils className="text-5xl text-red-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-red-700">Unable to load menu</h3>
            <p className="text-gray-500 mt-2">{foodsError}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 bg-[#930035] text-white px-6 py-2 rounded-full"
            >
              Try Again
            </button>
          </div>
        )}

        {/* PRODUCT GRID */}
        {!loadingFoods && !foodsError && (
        <div className="grid grid-cols-1 sm:grid-cols-2
                        lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {filteredDishes.map((item) => (

            <div
              key={item._id}
              className="bg-white rounded-2xl overflow-hidden
                         border border-pink-100 shadow-sm
                         hover:shadow-xl hover:-translate-y-1
                         transition-all duration-300 group"
            >

              {/* IMAGE */}
              <div className="relative h-[230px] md:h-[250px] overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = "/images/menu/allImg.png";
                  }}
                  className="w-full h-full object-cover
                             group-hover:scale-110
                             transition-transform duration-500"
                />


                {/* VEG / NON VEG */}
                <span
                  className={`absolute top-3 left-3
                              px-3 py-1 rounded-full
                              text-xs font-bold text-white
                              ${item.type === "veg"
                      ? "bg-green-600"
                      : "bg-red-600"
                    }`}
                >
                  {(item.type || (item.category === "nonveg" ? "nonveg" : "veg")) === "veg" ? "Veg" : "Non-Veg"}
                </span>


                {/* WISHLIST */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(item._id)}
                  aria-label={`Toggle ${item.name} wishlist`}
                  className="absolute top-3 right-3 bg-white
                             w-10 h-10 rounded-full
                             flex items-center justify-center
                             shadow-md hover:scale-110 transition"
                >
                  <FaHeart
                    className={
                      wishlist.includes(item._id)
                        ? "text-red-500"
                        : "text-gray-500"
                    }
                  />
                </button>


                {/* BADGE */}
                {item.badge && (
                  <span className="absolute bottom-3 left-3
                                   bg-[#FFB600] text-[#930035]
                                   px-3 py-1 rounded-full
                                   text-xs font-bold
                                   flex items-center gap-1">

                    {item.badge === "Bestseller"
                      ? <FaCrown />
                      : <FaFire />}

                    {item.badge}

                  </span>
                )}

              </div>


              {/* PRODUCT DETAILS */}

              <div className="p-5">

                <div className="flex justify-between items-start gap-2">

                  <h3 className="text-lg font-bold text-gray-800">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-1
                                  text-sm text-yellow-500
                                  flex-shrink-0">

                    <FaStar />

                    <span className="text-gray-700 font-semibold">
                      {item.rating || "4.5"}
                    </span>

                  </div>

                </div>


                <p className="text-sm text-gray-500 mt-2 min-h-10">
                  {item.desc || item.description || "Freshly prepared with delicious ingredients."}
                </p>

                {/* PRICE */}
                <div className="mt-4">
                  <span className="text-xl font-extrabold text-gray-900">
                    ₹{item.price}
                  </span>
                </div>

                {/* DYNAMIC ORDER NOW BUTTON */}
                {!cartItems[item._id] ? (
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="w-full mt-4 bg-[#99003d] text-white px-5 py-3
                               rounded-lg font-semibold hover:bg-[#76002e]
                               transition-colors"
                  >
                    Order Now
                  </button>
                ) : (
                  <div className="w-full mt-4 flex items-center justify-between
                                  bg-green-700 text-white rounded-lg">
                    <button
                      type="button"
                      onClick={() => changeQuantity(item._id, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="px-5 py-3 font-bold text-xl"
                    >
                      −
                    </button>

                    <span className="font-bold">
                      {cartItems[item._id].quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => changeQuantity(item._id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="px-5 py-3 font-bold text-xl"
                    >
                      +
                    </button>
                  </div>
                )}

              </div>

            </div>

          ))}

        </div>
        )}

        {/* EMPTY STATE */}
        {!loadingFoods && !foodsError && filteredDishes.length === 0 && (

          <div className="text-center py-20">

            <FaUtensils className="text-5xl text-gray-300 mx-auto mb-4" />

            <h3 className="text-xl font-bold text-gray-700">
              No food items found
            </h3>

            <p className="text-gray-500 mt-2">
              Try another category or search.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 bg-[#930035] text-white
                         px-6 py-2 rounded-full"
            >
              Reset Filters
            </button>

          </div>

        )}

      </div>


      {/* ================================= */}
      {/* FLOATING CART */}
      {/* ================================= */}

      {cartCount > 0 && (

        <div className="fixed bottom-5 left-1/2
                        -translate-x-1/2 z-50
                        bg-[#FFB600] text-[#930035]
                        rounded-full shadow-2xl
                        px-5 py-3 flex items-center
                        gap-4 w-[calc(100%-24px)]
                        sm:w-auto justify-between">

          <div className="flex items-center gap-3">

            <FaShoppingCart className="text-2xl" />

            <div>

              <p className="font-extrabold text-sm">
                {cartCount} Items
              </p>

              <p className="text-xs font-semibold">
                ₹{cartTotal}
              </p>

            </div>

          </div>

          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="bg-[#930035] text-white
                       px-5 py-3 rounded-full
                       font-bold text-sm
                       hover:bg-[#700029] transition"
          >
            View Cart →
          </button>

        </div>

      )}

    </section>
  );
};

export default Menu;