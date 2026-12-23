import React, { useState } from "react";

import {
    FaWallet,
    FaPlus,
    FaGift,
    FaHistory,
    FaTimes,
    FaShoppingCart,
    FaCoins,
    FaArrowRight,
    FaCheckCircle,
    FaShieldAlt,
    FaStar,
    FaPercent,
} from "react-icons/fa";

const Wallet = () => {

    const [balance, setBalance] = useState(1250);

    const [showAddMoney, setShowAddMoney] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [showOffers, setShowOffers] = useState(false);
    const [showRedeem, setShowRedeem] = useState(false);

    const [amount, setAmount] = useState(500);
    const [success, setSuccess] = useState(false);

    const [transactions, setTransactions] = useState([
        {
            title: "Wallet Top-up",
            amount: 500,
            type: "credit",
            date: "23 Dec 2026, 01:20 PM",
        },
        {
            title: "Order Payment (#DB4587)",
            amount: 250,
            type: "debit",
            date: "22 Dec 2026, 07:45 PM",
        },
        {
            title: "Refund (#DB4461)",
            amount: 100,
            type: "credit",
            date: "20 Dec 2026, 11:30 AM",
        },
    ]);

    // ADD MONEY

    const handleAddMoney = () => {

        const value = Number(amount);

        if (!Number.isFinite(value) || value <= 0) {
            alert("Please enter a valid amount");
            return;
        }

        if (value > 100000) {
            alert("Maximum demo top-up is ₹1,00,000");
            return;
        }

        setBalance(prev => prev + value);

        setTransactions(prev => [
            {
                title: "Wallet Top-up",
                amount: value,
                type: "credit",
                date: new Date().toLocaleString("en-IN"),
            },
            ...prev,
        ]);

        setSuccess(true);
        setShowAddMoney(false);

    };

    // CLOSE ALL MODALS

    const closeAll = () => {
        setShowAddMoney(false);
        setShowHistory(false);
        setShowOffers(false);
        setShowRedeem(false);
        setSuccess(false);
    };

    return (

        <div className="min-h-screen bg-[#f7f7f9] py-10 px-4 md:px-10">

            <div className="max-w-7xl mx-auto">

                {/* PAGE HEADING */}

                <div className="flex flex-wrap justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-extrabold text-[#920038]">
                            My Wallet
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage your money, rewards and transactions.
                        </p>
                    </div>

                    <div className="bg-white px-4 py-2 rounded-full shadow-sm text-sm">
                        <FaCheckCircle className="inline text-green-500 mr-2" />
                        Wallet Active
                    </div>

                </div>


                {/* MAIN WALLET SECTION */}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* BALANCE CARD */}

                    <div className="lg:col-span-2">

                        <div className="relative overflow-hidden rounded-3xl
                        bg-gradient-to-br from-[#72002e] via-[#a00040] to-[#c21850]
                        text-white p-7 md:p-10 shadow-xl">

                            <div className="absolute -right-10 -top-10
                            w-52 h-52 bg-white/10 rounded-full"></div>

                            <div className="absolute right-20 bottom-0
                            w-32 h-32 bg-yellow-400/10 rounded-full"></div>

                            <div className="relative z-10">

                                <div className="flex justify-between items-center">

                                    <div className="flex items-center gap-3">

                                        <div className="bg-yellow-400 text-[#920038]
                                        p-3 rounded-xl text-2xl">
                                            <FaWallet />
                                        </div>

                                        <div>
                                            <h2 className="text-xl font-bold">
                                                My Wallet
                                            </h2>

                                            <span className="text-xs bg-green-400
                                            text-green-950 px-3 py-1 rounded-full">
                                                Active
                                            </span>
                                        </div>

                                    </div>

                                    <FaCoins className="text-5xl text-yellow-400" />

                                </div>

                                <p className="text-white/80 mt-8">
                                    Available Balance
                                </p>

                                <h1 className="text-4xl md:text-5xl font-extrabold mt-2">
                                    ₹{balance.toLocaleString("en-IN")}
                                </h1>

                                <div className="flex flex-wrap gap-4 mt-8">

                                    <button
                                        onClick={() => setShowAddMoney(true)}
                                        className="bg-yellow-400 hover:bg-yellow-300
                                        text-[#850033] px-6 py-3 rounded-xl
                                        font-bold transition hover:scale-105"
                                    >
                                        <FaPlus className="inline mr-2" />
                                        Add Money
                                    </button>

                                    <button
                                        onClick={() => setShowHistory(true)}
                                        className="border border-white/50
                                        hover:bg-white/10 px-6 py-3
                                        rounded-xl font-semibold transition"
                                    >
                                        <FaHistory className="inline mr-2" />
                                        Transactions
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* WALLET QUICK ACTIONS */}

                    <div className="bg-white rounded-3xl p-6 shadow-sm border">

                        <h2 className="font-bold text-xl text-gray-800 mb-6">
                            Quick Actions
                        </h2>

                        <div className="grid grid-cols-2 gap-4">

                            <button
                                onClick={() => setShowAddMoney(true)}
                                className="bg-rose-50 hover:bg-rose-100
                                rounded-2xl p-5 text-center transition"
                            >
                                <FaPlus className="text-2xl text-rose-700 mx-auto" />

                                <p className="text-sm font-bold mt-3">
                                    Add Money
                                </p>
                            </button>

                            <button
                                onClick={() => setShowHistory(true)}
                                className="bg-blue-50 hover:bg-blue-100
                                rounded-2xl p-5 text-center transition"
                            >
                                <FaHistory className="text-2xl text-blue-600 mx-auto" />

                                <p className="text-sm font-bold mt-3">
                                    History
                                </p>
                            </button>

                            <button
                                onClick={() => setShowOffers(true)}
                                className="bg-yellow-50 hover:bg-yellow-100
                                rounded-2xl p-5 text-center transition"
                            >
                                <FaPercent className="text-2xl text-yellow-600 mx-auto" />

                                <p className="text-sm font-bold mt-3">
                                    Offers
                                </p>
                            </button>

                            <button
                                onClick={() => setShowRedeem(true)}
                                className="bg-pink-50 hover:bg-pink-100
                                rounded-2xl p-5 text-center transition"
                            >
                                <FaGift className="text-2xl text-pink-600 mx-auto" />

                                <p className="text-sm font-bold mt-3">
                                    Redeem
                                </p>
                            </button>

                        </div>

                    </div>

                </div>


                {/* REWARD SECTION */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

                    {/* OFFER BANNER */}

                    <div className="bg-gradient-to-r from-yellow-50 to-orange-100
                    rounded-2xl p-6 flex items-center justify-between">

                        <div>

                            <span className="text-orange-600 text-sm font-bold">
                                SPECIAL OFFER
                            </span>

                            <h2 className="text-xl font-extrabold mt-2">
                                Extra Rewards!
                            </h2>

                            <p className="text-gray-600 text-sm mt-2">
                                Explore exciting wallet promotions.
                            </p>

                            <button
                                onClick={() => setShowOffers(true)}
                                className="text-[#920038] font-bold mt-4"
                            >
                                Explore Offers <FaArrowRight className="inline ml-1" />
                            </button>

                        </div>

                        <FaGift className="text-6xl text-orange-400" />

                    </div>


                    {/* REWARD CARD */}

                    <div className="bg-gradient-to-r from-pink-50 to-rose-100
                    rounded-2xl p-6 flex items-center justify-between">

                        <div>

                            <span className="text-rose-700 text-sm font-bold">
                                FOODIE REWARDS
                            </span>

                            <h2 className="text-xl font-extrabold mt-2">
                                Earn Reward Points
                            </h2>

                            <p className="text-gray-600 text-sm mt-2">
                                Enjoy rewards on eligible orders.
                            </p>

                            <button
                                onClick={() => setShowRedeem(true)}
                                className="text-[#920038] font-bold mt-4"
                            >
                                View Rewards <FaArrowRight className="inline ml-1" />
                            </button>

                        </div>

                        <FaStar className="text-6xl text-yellow-500" />

                    </div>

                </div>


                {/* TRANSACTION HISTORY */}

                <div className="bg-white rounded-3xl shadow-sm border p-6 mt-8">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-bold">
                            Recent Transactions
                        </h2>

                        <button
                            onClick={() => setShowHistory(true)}
                            className="text-[#920038] font-bold text-sm"
                        >
                            View All →
                        </button>

                    </div>

                    {transactions.length === 0 ? (

                        <p className="text-center text-gray-500 py-8">
                            No transactions available.
                        </p>

                    ) : (

                        <div className="space-y-4">

                            {transactions.slice(0, 3).map((item, index) => (

                                <div
                                    key={index}
                                    className="flex justify-between items-center
                                    border-b pb-4 last:border-0"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className={`p-3 rounded-full ${
                                            item.type === "credit"
                                            ? "bg-green-100"
                                            : "bg-red-100"
                                        }`}>

                                            {item.type === "credit" ? (
                                                <FaPlus className="text-green-600" />
                                            ) : (
                                                <FaShoppingCart className="text-red-500" />
                                            )}

                                        </div>

                                        <div>

                                            <h3 className="font-bold text-sm">
                                                {item.title}
                                            </h3>

                                            <p className="text-xs text-gray-500 mt-1">
                                                {item.date}
                                            </p>

                                        </div>

                                    </div>

                                    <span className={`font-bold ${
                                        item.type === "credit"
                                        ? "text-green-600"
                                        : "text-red-600"
                                    }`}>
                                        {item.type === "credit" ? "+" : "-"}₹
                                        {item.amount}
                                    </span>

                                </div>

                            ))}

                        </div>

                    )}

                </div>


                {/* SECURITY */}

                <div className="mt-8 text-center text-gray-500 text-sm">

                    <FaShieldAlt className="inline text-green-600 mr-2" />

                    Your wallet information is protected.

                </div>

            </div>


            {/* ADD MONEY MODAL */}

            {showAddMoney && (

                <div className="fixed inset-0 z-50 bg-black/60
                flex justify-center items-center p-4">

                    <div className="bg-white w-full max-w-md
                    rounded-2xl p-6 relative shadow-2xl">

                        <button
                            onClick={closeAll}
                            className="absolute right-5 top-5 text-gray-500"
                        >
                            <FaTimes size={20} />
                        </button>

                        <h2 className="text-xl font-bold mb-6">
                            <FaWallet className="inline text-yellow-500 mr-2" />
                            Add Money to Wallet
                        </h2>

                        <div className="grid grid-cols-4 gap-2 mb-6">

                            {[100, 200, 500, 1000].map(value => (

                                <button
                                    key={value}
                                    onClick={() => setAmount(value)}
                                    className={`border rounded-lg py-3 font-bold
                                    ${amount === value
                                    ? "border-[#920038] text-[#920038] bg-rose-50"
                                    : "border-gray-200"
                                    }`}
                                >
                                    ₹{value}
                                </button>

                            ))}

                        </div>

                        <label className="font-semibold text-sm">
                            Enter Amount
                        </label>

                        <input
                            type="number"
                            min="1"
                            max="100000"
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                            className="w-full border rounded-lg p-3 mt-2 mb-5
                            outline-none focus:border-[#920038]"
                        />

                        <button
                            onClick={handleAddMoney}
                            className="w-full bg-[#a00040]
                            hover:bg-[#800030] text-white
                            py-3 rounded-xl font-bold"
                        >
                            Add ₹{Number(amount) || 0}
                        </button>

                        <p className="text-center text-xs text-gray-500 mt-4">
                            <FaShieldAlt className="inline text-green-600 mr-1" />
                            Demo transaction – no real payment processed.
                        </p>

                    </div>

                </div>

            )}


            {/* TRANSACTION HISTORY MODAL */}

            {showHistory && (

                <div className="fixed inset-0 z-50 bg-black/60
                flex justify-center items-center p-4">

                    <div className="bg-white w-full max-w-lg
                    rounded-2xl p-6 relative">

                        <button
                            onClick={closeAll}
                            className="absolute right-5 top-5 text-gray-500"
                        >
                            <FaTimes size={20} />
                        </button>

                        <h2 className="text-xl font-bold mb-6">
                            <FaHistory className="inline text-blue-500 mr-2" />
                            Transaction History
                        </h2>

                        <div className="max-h-80 overflow-y-auto space-y-4">

                            {transactions.length === 0 ? (

                                <p className="text-center text-gray-500 py-8">
                                    No transactions yet.
                                </p>

                            ) : transactions.map((item, index) => (

                                <div key={index}
                                className="flex justify-between border-b pb-4">

                                    <div>
                                        <h3 className="font-bold text-sm">
                                            {item.title}
                                        </h3>

                                        <p className="text-xs text-gray-500 mt-1">
                                            {item.date}
                                        </p>
                                    </div>

                                    <span className={`font-bold ${
                                        item.type === "credit"
                                        ? "text-green-600"
                                        : "text-red-600"
                                    }`}>
                                        {item.type === "credit" ? "+" : "-"}₹
                                        {item.amount}
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            )}


            {/* OFFERS MODAL */}

            {showOffers && (

                <div className="fixed inset-0 z-50 bg-black/60
                flex justify-center items-center p-4">

                    <div className="bg-white w-full max-w-md
                    rounded-2xl p-6 relative">

                        <button onClick={closeAll}
                        className="absolute right-5 top-5">
                            <FaTimes />
                        </button>

                        <h2 className="text-xl font-bold mb-5">
                            <FaGift className="inline text-yellow-500 mr-2" />
                            Wallet Offers
                        </h2>

                        <div className="bg-yellow-50 p-5 rounded-xl mb-4">

                            <h3 className="font-bold text-rose-800">
                                🎉 Special Wallet Offer
                            </h3>

                            <p className="text-sm text-gray-600 mt-2">
                                Get up to 10% extra rewards on eligible top-ups.
                            </p>

                        </div>

                        <div className="bg-pink-50 p-5 rounded-xl">

                            <h3 className="font-bold text-rose-800">
                                ❤️ Foodie Special
                            </h3>

                            <p className="text-sm text-gray-600 mt-2">
                                Enjoy exclusive offers on eligible food orders.
                            </p>

                        </div>

                    </div>

                </div>

            )}


            {/* REDEEM MODAL */}

            {showRedeem && (

                <div className="fixed inset-0 z-50 bg-black/60
                flex justify-center items-center p-4">

                    <div className="bg-white w-full max-w-md
                    rounded-2xl p-8 relative text-center">

                        <button onClick={closeAll}
                        className="absolute right-5 top-5">
                            <FaTimes />
                        </button>

                        <FaGift className="text-6xl text-yellow-500 mx-auto mb-4" />

                        <h2 className="text-2xl font-bold">
                            Redeem Rewards
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Your exclusive Delight Biryani rewards are coming soon!
                        </p>

                        <div className="bg-yellow-50 rounded-xl p-4 mt-6">

                            <FaStar className="text-yellow-500 text-3xl mx-auto" />

                            <p className="font-bold mt-2">
                                Foodie Rewards
                            </p>

                            <p className="text-sm text-gray-500">
                                Earn points on eligible orders.
                            </p>

                        </div>

                    </div>

                </div>

            )}


            {/* SUCCESS MODAL */}

            {success && (

                <div className="fixed inset-0 z-[60] bg-black/60
                flex justify-center items-center p-4">

                    <div className="bg-white rounded-2xl
                    p-8 text-center max-w-sm w-full">

                        <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />

                        <h2 className="text-2xl font-bold">
                            Money Added!
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Your wallet balance is ₹
                            {balance.toLocaleString("en-IN")}
                        </p>

                        <button
                            onClick={closeAll}
                            className="bg-[#a00040] text-white
                            px-10 py-3 rounded-xl mt-6 font-bold"
                        >
                            Done
                        </button>

                    </div>

                </div>

            )}

        </div>

    );
};

export default Wallet;