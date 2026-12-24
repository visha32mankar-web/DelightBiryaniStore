import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import OfferPopup from "./components/OfferPopup";
import Footer from "./components/Footer";

import Home from "./pages/common/Home";
import About from "./pages/common/About";
import Feedback from "./pages/common/Feedback";
import ContactUs from "./pages/common/ContactUs";
import Menu from "./pages/common/Menu";
import Unsubscribe from "./pages/common/Unsubscribe";
import ChatBot from "./components/ChatBot";
import MyProfile from "./pages/user/MyProfile";
import Wallet from "./components/Wallet";
import Wishlist from "./components/Wishlist";
import Cart from "./pages/user/Cart"
import Checkout from "./pages/user/Checkout";
import OrderSuccess from "./pages/user/OrderSuccess";


const App = () => {
  const slides = [
    "/images/Banner1.png",
    "/images/Banner2.png",
    "/images/Banner3.png",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <OfferPopup />
      <ChatBot />
      <main className="flex-grow bg-gray-100">
        <Routes>
          <Route path="/"              element={<Home slides={slides} />} />
          <Route path="/about"         element={<About />} />
          <Route path="/menu"          element={<Menu />} />
          <Route path="/feedback"      element={<Feedback />} />
          <Route path="/contactus"     element={<ContactUs />} />
          <Route path="/unsubscribe"   element={<Unsubscribe />} />
          <Route path="/my-profile"    element={<MyProfile />} />
          <Route path="/wishlist"      element={<Wishlist />} />
          <Route path="/wallet"        element={<Wallet />} />
          <Route path="/cart"          element={<Cart />} />
          <Route path="/checkout"      element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess /> } />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
