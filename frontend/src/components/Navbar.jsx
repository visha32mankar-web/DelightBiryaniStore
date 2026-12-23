import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import LoginModal from "./LoginModal";
import { getFoods } from "../services/foodService";

import {
    FaCalendarAlt,
    FaGift,
    FaUserShield,
    FaBell,
    FaCommentDots,
    FaPrescriptionBottleAlt,
    FaStore,
    FaMapMarkerAlt,
    FaUserCircle,
    FaSearch,
    FaHeart,
    FaWallet,
} from "react-icons/fa";

// Search suggestions
const searchItems = [
    "Veg Biryani",
    "Non Veg Biryani",
    "Rolls",
    "Kebabs",
    "Juices",
    "Desserts",
];

// Navigation links
const navigationLinks = [
    { name: "Home", path: "/" },
    { name: "About us", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Feedback", path: "/feedback" },
    { name: "Contact us", path: "/contactus" },
];

const accountMenuItems = [
    { icon: <FaCalendarAlt />, label: "Book a Table" },
    { icon: <FaGift />, label: "Gift Card" },
    { icon: <FaUserShield />, label: "Privacy & Policy" },
    { icon: <FaBell />, label: "Notifications" },
    { icon: <FaCommentDots />, label: "Feedback" },
    { icon: <FaPrescriptionBottleAlt />, label: "Prescriptions" },
    { icon: <FaStore />, label: "Store Locator" },
    { icon: <FaMapMarkerAlt />, label: "Saved Addresses" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [locationText, setLocationText] = useState("");
    const [openLogin, setOpenLogin] = useState(false);

    const [showLocationModal, setShowLocationModal] = useState(false);
    const [locationSearch, setLocationSearch] = useState("");

    const [locationSuggestions, setLocationSuggestions] = useState([]);
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState(null);

    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(localStorage.getItem("token"))
    );
    const [user, setUser] = useState(null);
    const [profileLoading, setProfileLoading] = useState(false);

    const [openAccount, setOpenAccount] = useState(false);
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [foodSuggestions, setFoodSuggestions] = useState([]);
    const [showFoodSuggestions, setShowFoodSuggestions] = useState(false);
    const [loadingFoods, setLoadingFoods] = useState(false);
    const [index, setIndex] = useState(0);

    const accountRef = useRef(null);

    const [showLogoutPopup, setShowLogoutPopup] = useState(false);

    //location Search Debounce and request cancellation
    const searchTimerRef = useRef(null);
    const searchControllerRef = useRef(null);

    // CLEANUP LOCATION SEARCH WHEN NAVBAR UNMOUNTS
    useEffect(() => {
        return () => {
            if (searchTimerRef.current) {
                clearTimeout(searchTimerRef.current);
            }
            if (searchControllerRef.current) {
                searchControllerRef.current.abort();
            }
        }

    }, []);

    // SEARCH PLACEHOLDER ANIMATION

    useEffect(() => {
        if (searchText) return;

        const interval = setInterval(() => {
            setIndex((prev) =>
                prev === searchItems.length - 1 ? 0 : prev + 1
            );
        }, 2000);

        return () => clearInterval(interval);
    }, [searchText]);

    // LOAD SAVED LOCATION

    useEffect(() => {
        const savedLocation = localStorage.getItem("userLocation");

        if (savedLocation) {
            setLocationText(savedLocation);
        }
    }, []);

    //food search 
    useEffect(() => {
        const fetchFoodSuggestions = async () => {
            try {
                setLoadingFoods(true);

                const data = await getFoods();

                // Support either an array response or { foods: [...] }
                const foods = Array.isArray(data)
                    ? data
                    : Array.isArray(data?.foods)
                        ? data.foods
                        : [];

                setFoodSuggestions(foods);
            } catch (error) {
                console.error("Food suggestions error:", error);
                setFoodSuggestions([]);
            } finally {
                setLoadingFoods(false);
            }
        };

        fetchFoodSuggestions();
    }, []);

    // FILTER FOOD SUGGESTIONS
    const filteredFoodSuggestions = foodSuggestions
        .filter((food) => {
            return (
                food.isAvailable !== false &&
                food.name?.toLowerCase().includes(
                    searchText.trim().toLowerCase()
                )
            );
        })
        .slice(0, 6);

    // CHECK LOGIN STATUS-

    useEffect(() => {
        const checkLoginStatus = () => {
            setIsLoggedIn(Boolean(localStorage.getItem("token")));
        };

        window.addEventListener("storage", checkLoginStatus);

        return () => {
            window.removeEventListener("storage", checkLoginStatus);
        };
    }, []);

    // CLOSE ACCOUNT DROPDOWN ON OUTSIDE CLICK

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                accountRef.current &&
                !accountRef.current.contains(event.target)
            ) {
                setOpenAccount(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // LOCATION INPUT CHANGE

    // const handleLocationChange = (e) => {
    //     const value = e.target.value;

    //     setLocationText(value);
    //     localStorage.setItem("userLocation", value);
    // };

    // OPEN LOCATION POPUP
    const handleOpenLocation = () => {
        setLocationSearch(locationText);
        setShowLocationModal(true);
    }

    //save selected location
    const handleSaveLocation = () => {
        if (!selectedLocation) {
            alert("Please select a location from the suggestions.");
            return;
        }

        const selectedAddress = selectedLocation.display_name;

        setLocationText(selectedAddress);
        localStorage.setItem("userLocation", selectedAddress);

        setShowLocationModal(false);
        setLocationSuggestions([]);
        setSelectedLocation(null);
    };

    // LIVE LOCATION SEARCH WITH DEBOUNCE AND CANCELLATION
    const searchLocations = (value) => {
        setLocationSearch(value);
        setSelectedLocation(null);

        // Cancel previous timer
        if (searchTimerRef.current) {
            clearTimeout(searchTimerRef.current);
        }

        // Cancel previous API request
        if (searchControllerRef.current) {
            searchControllerRef.current.abort();
            searchControllerRef.current = null;
        }

        // Require at least 3 characters
        if (value.trim().length < 3) {
            setLocationSuggestions([]);
            setLoadingSuggestions(false);
            return;
        }

        setLoadingSuggestions(true);

        // Wait 400ms after typing stops
        searchTimerRef.current = setTimeout(async () => {
            const controller = new AbortController();
            searchControllerRef.current = controller;

            try {
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(value)}&countrycodes=in&addressdetails=1&limit=5`,
                    {
                        signal: controller.signal,
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to fetch location suggestions");
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setLocationSuggestions(data);
                }

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Location Search Error:", error);
                    setLocationSuggestions([]);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoadingSuggestions(false);
                    searchControllerRef.current = null;
                }
            }
        }, 400);
    };

    // GET CURRENT LOCATION

    const getLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            return;
        }

        setLoadingLocation(true);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
                    );

                    if (!response.ok) {
                        throw new Error("Unable to fetch location details.");
                    }

                    const data = await response.json();

                    const address = data?.address;

                    const city =
                        address?.city ||
                        address?.town ||
                        address?.village ||
                        address?.municipality ||
                        address?.county ||
                        address?.state ||
                        "Unknown Location";

                    setLocationText(city);
                    setLocationSearch(city);


                    localStorage.setItem("userLocation", city);

                    setShowLocationModal(false);
                } catch (error) {
                    console.error("Location Error:", error);

                    alert(
                        "Unable to get your location details. Please try again."
                    );
                } finally {
                    setLoadingLocation(false);
                }
            },

            (error) => {
                console.error("Geolocation Error:", error);

                let message = "Unable to detect your location.";

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        message =
                            "Location permission denied. Please allow location access in your browser.";
                        break;

                    case error.POSITION_UNAVAILABLE:
                        message =
                            "Your current location is unavailable.";
                        break;

                    case error.TIMEOUT:
                        message =
                            "Location request timed out. Please try again.";
                        break;

                    default:
                        message = "Something went wrong while detecting location.";
                }

                alert(message);

                setLoadingLocation(false);
            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0,
            }
        );
    };

    // LOGOUT FUNCTION
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("mobile");
        localStorage.removeItem("email");
        localStorage.removeItem("user");
        localStorage.removeItem("name");

        setIsLoggedIn(false);
        setUser(null);

        setOpenAccount(false);
        setOpen(false);

        setShowLogoutPopup(true);
    };
    // LOGIN SUCCESS
    const handleLoginSuccess = async () => {

        setIsLoggedIn(Boolean(localStorage.getItem("token")));

        setOpenLogin(false);
        setOpen(false);

        await fetchUser();
    };

    // OPEN PROFILE EDIT FORM
    // const handleOpenProfileForm = () => {
    //     setEditName(user?.name || "");
    //     setEditEmail(user?.email || "");
    //     setEditImage(null);
    //     setImagePreview("");
    //     setProfileMessage("");

    //     setShowProfileForm((prev) => !prev);
    // };


    // SELECT PROFILE IMAGE
    // const handleProfileImageChange = (e) => {
    //     const file = e.target.files?.[0];

    //     if (!file) return;

    //     const allowedTypes = [
    //         "image/jpeg",
    //         "image/png",
    //         "image/webp",
    //     ];

    //     if (!allowedTypes.includes(file.type)) {
    //         setEditImage(null);
    //         setImagePreview("");
    //         setProfileMessage("Only JPG, PNG and WEBP images are allowed.");
    //         e.target.value = "";
    //         return;
    //     }

    //     if (file.size > 2 * 1024 * 1024) {
    //         setEditImage(null);
    //         setImagePreview("");
    //         setProfileMessage("Image size must be less than 2 MB.");
    //         e.target.value = "";
    //         return;
    //     }

    //     setEditImage(file);
    //     setImagePreview(URL.createObjectURL(file));
    //     setProfileMessage("");
    // };


    // SAVE PROFILE DETAILS
    // const handleSaveProfile = async (e) => {
    //     e.preventDefault();

    //     if (!editName.trim()) {
    //         setProfileMessage("Please enter your name.");
    //         return;
    //     }

    //     const token = localStorage.getItem("token");

    //     if (!token) {
    //         setProfileMessage("Please login again.");
    //         return;
    //     }

    //     try {
    //         setProfileSaving(true);
    //         setProfileMessage("");

    //         const formData = new FormData();

    //         formData.append("name", editName.trim());
    //         formData.append("email", editEmail.trim());

    //         if (editImage) {
    //             formData.append("profileImage", editImage);
    //         }

    //         const response = await fetch(
    //             "http://localhost:5000/api/auth/profile",
    //             {
    //                 method: "PUT",
    //                 headers: {
    //                     Authorization: `Bearer ${token}`,
    //                 },
    //                 body: formData,
    //             }
    //         );

    //         const data = await response.json();

    //         if (!response.ok) {
    //             throw new Error(data.message || "Profile update failed.");
    //         }

    //         setUser(data.user);

    //         setEditName(data.user.name || "");
    //         setEditEmail(data.user.email || "");

    //         setEditImage(null);
    //         setImagePreview("");

    //         setProfileMessage("Profile updated successfully!");
    //         setShowProfileForm(false);

    //         // Refresh Navbar profile information
    //         window.dispatchEvent(new Event("profileUpdated"));

    //     } catch (error) {
    //         console.error("PROFILE UPDATE ERROR:", error);
    //         setProfileMessage(error.message || "Unable to update profile.");
    //     } finally {
    //         setProfileSaving(false);
    //     }
    // };


    // CANCEL PROFILE EDITING
    // const handleCancelProfileEdit = () => {
    //     setShowProfileForm(false);
    //     setEditImage(null);
    //     setImagePreview("");
    //     setProfileMessage("");
    // };

    // OPEN LOGIN MODAL
    const handleOpenLogin = () => {
        setOpenLogin(true);
        setOpen(false);
    };

    // CLOSE MOBILE MENU WHEN LINK CLICKED

    const handleNavigation = () => {
        setOpen(false);
        setOpenAccount(false);
    };

    //profile 
    const fetchUser = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                setUser(null);
                return;
            }

            setProfileLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/auth/profile",
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch profile");
            }

            setUser(data.user);

        } catch (error) {
            console.error("Profile fetching error:", error);
            setUser(null);

        } finally {
            setProfileLoading(false);
        }
    };

    useEffect(() => {
        if (localStorage.getItem("token")) {
            fetchUser();
        }
    }, []);

    // Refresh Navbar details after MyProfile.jsx saves profile changes
    useEffect(() => {
        const handleProfileUpdate = () => {
            fetchUser();
        };

        window.addEventListener("profileUpdated", handleProfileUpdate);

        return () => {
            window.removeEventListener("profileUpdated", handleProfileUpdate);
        };
    }, []);

    return (
        <>
            <nav className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">

                {/* MAIN NAVBAR */}

                <div className="flex items-center justify-between gap-3 px-4 md:px-8 lg:px-12 xl:px-20 py-3">

                    {/* LEFT SECTION */}

                    <div className="flex items-center gap-5 shrink-0">

                        {/* LOGO */}

                        <Link
                            to="/"
                            onClick={handleNavigation}
                            className="flex items-center gap-2 shrink-0"
                        >
                            <img
                                src="/images/logo.png"
                                alt="Delight Biryani Logo"
                                className="w-16 h-16 object-contain"
                            />
                            <span className="text-lg md:text-xl font-semibold italic text-gray-800 whitespace-nowrap">
                                Delight Biryani
                            </span>
                        </Link>

                        {/* LOCATION */}

                        <button
                            type="button"
                            onClick={handleOpenLocation}
                            className="hidden xl:flex items-center h-[44px] w-[300px] border border-gray-300 rounded-lg px-3 bg-white shadow-sm text-left hover:border-[#930035] transition"
                        >
                            <FaMapMarkerAlt className="text-[#930035] text-sm mr-2 shrink-0" />

                            <span className="flex-1 min-w-0 truncate text-sm text-gray-600">
                                {locationText || "Your location..."}
                            </span>

                            <span className="h-4 w-px bg-gray-300 mx-2" />

                            <span className="text-xs text-[#930035] font-medium">
                                Change
                            </span>
                        </button>
                    </div>

                    {/* CENTER SECTION - SEARCH */}

                    <div className="hidden sm:flex relative items-center h-[48px] flex-1 max-w-[500px] min-w-[150px] rounded-xl px-2">
                        <div className="relative flex items-center w-full h-[44px] border border-gray-300 rounded-lg px-3">
                            <FaSearch className="text-gray-400 text-sm mr-2 shrink-0" />

                            <input
                                type="text"
                                value={searchText}
                                onChange={(e) => {
                                    setSearchText(e.target.value);
                                    setShowFoodSuggestions(true);
                                }}
                                onFocus={() => setShowFoodSuggestions(true)}
                                placeholder=""
                                aria-label="Search food items"
                                className="flex-1 min-w-0 outline-none text-sm bg-transparent"
                            />

                            {!searchText && (
                                <span
                                    key={index}
                                    className="absolute left-9 text-sm text-gray-500 animate-slide pointer-events-none"
                                >
                                    Search "{searchItems[index]}"
                                </span>
                            )}
                        </div>

                        {/* FOOD SUGGESTIONS DROPDOWN - DESKTOP */}
                        {showFoodSuggestions && searchText.trim() && (
                            <div className="absolute top-full left-2 right-2 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden max-h-80 overflow-y-auto">
                                {loadingFoods ? (
                                    <p className="p-4 text-sm text-gray-500">
                                        Loading food items...
                                    </p>
                                ) : filteredFoodSuggestions.length > 0 ? (
                                    filteredFoodSuggestions.map((food) => (
                                        <button
                                            key={food._id}
                                            type="button"
                                            onClick={() => {
                                                setSearchText(food.name);
                                                setShowFoodSuggestions(false);
                                            }}
                                            className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-100"
                                        >
                                            <img
                                                src={food.image}
                                                alt={food.name}
                                                className="w-12 h-12 rounded-lg object-cover"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-semibold truncate">
                                                    {food.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {food.category}
                                                </p>
                                            </div>
                                            <span className="text-sm font-semibold text-[#930035]">
                                                ₹{food.price}
                                            </span>
                                        </button>
                                    ))
                                ) : (
                                    <p className="p-4 text-sm text-gray-500">
                                        No food items found.
                                    </p>
                                )}
                            </div>
                        )}
                    </div>

                    {/* RIGHT SECTION - DESKTOP NAVIGATION */}

                    <div className="hidden lg:flex items-center gap-5 shrink-0">

                        {navigationLinks.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className="text-sm font-medium text-gray-700 hover:text-[#930035] transition whitespace-nowrap"
                            >
                                {item.name}
                            </Link>
                        ))}

                        {/* ACCOUNT */}

                        {isLoggedIn ? (

                            <div
                                className="relative"
                                ref={accountRef}
                            >

                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenAccount(!openAccount)
                                    }
                                    aria-expanded={openAccount}
                                    className="h-[40px] px-5 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition whitespace-nowrap"
                                >
                                    Account ▼
                                </button>

                                {/* ACCOUNT DROPDOWN */}

                                {openAccount && (

                                    <div className="absolute right-0 mt-3 w-80 bg-white shadow-xl rounded-lg z-50 border border-gray-100">


                                        {/* CLICK PROFILE HEADER TO OPEN MY PROFILE PAGE */}
                                        <Link
                                            to="/my-profile"
                                            onClick={handleNavigation}
                                            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition"
                                        >
                                            {user?.profileImage ? (
                                                <img
                                                    src={`http://localhost:5000${user.profileImage}`}
                                                    alt="Profile"
                                                    className="w-12 h-12 rounded-full object-cover"
                                                />
                                            ) : (
                                                <FaUserCircle className="text-gray-500 text-4xl" />
                                            )}

                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-gray-900 text-sm">
                                                    {user?.name || "My Account"}
                                                </p>

                                                <p className="text-gray-500 text-xs">
                                                    {user?.email || user?.mobile || "Welcome"}
                                                </p>

                                                <p className="text-xs text-[#930035] mt-1">
                                                    Click to edit profile
                                                </p>
                                            </div>

                                            <span className="text-gray-400">›</span>
                                        </Link>

                                        {/* ACCOUNT MENU ITEMS */}

                                        <div className="py-2">

                                            {accountMenuItems.map(
                                                (item, index) => (

                                                    <button
                                                        key={index}
                                                        type="button"
                                                        onClick={() =>
                                                            setOpenAccount(false)
                                                        }
                                                        className="group w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-gray-100 transition"
                                                    >

                                                        <span className="text-gray-500 group-hover:text-[#930035]">
                                                            {item.icon}
                                                        </span>

                                                        <span className="text-sm group-hover:text-[#930035]">
                                                            {item.label}
                                                        </span>

                                                    </button>
                                                )
                                            )}

                                        </div>

                                        <hr />

                                        {/* LOGOUT */}

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="w-full text-left text-red-600 text-sm px-4 py-3 hover:bg-gray-100 transition"
                                        >
                                            Logout
                                        </button>

                                    </div>
                                )}

                            </div>

                        ) : (

                            <button
                                type="button"
                                onClick={handleOpenLogin}
                                className="h-[40px] px-7 rounded-full bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)] transition whitespace-nowrap"
                            >
                                Login
                            </button>

                        )}

                    </div>

                    {/* WISHLIST ICON */}

                    <Link
                        to="/wishlist"
                        onClick={handleNavigation}
                        aria-label="Wishlist"
                        className="hidden md:flex m-1 p-2 rounded-full text-red-500 hover:bg-red-50 hover:scale-110 transition duration-200"
                    >
                        <FaHeart size={25} />
                    </Link>


                    {/* WALLET ICON */}
                    {/* WALLET ICON */}
                    <Link
                        to="/wallet"
                        aria-label="My Wallet"
                        title="My Wallet"
                        className="hidden md:flex m-1 p-2 rounded-full
    text-[var(--color-primary)]
    hover:bg-[var(--color-secondary)]/10
    hover:scale-110 transition duration-200"
                    >
                        <FaWallet size={25} />
                    </Link>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        className="lg:hidden flex items-center justify-center w-10 h-10 text-2xl text-[#930035] hover:bg-gray-100 rounded-lg transition"
                    >
                        {open ? "✕" : "☰"}
                    </button>

                </div >

                {/* MOBILE MENU */}
                {open && (

                    <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">

                        <div className="flex flex-col px-5 py-4 gap-4">

                            {/* MOBILE SEARCH */}

                            <div className="sm:hidden relative">
                                <div className="flex items-center border border-gray-300 rounded-lg px-3 h-11">
                                    <FaSearch className="text-gray-400 mr-2" />
                                    <input
                                        type="text"
                                        value={searchText}
                                        onChange={(e) => {
                                            setSearchText(e.target.value);
                                            setShowFoodSuggestions(true);
                                        }}
                                        onFocus={() => setShowFoodSuggestions(true)}
                                        placeholder={`Search ${searchItems[index]}`}
                                        aria-label="Search food items"
                                        className="flex-1 outline-none text-sm bg-transparent"
                                    />
                                </div>

                                {/* FOOD SUGGESTIONS DROPDOWN - MOBILE */}
                                {showFoodSuggestions && searchText.trim() && (
                                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden max-h-80 overflow-y-auto">
                                        {loadingFoods ? (
                                            <p className="p-4 text-sm text-gray-500">
                                                Loading food items...
                                            </p>
                                        ) : filteredFoodSuggestions.length > 0 ? (
                                            filteredFoodSuggestions.map((food) => (
                                                <button
                                                    key={food._id}
                                                    type="button"
                                                    onClick={() => {
                                                        setSearchText(food.name);
                                                        setShowFoodSuggestions(false);
                                                        setOpen(false);
                                                    }}
                                                    className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-100"
                                                >
                                                    <img
                                                        src={food.image}
                                                        alt={food.name}
                                                        className="w-12 h-12 rounded-lg object-cover"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-semibold truncate">
                                                            {food.name}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {food.category}
                                                        </p>
                                                    </div>
                                                    <span className="text-sm font-semibold text-[#930035]">
                                                        ₹{food.price}
                                                    </span>
                                                </button>
                                            ))
                                        ) : (
                                            <p className="p-4 text-sm text-gray-500">
                                                No food items found.
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* MOBILE LOCATION */}
                            <div className="xl:hidden">
                                <button
                                    type="button"
                                    onClick={handleOpenLocation}
                                    className="w-full flex items-center gap-2 border border-gray-300 rounded-lg px-3 h-11 text-left"
                                >
                                    <FaMapMarkerAlt className="text-[#930035]" />

                                    <span className="text-sm text-gray-600 truncate">
                                        {locationText || "Select delivery location"}
                                    </span>
                                </button>

                            </div>

                            <hr />

                            {/* MOBILE NAVIGATION LINKS */}

                            {navigationLinks.map((item) => (

                                <Link
                                    key={item.name}
                                    to={item.path}
                                    onClick={handleNavigation}
                                    className="text-gray-700 font-medium hover:text-[#930035] transition"
                                >
                                    {item.name}
                                </Link>

                            ))}

                            <hr />

                            {/* MOBILE ACCOUNT */}
                            {isLoggedIn ? (
                                <div className="flex flex-col gap-3">
                                    <Link
                                        to="/my-profile"
                                        onClick={handleNavigation}
                                        className="flex items-center gap-3 text-left hover:bg-gray-50 rounded-lg p-2 transition"
                                    >
                                        {user?.profileImage ? (
                                            <img
                                                src={`http://localhost:5000${user.profileImage}`}
                                                alt="Profile"
                                                className="w-10 h-10 rounded-full object-cover"
                                            />
                                        ) : (
                                            <FaUserCircle className="text-gray-500 text-3xl" />
                                        )}
                                        <div className="min-w-0">
                                            <p className="font-semibold text-sm truncate">
                                                {user?.name || "My Account"}
                                            </p>
                                            <p className="text-gray-500 text-xs truncate">
                                                {user?.email || user?.mobile || "Welcome"}
                                            </p>
                                            <p className="text-xs text-[#930035]">
                                                Click to edit profile
                                            </p>
                                        </div>
                                    </Link>
                                    {accountMenuItems.map(
                                        (item, index) => (

                                            <button
                                                key={index}
                                                type="button"
                                                onClick={handleNavigation}
                                                className="flex items-center gap-3 text-left text-sm text-gray-700 hover:text-[#930035]"
                                            >

                                                <span>
                                                    {item.icon}
                                                </span>

                                                {item.label}

                                            </button>
                                        )
                                    )}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="text-left text-red-600 font-medium py-2"
                                    >
                                        Logout
                                    </button>

                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleOpenLogin}
                                    className="w-full h-11 rounded-lg bg-[#930035] text-white font-medium hover:bg-[#700029] transition"
                                >
                                    Login / Register
                                </button>

                            )}

                        </div>

                    </div>
                )
                }
            </nav >

            {/* LOCATION MODAL */}
            {showLocationModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">

                    <div className="relative w-full max-w-[600px] bg-white rounded-xl shadow-2xl p-6">

                        {/* CLOSE BUTTON */}

                        <button
                            type="button"
                            onClick={() => setShowLocationModal(false)}
                            className="absolute top-3 right-4 text-2xl text-gray-500"
                        >
                            &times;
                        </button>

                        {/* TITLE */}

                        <h2 className="text-xl font-semibold text-gray-700 mb-6">
                            Welcome to{" "}
                            <span className="text-[#930035]">
                                Delight Biryani
                            </span>
                        </h2>

                        {/* DESCRIPTION */}

                        <div className="flex items-center gap-4 mb-7">
                            <FaMapMarkerAlt className="text-4xl text-[#930035]" />

                            <p className="text-gray-600 text-sm md:text-base">
                                Please provide your delivery location to see
                                products available near you.
                            </p>
                        </div>

                        {/* LOCATION OPTIONS */}

                        <div className="flex flex-col sm:flex-row items-center gap-3">

                            <button
                                type="button"
                                onClick={getLocation}
                                disabled={loadingLocation}
                                className="w-full sm:w-auto bg-[#930035] text-white px-5 py-3 rounded-lg text-sm font-medium disabled:opacity-50"
                            >
                                {loadingLocation ? "Detecting..." : "Detect my location"}
                            </button>

                            <span className="text-gray-400 text-sm">OR</span>

                            <div className="relative w-full flex-1">

                                <input
                                    type="text"
                                    value={locationSearch}
                                    onChange={(e) => searchLocations(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();

                                            if (locationSuggestions.length > 0) {
                                                const firstLocation = locationSuggestions[0];

                                                setSelectedLocation(firstLocation);
                                                setLocationSearch(firstLocation.display_name);
                                                setLocationSuggestions([]);
                                            }
                                        }
                                    }}
                                    placeholder="Search delivery location"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#930035]"
                                />

                                {loadingSuggestions && (
                                    <p className="text-sm text-gray-500 mt-2">
                                        Searching locations...
                                    </p>
                                )}

                                {locationSuggestions.length > 0 && (
                                    <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                                        {locationSuggestions.map((location) => (
                                            <button
                                                key={location.place_id}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedLocation(location);
                                                    setLocationSearch(location.display_name);
                                                    setLocationSuggestions([]);
                                                }}
                                                className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 border-b border-gray-100"
                                            >
                                                <FaMapMarkerAlt className="inline mr-2 text-[#930035]" />
                                                {location.display_name}
                                            </button>
                                        ))}
                                    </div>
                                )}

                            </div>
                        </div>
                        {/* CONFIRM LOCATION */}

                        <button
                            type="button"
                            onClick={handleSaveLocation}
                            className="mt-5 w-full bg-[#930035] text-white py-3 rounded-lg font-medium"
                        >
                            Confirm Location
                        </button>

                    </div>
                </div>
            )
            }

            {/* LOGIN MODAL */}
            {openLogin && (
                <LoginModal
                    handleClose={() => setOpenLogin(false)}
                    onLoginSuccess={handleLoginSuccess}
                />
            )}

            {/* LOGOUT SUCCESS POPUP */}
            {showLogoutPopup && (
                <div
                    onClick={() => setShowLogoutPopup(false)}
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 p-4"
                >

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-7 text-center"
                    >

                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-4xl font-bold">
                            ✓
                        </div>

                        <h2 className="text-2xl font-bold text-gray-800 mb-2">
                            Logout Successful!
                        </h2>

                        <p className="text-gray-500 mb-6">
                            You have successfully logged out.
                            Thank you for visiting Delight Biryani!
                        </p>

                        <button
                            type="button"
                            onClick={() => setShowLogoutPopup(false)}
                            className="w-full bg-[#990033] hover:bg-[#7a0029] text-white py-3 rounded-lg font-semibold transition"
                        >
                            Continue
                        </button>

                    </div>
                </div>
            )}


        </>
    );
};

export default Navbar;