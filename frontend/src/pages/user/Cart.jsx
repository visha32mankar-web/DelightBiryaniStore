import React from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaArrowLeft } from "react-icons/fa";
import { useCart } from "../../context/CartContext";

const DELIVERY_CHARGE = 30;

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    cartTotal,
    cartCount,
    changeQuantity,
    removeFromCart,
  } = useCart();

  const items = Object.values(cartItems || {});

  const deliveryCharge = items.length > 0 ? DELIVERY_CHARGE : 0;
  const grandTotal = cartTotal + deliveryCharge;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">

      <div className="max-w-6xl mx-auto">

        <div className="flex items-center justify-between mb-8">

          <h1 className="text-3xl font-bold text-[#99003d]">
            My Shopping Cart
          </h1>

          <button
            onClick={() => navigate("/menu")}
            className="flex items-center gap-2 text-[#99003d] font-semibold"
          >
            <FaArrowLeft />
            Continue Shopping
          </button>

        </div>

        {items.length === 0 ? (

          <div className="bg-white rounded-xl shadow p-10 text-center">

            <h2 className="text-2xl font-bold mb-4">
              Your Cart is Empty!
            </h2>

            <p className="text-gray-500 mb-6">
              Add your favourite food items to continue.
            </p>

            <button
              onClick={() => navigate("/menu")}
              className="bg-[#99003d] text-white px-8 py-3 rounded-lg font-bold"
            >
              Browse Menu
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-4">

              {items.map((item) => (

                <div
                  key={item._id}
                  className="bg-white rounded-xl shadow p-5 flex flex-col sm:flex-row items-center gap-5"
                >

                  <img
                    src={
                      item.image ||
                      item.img ||
                      "/images/menu/allImg.png"
                    }
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-lg"
                  />

                  <div className="flex-1 text-center sm:text-left">

                    <h3 className="text-lg font-bold">
                      {item.name}
                    </h3>

                    <p className="text-[#99003d] font-bold mt-2">
                      ₹{item.price}
                    </p>

                    <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">

                      <button
                        type="button"
                        onClick={() => changeQuantity(item.id, -1)}
                        className="bg-gray-200 px-4 py-2 rounded-lg font-bold"
                      >
                        −
                      </button>

                      <span className="font-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => changeQuantity(item.id, 1)}
                        className="bg-gray-200 px-4 py-2 rounded-lg font-bold"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <div className="text-center">

                    <p className="font-bold text-lg mb-4">
                      ₹{item.price * item.quantity}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 flex items-center gap-2"
                    >
                      <FaTrash />
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            <div className="bg-white rounded-xl shadow p-6 h-fit">

              <h2 className="text-xl font-b old mb-5">
                Price Details
              </h2>

              <div className="flex justify-between mb-4">
                <span>Total Items</span>
                <span>{cartCount}</span>
              </div>

              <div className="flex justify-between mb-4">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="flex justify-between mb-4">
                <span>Delivery Charge</span>
                <span>₹{deliveryCharge}</span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between font-bold text-xl">
                <span>Grand Total</span>
                <span className="text-[#99003d]">
                  ₹{grandTotal}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className="w-full mt-6 bg-[#99003d] hover:bg-[#76002e] text-white py-3 rounded-lg font-bold"
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Cart;