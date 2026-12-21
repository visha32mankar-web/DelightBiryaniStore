import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
    FaUserCircle,
    FaCamera,
    FaEnvelope,
    FaPhone,
    FaUser,
    FaSave,
    FaTimes,
} from "react-icons/fa";

const API_URL = "http://localhost:5000/api/auth";
const SERVER_URL = "http://localhost:5000";

const MyProfile = () => {
    const [user, setUser] = useState(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fileInputRef = useRef(null);

    // FETCH LOGGED-IN USER PROFILE
    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                setError("Please login to view your profile.");
                return;
            }

            const response = await axios.get(`${API_URL}/profile`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const userData = response.data?.user;
            if (!userData) {
                throw new Error("Profile data was not returned by the server.");
            }

            setUser(userData);
            setName(userData.name || "");
            setEmail(userData.email || "");
        } catch (err) {
            console.error("FETCH PROFILE ERROR:", err);
            setError(
                err.response?.status === 401
                    ? "Your login session is invalid or expired. Please log in again."
                    : err.response?.data?.message || err.message || "Unable to load profile."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // SELECT PROFILE IMAGE
    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setSelectedImage(null);
            setPreview("");
            setError("Please select a JPG, PNG or WEBP image.");
            event.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setSelectedImage(null);
            setPreview("");
            setError("Image size must be less than 2 MB.");
            event.target.value = "";
            return;
        }

        setSelectedImage(file);
        setPreview(URL.createObjectURL(file));
        setError("");
        setMessage("");
    };

    // UPDATE PROFILE
    const handleUpdateProfile = async (event) => {
        event.preventDefault();

        if (!name.trim()) {
            setError("Name cannot be empty.");
            return;
        }

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                setError("Your login session has expired. Please log in again.");
                return;
            }

            setSaving(true);
            setError("");
            setMessage("");

            const formData = new FormData();

            formData.append("name", name.trim());
            formData.append("email", email.trim());

            if (selectedImage) {
                formData.append("profileImage", selectedImage);
            }

            const response = await axios.put(
                `${API_URL}/profile`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const updatedUser = response.data?.user;

            if (!updatedUser) {
                throw new Error("Updated profile data was not returned by the server.");
            }

            setUser(updatedUser);
            setName(updatedUser.name || "");
            setEmail(updatedUser.email || "");
            setSelectedImage(null);
            setPreview("");

            setMessage("Profile updated successfully!");

            // Refresh Navbar profile information
            window.dispatchEvent(new Event("profileUpdated"));
        } catch (err) {
            console.error("UPDATE PROFILE ERROR:", err);

            setError(
                err.response?.status === 401
                    ? "Your login session is invalid or expired. Please log in again."
                    : err.response?.data?.message || err.message || "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    // CLEAN UP TEMPORARY IMAGE PREVIEW
    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg font-semibold text-[#990033]">
                    Loading profile...
                </p>
            </div>
        );
    }

    if (error && !user) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center">
                    <p className="text-red-600 mb-4">{error}</p>
                    <button
                        onClick={fetchProfile}
                        className="bg-[#990033] text-white px-5 py-2 rounded-lg"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    const profileImageUrl = preview
        ? preview
        : user?.profileImage
            ? `${SERVER_URL}${user.profileImage}`
            : "";

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-4xl mx-auto">
                {/* PAGE HEADING */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[#990033]">
                        My Profile
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Manage your personal information and profile picture.
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                    {/* PROFILE HEADER */}
                    <div className="bg-[#990033] px-6 py-8 text-white">
                        <div className="flex flex-col sm:flex-row items-center gap-5">

                            <div className="relative">
                                {profileImageUrl ? (
                                    <img
                                        src={profileImageUrl}
                                        alt="Profile"
                                        className="w-28 h-28 rounded-full object-cover border-4 border-white"
                                    />
                                ) : (
                                    <FaUserCircle className="w-28 h-28 text-white" />
                                )}

                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute bottom-0 right-0 bg-white text-[#990033] p-2 rounded-full shadow"
                                    title="Change profile picture"
                                >
                                    <FaCamera />
                                </button>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </div>

                            <div className="text-center sm:text-left">
                                <h2 className="text-2xl font-bold">
                                    {user?.name || "User"}
                                </h2>
                                <p className="text-white/80 mt-1">
                                    {user?.email || user?.mobile || "Welcome"}
                                </p>
                                <p className="text-sm mt-2 bg-white/20 inline-block px-3 py-1 rounded-full">
                                    {user?.role || "user"}
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* PROFILE FORM */}
                    <form onSubmit={handleUpdateProfile} className="p-6 md:p-8">

                        {message && (
                            <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
                                {message}
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                                {error}
                            </div>
                        )}

                        <h3 className="text-xl font-bold text-gray-800 mb-6">
                            Personal Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* NAME */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <FaUser className="absolute left-3 top-4 text-gray-400" />

                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your name"
                                        className="w-full border rounded-lg py-3 pl-10 pr-3 outline-none focus:border-[#990033]"
                                        required
                                    />
                                </div>
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <FaEnvelope className="absolute left-3 top-4 text-gray-400" />

                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        className="w-full border rounded-lg py-3 pl-10 pr-3 outline-none focus:border-[#990033]"
                                    />
                                </div>
                            </div>

                            {/* MOBILE */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Mobile Number
                                </label>

                                <div className="relative">
                                    <FaPhone className="absolute left-3 top-4 text-gray-400" />

                                    <input
                                        type="text"
                                        value={user?.mobile || ""}
                                        readOnly
                                        className="w-full border rounded-lg py-3 pl-10 pr-3 bg-gray-100 text-gray-500"
                                    />
                                </div>
                            </div>

                        </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-3 mt-8">

              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 bg-[#990033] text-white px-6 py-3 rounded-lg hover:bg-[#760027] disabled:opacity-60"
              >
                <FaSave />
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setName(user?.name || "");
                  setEmail(user?.email || "");
                  setSelectedImage(null);
                  setPreview("");
                  setMessage("");
                  setError("");

                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                  }
                }}
                className="flex items-center gap-2 border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100"
              >
                <FaTimes />
                Reset
              </button>
              
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;