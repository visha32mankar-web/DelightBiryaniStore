const Order = require("../models/Order");
const Food = require("../models/Foods");

// CREATE NEW ORDER
const createOrder = async (req, res) => {
  try {
    const {
      customer,
      address,
      items,
      paymentMethod,
      tipAmount = 0 ,
    } = req.body;

    // Validate customer details
    if (
      !customer?.name ||
      !customer?.mobile ||
      !address?.fullAddress ||
      !address?.city ||
      !address?.pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required customer details",
      });
    }

    // Validate items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
    }

    // COD only for now
    if (paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Online payment is not integrated yet",
      });
    }

    // Validate food IDs and quantities
    const validItems = items.filter(
      (item) =>
        item.foodId &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0
    );

    if (validItems.length !== items.length) {
      return res.status(400).json({
        success: false,
        message: "Invalid food item or quantity",
      });
    }

    // Get actual food details from MongoDB
    const foodIds = validItems.map((item) => item.foodId);

    const foods = await Food.find({
      _id: { $in: foodIds },
      isAvailable: true,
    });

    if (foods.length !== new Set(foodIds.map(String)).size) {
      return res.status(400).json({
        success: false,
        message: "Some food items are unavailable",
      });
    }

    // Prepare order items using database prices
    const orderItems = validItems.map((cartItem) => {
      const food = foods.find(
        (f) => f._id.toString() === cartItem.foodId.toString()
      );

      return {
        foodId: food._id.toString(),
        name: food.name,
        price: food.price,
        quantity: Number(cartItem.quantity),
        image: food.image || "",
      };
    });

    // Calculate totals on backend
    const subtotal = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const deliveryCharge = 30;
    const validTip =  Number(tipAmount);

    if(!Number.isFinite(validTip) || validTip < 0){
      return res.status(400).json({
        success: false,
        message: "Invalid tip amount",
      });
    }
    const totalAmount = subtotal + deliveryCharge;

    // Save order in MongoDB
    const newOrder = await Order.create({
      customer,
      address,
      items: orderItems,
      subtotal,
      deliveryCharge,
      tipAmount: validTip,
      totalAmount,
      paymentMethod: "COD",
      paymentStatus: "PENDING",
      orderStatus: "PLACED",
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });

  } catch (error) {
    console.error("Create Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create order",
      error: error.message,
    });
  }
};

module.exports = {
  createOrder,
};