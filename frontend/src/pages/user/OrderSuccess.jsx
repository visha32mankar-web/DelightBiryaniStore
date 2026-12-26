import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order;

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">
          No order information found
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

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">

      <div className="bg-white max-w-7xl w-full rounded-2xl shadow-lg p-8">

        <div className="text-center mb-8">

          <div className="text-6xl mb-4">✅</div>

          <h1 className="text-3xl font-bold text-green-700">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-2">
            Thank you for ordering with Delight Biryani Store.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          {/* ORDER DETAILS - LEFT SIDE */}
          <div className="border rounded-xl p-5">

            <h2 className="text-xl font-bold mb-4">
              Order Details
            </h2>

            <p className="mb-3 break-all">
              <strong>Order ID:</strong> {order._id}
            </p>

            <p className="mb-3">
              <strong>Customer:</strong> {order.customer?.name}
            </p>

            <p className="mb-3">
              <strong>Mobile:</strong> {order.customer?.mobile}
            </p>

            <p className="mb-3">
              <strong>Payment Method:</strong> {order.paymentMethod}
            </p>

            <p className="mb-3">
              <strong>Payment Status:</strong> {order.paymentStatus}
            </p>

            <p className="mb-3">
              <strong>Order Status:</strong> {order.orderStatus}
            </p>

          </div>


          {/* ORDERED ITEMS - RIGHT SIDE */}
          <div className="border rounded-xl p-5">

            <h2 className="text-xl font-bold mb-4">
              Ordered Items
            </h2>

            {order.items?.map((item, index) => (

              <div
                key={item.foodId || index}
                className="flex justify-between items-center gap-3 mb-3"
              >

                <span>
                  {item.name} × {item.quantity}
                </span>

                <span className="font-semibold whitespace-nowrap">
                  ₹{item.price * item.quantity}
                </span>

              </div>

            ))}

            <hr className="my-4" />

            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>

            <div className="flex justify-between mb-2">
              <span>Delivery Charge</span>
              <span>₹{order.deliveryCharge}</span>
            </div>

            <div className="flex justify-between font-bold text-xl border-t pt-4">
              <span>Total Amount</span>
              <span>₹{order.totalAmount}</span>
            </div>

          </div>

        </div>

        <div className="text-center">

          <p className="text-gray-600 mb-5">
            Your order has been received. We will process it shortly.
          </p>

          <button
            onClick={() => navigate("/menu")}
            className="bg-[#99003d] hover:bg-[#76002e] text-white px-8 py-3 rounded-lg font-bold"
          >
            Continue Shopping
          </button>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;