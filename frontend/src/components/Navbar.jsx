import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import LoginModal from "./LoginModal";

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

    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(localStorage.getItem("token"))
    );

    const [openAccount, setOpenAccount] = useState(false);
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [index, setIndex] = useState(0);

    const accountRef = useRef(null);

    // ---------------------------------------
    // SEARCH PLACEHOLDER ANIMATION
    // ---------------------------------------

    useEffect(() => {
        if (searchText) return;

        const interval = setInterval(() => {
            setIndex((prev) =>
                prev === searchItems.length - 1 ? 0 : prev + 1
            );
        }, 2000);

        return () => clearInterval(interval);
    }, [searchText]);

    // ---------------------------------------
    // LOAD SAVED LOCATION
    // ---------------------------------------

    useEffect(() => {
        const savedLocation = localStorage.getItem("userLocation");

        if (savedLocation) {
            setLocationText(savedLocation);
        }
    }, []);

    // ---------------------------------------
    // CHECK LOGIN STATUS
    // ---------------------------------------

    useEffect(() => {
        const checkLoginStatus = () => {
            setIsLoggedIn(Boolean(localStorage.getItem("token")));
        };

        window.addEventListener("storage", checkLoginStatus);

        return () => {
            window.removeEventListener("storage", checkLoginStatus);
        };
    }, []);

    // ---------------------------------------
    // CLOSE ACCOUNT DROPDOWN ON OUTSIDE CLICK
    // ---------------------------------------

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

    // ---------------------------------------
    // LOCATION INPUT CHANGE
    // ---------------------------------------

    const handleLocationChange = (e) => {
        const value = e.target.value;

        setLocationText(value);
        localStorage.setItem("userLocation", value);
    };

    // ---------------------------------------
    // GET CURRENT LOCATION
    // ---------------------------------------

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

                    localStorage.setItem("userLocation", city);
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

    // ---------------------------------------
    // LOGOUT FUNCTION
    // ---------------------------------------

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("mobile");
        localStorage.removeItem("email");

        setIsLoggedIn(false);
        setOpenAccount(false);
        setOpen(false);

        alert("You have logged out successfully.");
    };

    // ---------------------------------------
    // LOGIN SUCCESS
    // ---------------------------------------

    const handleLoginSuccess = () => {
        setIsLoggedIn(Boolean(localStorage.getItem("token")));

        setOpenLogin(false);
        setOpen(false);
    };

    // ---------------------------------------
    // OPEN LOGIN MODAL
    // ---------------------------------------

    const handleOpenLogin = () => {
        setOpenLogin(true);
        setOpen(false);
    };

    // ---------------------------------------
    // CLOSE MOBILE MENU WHEN LINK CLICKED
    // ---------------------------------------

    const handleNavigation = () => {
        setOpen(false);
        setOpenAccount(false);
    };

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
                                src={logo}
                                alt="Delight Biryani Logo"
                                className="h-12 w-10 object-contain"
                            />

                            <span className="text-lg md:text-xl font-semibold italic text-gray-800 whitespace-nowrap">
                                Delight Biryani
                            </span>
                        </Link>

                        {/* LOCATION */}

                        <div className="hidden xl:flex items-center h-[44px] w-[300px] border border-gray-300 rounded-lg px-3 bg-white shadow-sm">

                            <FaMapMarkerAlt className="text-[#930035] text-sm mr-2 shrink-0" />

                            <input
                                type="text"
                                value={locationText}
                                onChange={handleLocationChange}
                                placeholder="Your location..."
                                className="flex-1 min-w-0 outline-none text-sm bg-transparent"
                            />

                            <div className="h-4 w-px bg-gray-300 mx-2" />

                            <button
                                type="button"
                                onClick={getLocation}
                                disabled={loadingLocation}
                                className="text-xs text-[#930035] font-medium hover:text-black transition whitespace-nowrap disabled:opacity-50"
                            >
                                {loadingLocation
                                    ? "Detecting..."
                                    : "Detect"}
                            </button>
                        </div>
                    </div>

                    {/* CENTER SECTION - SEARCH */}

                    <div className="hidden sm:flex relative items-center h-[48px] flex-1 max-w-[500px] min-w-[150px] rounded-xl px-2 focus-within:ring-2 focus-within:ring-[#930035] transition">

                        <div className="relative flex items-center w-full h-[44px] border border-gray-300 rounded-lg px-3 transition">

                            <FaSearch className="text-gray-400 text-sm mr-2 shrink-0" />

                            <input
                                type="text"
                                value={searchText}
                                onChange={(e) =>
                                    setSearchText(e.target.value)
                                }
                                placeholder=""
                                aria-label="Search food items"
                                className="flex-1 min-w-0 outline-none text-sm bg-transparent"
                            />

                            {/* ANIMATED PLACEHOLDER */}

                            {!searchText && (
                                <span
                                    key={index}
                                    className="absolute left-9 text-sm text-gray-500 animate-slide pointer-events-none"
                                >
                                    Search "{searchItems[index]}"
                                </span>
                            )}
                        </div>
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

                                        {/* PROFILE HEADER */}

                                        <div className="flex items-center gap-3 px-4 py-3 border-b">

                                            <FaUserCircle className="text-gray-500 text-4xl" />

                                            <div className="text-sm">

                                                <p className="font-semibold">
                                                    My Account
                                                </p>

                                                <p className="text-gray-500 text-xs">
                                                    {localStorage.getItem("mobile") ||
                                                        localStorage.getItem("email") ||
                                                        "Welcome"}
                                                </p>

                                            </div>
                                        </div>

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

                    {/* WALLET ICON */}

                    <button
                        type="button"
                        aria-label="Wallet"
                        className="hidden md:flex m-1 p-2 rounded-full text-[var(--color-primary)] hover:bg-[var(--color-secondary)]/10 hover:scale-110 transition duration-200"
                    >
                        <FaWallet size={25} />
                    </button>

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

                </div>

                {/* MOBILE MENU */}

                {open && (

                    <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">

                        <div className="flex flex-col px-5 py-4 gap-4">

                            {/* MOBILE SEARCH */}

                            <div className="sm:hidden flex items-center border border-gray-300 rounded-lg px-3 h-11">

                                <FaSearch className="text-gray-400 mr-2" />

                                <input
                                    type="text"
                                    value={searchText}
                                    onChange={(e) =>
                                        setSearchText(e.target.value)
                                    }
                                    placeholder={`Search ${searchItems[index]}`}
                                    className="flex-1 outline-none text-sm bg-transparent"
                                />

                            </div>

                            {/* MOBILE LOCATION */}

                            <div className="xl:hidden flex flex-col gap-2">

                                <div className="flex items-center border border-gray-300 rounded-lg px-3 h-11">

                                    <FaMapMarkerAlt className="text-[#930035] mr-2" />

                                    <input
                                        type="text"
                                        value={locationText}
                                        onChange={handleLocationChange}
                                        placeholder="Enter your location"
                                        className="flex-1 outline-none text-sm bg-transparent"
                                    />

                                </div>

                                <button
                                    type="button"
                                    onClick={getLocation}
                                    disabled={loadingLocation}
                                    className="text-left text-sm font-medium text-[#930035] disabled:opacity-50"
                                >
                                    {loadingLocation
                                        ? "Detecting location..."
                                        : "Detect my current location"}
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

                                    <div className="flex items-center gap-3">

                                        <FaUserCircle className="text-gray-500 text-3xl" />

                                        <div>

                                            <p className="font-semibold text-sm">
                                                My Account
                                            </p>

                                            <p className="text-gray-500 text-xs">
                                                {localStorage.getItem("mobile") ||
                                                    localStorage.getItem("email") ||
                                                    "Welcome"}
                                            </p>

                                        </div>

                                    </div>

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

                )}

            </nav>

            {/* LOGIN MODAL */}

            <LoginModal
                isOpen={openLogin}
                onClose={() => setOpenLogin(false)}
                onLoginSuccess={handleLoginSuccess}
            />

        </>
    );
};

export default Navbar;