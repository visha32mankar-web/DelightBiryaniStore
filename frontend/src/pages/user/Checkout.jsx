import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../../context/CartContext";

import {
    SiGooglepay,
    SiPhonepe,
    SiPaytm,
} from "react-icons/si";

import {
    FaMoneyBillWave,
    FaWallet,
    FaCreditCard,
} from "react-icons/fa";

const DELIVERY_CHARGE = 30;
const API_URL = "http://localhost:5000/api";

function Checkout() {
    const navigate = useNavigate();
    const { cartItems, cartTotal, clearCart } = useCart();

    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        email: "",
        address: "",
        city: "",
        pincode: "",
    });

    const [cardDetails, setCardDetails] = useState({
        cardNumber: "",
        cardHolder: "",
        expiryDate: "",
        cvv: "",
    });

    const [paymentMethod, setPaymentMethod] = useState("COD");
    const [upiMethod, setUpiMethod] = useState("");
    const [loading, setLoading] = useState(false);

    const [selectedTip, setSelectedTip] = useState(0);
    const [customTip, setCustomTip] = useState("");

    const items = Object.values(cartItems || {});

    const deliveryCharge = items.length > 0 ? DELIVERY_CHARGE : 0;

    const tipAmount =
        selectedTip === "Other"
            ? Math.max(0, Number(customTip) || 0)
            : Number(selectedTip);

    const grandTotal = cartTotal + deliveryCharge + tipAmount;

    // FORM CHANGE

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // TIP SELECTION

    const handleTipSelection = (amount) => {
        setSelectedTip(amount);
        setCustomTip("");
    };

    // PLACE ORDER

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!items.length) {
            alert("Your cart is empty!");
            navigate("/menu");
            return;
        }

        if (!formData.name.trim()) {
            alert("Please enter your full name.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (!formData.address.trim() || !formData.city.trim()) {
            alert("Please enter your complete delivery address.");
            return;
        }

        if (!/^\d{6}$/.test(formData.pincode)) {
            alert("Please enter a valid 6-digit PIN code.");
            return;
        }

        if (selectedTip === "Other" && tipAmount <= 0) {
            alert("Please enter a valid tip amount.");
            return;
        }

        // ONLINE UPI PAYMENT

        if (paymentMethod === "RAZORPAY") {
            if (!upiMethod) {
                alert("Please select a UPI payment option.");
                return;
            }

            alert(
                `${upiMethod} selected. Payment gateway integration is required.`
            );

            return;
        }

        // CREDIT / DEBIT CARD PAYMENT
        const handleCardChange = (e) => {
            setCardDetails({
                ...cardDetails,
                [e.target.name]: e.target.value,
            });
        };

        if (paymentMethod === "CARD") {
            alert(
                "Credit / Debit Card payment gateway integration is required."
            );

            return;
        }

        try {
            setLoading(true);

            const orderData = {
                customer: {
                    name: formData.name,
                    mobile: formData.mobile,
                    email: formData.email,
                },

                address: {
                    fullAddress: formData.address,
                    city: formData.city,
                    pincode: formData.pincode,
                },

                items: items.map((item) => ({
                    foodId: String(
                        item._id || item.foodId || item.id
                    ),
                    quantity: Number(item.quantity),
                })),

                paymentMethod: "COD",
                tipAmount: tipAmount,
            };

            const response = await axios.post(
                `${API_URL}/orders/create`,
                orderData
            );

            if (response.data.success) {
                const createdOrder = response.data.order;

                clearCart();

                navigate("/order-success", {
                    state: {
                        order: createdOrder,
                    },
                });
            }

        } catch (error) {
            console.error(
                "Order Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to place order. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    // EMPTY CART

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">

                <h2 className="text-2xl font-bold mb-4">
                    Your Cart is Empty!
                </h2>

                <button
                    onClick={() => navigate("/menu")}
                    className="bg-[#99003d] text-white px-6 py-3 rounded-lg"
                >
                    Browse Menu
                </button>

            </div>
        );
    }

    // UPI PAYMENT OPTIONS

    const paymentOptions = [
        {
            name: "Google Pay",
            icon: SiGooglepay,
            iconClass: "text-[#4285F4]",
        },
        {
            name: "PhonePe",
            icon: SiPhonepe,
            iconClass: "text-[#5F259F]",
        },
        {
            name: "Paytm",
            icon: SiPaytm,
            iconClass: "text-[#00B9F1]",
        },
        {
            name: "Other UPI",
            icon: FaCreditCard,
            iconClass: "text-gray-600",
        },
    ];

    return (
        <div className="min-h-screen bg-[#fafafa] py-6 px-4">

            <div className="max-w-[1600px] w-full mx-auto px-2">

                <h1 className="text-2xl font-bold text-[#99003d] mb-5">
                    Checkout
                </h1>

                <form onSubmit={handleSubmit}>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">

                        {/* PAYMENT METHOD */}
                        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 h-full">

                            <h2 className="text-xl font-bold mb-4 text-gray-800">
                                Payment Method
                            </h2>

                            {/* CASH ON DELIVERY */}

                            <label
                                className={`flex items-center gap-3 border-2 rounded-lg p-3 mb-3 cursor-pointer transition ${paymentMethod === "COD"
                                    ? "border-[#99003d] bg-pink-50"
                                    : "border-gray-200 hover:border-[#99003d]"
                                    }`}
                            >

                                <input
                                    type="radio"
                                    name="payment"
                                    value="COD"
                                    checked={paymentMethod === "COD"}
                                    onChange={() => {
                                        setPaymentMethod("COD");
                                        setUpiMethod("");
                                    }}
                                    className="accent-[#99003d] w-4 h-4"
                                />

                                <FaMoneyBillWave className="text-2xl text-green-600" />

                                <div>
                                    <p className="font-bold text-sm text-gray-800">
                                        Cash on Delivery
                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">
                                        Pay when your order arrives.
                                    </p>
                                </div>

                            </label>

                            {/* ONLINE PAYMENT */}

                            <div
                                className={`border-2 rounded-lg p-3 mb-3 transition ${paymentMethod === "RAZORPAY"
                                    ? "border-[#99003d] bg-pink-50"
                                    : "border-gray-200"
                                    }`}
                            >

                                <label className="flex items-center gap-3 cursor-pointer">

                                    <input
                                        type="radio"
                                        name="payment"
                                        value="RAZORPAY"
                                        checked={paymentMethod === "RAZORPAY"}
                                        onChange={() => {
                                            setPaymentMethod("RAZORPAY");
                                            setUpiMethod("");
                                        }}
                                        className="accent-[#99003d] w-4 h-4"
                                    />

                                    <FaWallet className="text-2xl text-[#99003d]" />

                                    <div>
                                        <p className="font-bold text-sm text-gray-800">
                                            Online Payment
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            Choose your preferred UPI payment method.
                                        </p>
                                    </div>

                                </label>

                                {/* UPI OPTIONS */}

                                {paymentMethod === "RAZORPAY" && (

                                    <div className="mt-3 border-t border-gray-200 pt-3">

                                        <h3 className="font-bold text-sm text-gray-800 mb-3">
                                            Choose UPI Payment Option
                                        </h3>

                                        <div className="flex flex-col gap-2">

                                            {paymentOptions.map((option) => {

                                                const Icon = option.icon;

                                                return (
                                                    <button
                                                        key={option.name}
                                                        type="button"
                                                        onClick={() => setUpiMethod(option.name)}
                                                        className={`flex items-center gap-3 w-full border rounded-lg p-2.5 transition ${upiMethod === option.name
                                                            ? "border-[#99003d] bg-white"
                                                            : "border-gray-200 bg-white hover:border-[#99003d]"
                                                            }`}
                                                    >

                                                        <Icon
                                                            className={`text-3xl ${option.iconClass}`}
                                                        />

                                                        <span className="font-semibold text-sm text-gray-800 flex-1 text-left">
                                                            {option.name}
                                                        </span>

                                                        <input
                                                            type="radio"
                                                            checked={upiMethod === option.name}
                                                            readOnly
                                                            className="accent-[#99003d] w-4 h-4"
                                                        />

                                                    </button>
                                                );
                                            })}

                                        </div>

                                    </div>

                                )}

                            </div>

                            {/* CREDIT / DEBIT CARD */}

                            <div
                                className={`border-2 rounded-lg p-3 transition ${paymentMethod === "CARD"
                                        ? "border-[#99003d] bg-pink-50"
                                        : "border-gray-200"
                                    }`}
                            >

                                <label className="flex items-center gap-3 cursor-pointer">

                                    <input
                                        type="radio"
                                        name="payment"
                                        value="CARD"
                                        checked={paymentMethod === "CARD"}
                                        onChange={() => {
                                            setPaymentMethod("CARD");
                                            setUpiMethod("");
                                        }}
                                        className="accent-[#99003d] w-4 h-4"
                                    />

                                    <FaCreditCard className="text-2xl text-blue-600" />

                                    <div>
                                        <p className="font-bold text-sm text-gray-800">
                                            Credit / Debit Card
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            Pay securely using your card.
                                        </p>
                                    </div>

                                </label>

                                {/* CARD DETAILS FORM */}

                                {paymentMethod === "CARD" && (

                                    <div className="mt-4 border-t border-gray-200 pt-4">

                                        <h3 className="font-bold text-sm text-gray-800 mb-3">
                                            Enter Card Details
                                        </h3>

                                        {/* CARD NUMBER */}

                                        <div className="mb-3">

                                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                                                Card Number
                                            </label>

                                            <input
                                                type="text"
                                                name="cardNumber"
                                                value={cardDetails.cardNumber}
                                                onChange={(e) => {
                                                    const value = e.target.value
                                                        .replace(/\D/g, "")
                                                        .slice(0, 19);

                                                    setCardDetails({
                                                        ...cardDetails,
                                                        cardNumber: value,
                                                    });
                                                }}
                                                placeholder="1234 5678 9012 3456"
                                                inputMode="numeric"
                                                autoComplete="cc-number"
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#99003d]"
                                            />

                                        </div>

                                        {/* CARD HOLDER NAME */}

                                        <div className="mb-3">

                                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                                                Card Holder Name
                                            </label>

                                            <input
                                                type="text"
                                                name="cardHolder"
                                                value={cardDetails.cardHolder}
                                                onChange={(e) => {
                                                    setCardDetails({
                                                        ...cardDetails,
                                                        cardHolder: e.target.value.toUpperCase(),
                                                    });
                                                }}
                                                placeholder="Enter card holder name"
                                                autoComplete="cc-name"
                                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#99003d]"
                                            />

                                        </div>

                                        {/* EXPIRY DATE AND CVV */}

                                        <div className="grid grid-cols-2 gap-3">

                                            <div>

                                                <label className="block text-xs font-semibold text-gray-700 mb-1">
                                                    Expiry Date
                                                </label>

                                                <input
                                                    type="text"
                                                    name="expiryDate"
                                                    value={cardDetails.expiryDate}
                                                    onChange={(e) => {
                                                        let value = e.target.value
                                                            .replace(/\D/g, "")
                                                            .slice(0, 4);

                                                        if (value.length > 2) {
                                                            value =
                                                                value.slice(0, 2) +
                                                                "/" +
                                                                value.slice(2);
                                                        }

                                                        setCardDetails({
                                                            ...cardDetails,
                                                            expiryDate: value,
                                                        });
                                                    }}
                                                    placeholder="MM/YY"
                                                    autoComplete="cc-exp"
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#99003d]"
                                                />

                                            </div>

                                            <div>

                                                <label className="block text-xs font-semibold text-gray-700 mb-1">
                                                    CVV
                                                </label>

                                                <input
                                                    type="password"
                                                    name="cvv"
                                                    value={cardDetails.cvv}
                                                    onChange={(e) => {
                                                        setCardDetails({
                                                            ...cardDetails,
                                                            cvv: e.target.value
                                                                .replace(/\D/g, "")
                                                                .slice(0, 4),
                                                        });
                                                    }}
                                                    placeholder="CVV"
                                                    inputMode="numeric"
                                                    autoComplete="cc-csc"
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#99003d]"
                                                />

                                            </div>

                                        </div>

                                        <p className="text-xs text-gray-500 mt-3">
                                            🔒 Your payment details should be handled securely by a payment gateway.
                                        </p>

                                    </div>

                                )}

                            </div>

                            {/* SELECTED PAYMENT */}

                            <div className="mt-4 bg-gray-50 rounded-lg p-3">

                                <p className="text-xs text-gray-600">
                                    Selected Payment
                                </p>

                                <p className="font-bold text-sm text-[#99003d] mt-1">

                                    {paymentMethod === "COD"
                                        ? "Cash on Delivery"
                                        : paymentMethod === "CARD"
                                            ? "Credit / Debit Card"
                                            : upiMethod || "Select UPI Payment Option"}

                                </p>

                            </div>

                        </div>


                        {/* DELIVERY INFORMATION */}
                        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5 h-full">

                            <h2 className="text-xl font-bold mb-5 text-gray-800">
                                Delivery Information
                            </h2>

                            <div className="space-y-4">

                                {[
                                    {
                                        name: "name",
                                        label: "Full Name",
                                        type: "text",
                                        placeholder: "Enter your full name",
                                    },
                                    {
                                        name: "mobile",
                                        label: "Mobile Number",
                                        type: "tel",
                                        placeholder: "Enter 10 digit mobile number",
                                    },
                                    {
                                        name: "email",
                                        label: "Email Address",
                                        type: "email",
                                        placeholder: "Enter your email address",
                                    },
                                    {
                                        name: "address",
                                        label: "Full Address",
                                        type: "text",
                                        placeholder: "House no, street, area",
                                    },
                                    {
                                        name: "city",
                                        label: "City",
                                        type: "text",
                                        placeholder: "Enter your city",
                                    },
                                    {
                                        name: "pincode",
                                        label: "PIN Code",
                                        type: "text",
                                        placeholder: "Enter 6 digit PIN code",
                                    },
                                ].map((field) => (

                                    <div key={field.name}>

                                        <label
                                            htmlFor={field.name}
                                            className="block text-sm font-semibold mb-1.5 text-gray-700"
                                        >
                                            {field.label}

                                            {field.name !== "email" && (
                                                <span className="text-red-500 ml-1">
                                                    *
                                                </span>
                                            )}
                                        </label>

                                        <input
                                            id={field.name}
                                            type={field.type}
                                            name={field.name}
                                            value={formData[field.name]}
                                            onChange={handleChange}
                                            placeholder={field.placeholder}
                                            required={field.name !== "email"}
                                            maxLength={
                                                field.name === "mobile"
                                                    ? 10
                                                    : field.name === "pincode"
                                                        ? 6
                                                        : undefined
                                            }
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#99003d] focus:ring-1 focus:ring-[#99003d] transition placeholder:text-gray-400"
                                        />

                                    </div>

                                ))}

                            </div>

                            <p className="text-xs text-gray-500 text-center mt-4">
                                Please verify your delivery details before placing your order.
                            </p>

                        </div>


                        {/* ORDER SUMMARY */}
                        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 h-full">

                            <h2 className="text-xl font-bold mb-4 text-gray-800">
                                Order Summary
                            </h2>

                            {/* FOOD ITEMS */}

                            <div className="space-y-3">

                                {items.map((item) => (

                                    <div
                                        key={item.id || item._id}
                                        className="flex justify-between items-center gap-3 text-sm"
                                    >

                                        <div>
                                            <p className="font-semibold text-gray-800">
                                                {item.name}
                                            </p>

                                            <p className="text-xs text-gray-500 mt-1">
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>

                                        <p className="font-bold text-gray-800 whitespace-nowrap">
                                            ₹{item.price * item.quantity}
                                        </p>

                                    </div>

                                ))}

                            </div>

                            <hr className="my-4" />

                            {/* DELIVERY PARTNER TIP */}

                            <div className="border border-gray-200 rounded-xl overflow-hidden">

                                <div className="bg-gradient-to-r from-[#edf5ff] to-[#e4efff] p-3 flex items-center justify-between">

                                    <div className="flex-1">

                                        <h3 className="text-sm font-bold text-gray-800">
                                            Tip your delivery partner
                                        </h3>

                                        <p className="text-xs text-gray-600 mt-1">
                                            A little tip can brighten their day.
                                        </p>

                                    </div>

                                    <img
                                        src="https://b.zmtcdn.com/data/o2_assets/4b0d389be2a371ba84842a6913c4f4141798012233.png"
                                        alt="Delivery partner"
                                        className="w-12 h-12 object-contain ml-2"
                                    />

                                </div>

                                <div className="grid grid-cols-4 gap-2 p-2">

                                    {[20, 30, 50].map((amount) => (

                                        <button
                                            key={amount}
                                            type="button"
                                            onClick={() => handleTipSelection(amount)}
                                            className={`py-2 rounded-lg border font-semibold text-xs transition ${selectedTip === amount
                                                ? "border-[#99003d] bg-pink-50 text-[#99003d]"
                                                : "border-gray-200 bg-white text-gray-700 hover:border-[#99003d]"
                                                }`}
                                        >
                                            ₹{amount}
                                        </button>

                                    ))}

                                    <button
                                        type="button"
                                        onClick={() => handleTipSelection("Other")}
                                        className={`py-2 rounded-lg border font-semibold text-xs transition ${selectedTip === "Other"
                                            ? "border-[#99003d] bg-pink-50 text-[#99003d]"
                                            : "border-gray-200 bg-white text-gray-700 hover:border-[#99003d]"
                                            }`}
                                    >
                                        Other
                                    </button>

                                </div>

                                {selectedTip === "Other" && (

                                    <div className="px-3 pb-3">

                                        <input
                                            type="number"
                                            min="1"
                                            step="1"
                                            value={customTip}
                                            onChange={(e) => setCustomTip(e.target.value)}
                                            placeholder="Enter tip amount ₹"
                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#99003d]"
                                        />

                                    </div>

                                )}

                                {selectedTip !== 0 && (

                                    <div className="px-3 pb-2 flex justify-between items-center">

                                        <span className="text-xs text-green-700 font-semibold">
                                            Tip added: ₹{tipAmount}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedTip(0);
                                                setCustomTip("");
                                            }}
                                            className="text-xs text-red-600 font-semibold hover:underline"
                                        >
                                            Remove
                                        </button>

                                    </div>

                                )}

                            </div>


                            {/* DONATION SECTION */}

                            <div className="mt-3 border border-gray-200 rounded-xl overflow-hidden">

                                <div className="bg-gradient-to-r from-[#fff1df] to-[#fff8eb] p-3 flex items-center justify-between">

                                    <div className="flex-1">

                                        <h3 className="text-sm font-bold text-gray-800">
                                            Help us make India malnutrition-free
                                        </h3>

                                        <p className="text-xs text-gray-600 mt-1">
                                            Help us serve meals to marginalised communities.
                                        </p>

                                    </div>

                                    <span className="text-3xl ml-2">
                                        🧒
                                    </span>

                                </div>

                                <div className="p-3 flex items-center justify-between bg-white">

                                    <h4 className="font-semibold text-gray-800 text-xs">
                                        Donate to Feeding India
                                    </h4>

                                    <div className="flex items-center gap-3">

                                        <span className="border border-dashed border-gray-300 rounded-lg px-2 py-1.5 font-bold text-xs">
                                            ₹5
                                        </span>

                                        <input
                                            type="checkbox"
                                            className="w-4 h-4 accent-[#99003d] cursor-pointer"
                                        />

                                    </div>

                                </div>

                            </div>


                            {/* PRICE DETAILS */}

                            <hr className="my-4" />

                            <div className="flex justify-between mb-3 text-sm">

                                <span className="text-gray-600">
                                    Subtotal
                                </span>

                                <span className="font-semibold">
                                    ₹{cartTotal}
                                </span>

                            </div>

                            <div className="flex justify-between mb-3 text-sm">

                                <span className="text-gray-600">
                                    Delivery Charge
                                </span>

                                <span className="font-semibold">
                                    ₹{deliveryCharge}
                                </span>

                            </div>

                            <div className="flex justify-between mb-3 text-sm">

                                <span className="text-gray-600">
                                    Delivery Partner Tip
                                </span>

                                <span className="font-semibold text-green-700">
                                    ₹{tipAmount}
                                </span>

                            </div>

                            <hr className="my-4" />

                            {/* FINAL TOTAL */}

                            <div className="flex justify-between font-bold text-lg">

                                <span>
                                    Total
                                </span>

                                <span className="text-[#99003d]">
                                    ₹{grandTotal}
                                </span>

                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-5 bg-[#99003d] hover:bg-[#76002e] disabled:opacity-60 text-white py-2.5 rounded-lg font-bold text-sm transition"
                            >

                                {loading
                                    ? "Processing..."
                                    : paymentMethod === "COD"
                                        ? "Place Order"
                                        : "Proceed to Payment"}

                            </button>

                            <p className="text-xs text-center text-gray-500 mt-3">
                                Thank you for choosing Delight Biryani!
                            </p>

                        </div>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default Checkout;