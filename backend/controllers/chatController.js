
const axios = require("axios");
const Food = require("../models/Foods");

const sendChatMessage = async (req, res) => {
    try {
        const { message } = req.body;

        // 1. Validate customer message
        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a message"
            });
        }

        const customerMessage = message.trim();

        if (customerMessage.length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Message cannot exceed 1000 characters"
            });
        }

        // 2. Fetch available foods from MongoDB
        const foods = await Food.find({
            isAvailable: true
        }).select("name category price description");

        // 3. Convert message to lowercase
        const lowerMessage = customerMessage.toLowerCase();

        // 4. Detect food category
        let categoryMatch = null;

        if (
            /\bnon[\s-]?veg\b/.test(lowerMessage) ||
            /\bchicken\b/.test(lowerMessage) ||
            /\bmeat\b/.test(lowerMessage)
        ) {
            categoryMatch = "nonveg";
        } else if (
            /\bveg\b|\bvegetarian\b/.test(lowerMessage)
        ) {
            categoryMatch = "veg";
        } else if (
            /\bpaneer\b/.test(lowerMessage)
        ) {
            categoryMatch = "paneer";
        } else if (
            /\brolls?\b/.test(lowerMessage)
        ) {
            categoryMatch = "rolls";
        }

        // 5. Detect above-price requests
        const aboveMatch = customerMessage.match(
            /\b(?:above|over|more than|greater than|higher than)\s*₹?\s*(\d+)|(?:₹\s*(\d+)|(\d+)\s*(?:rupees?|rs\.?))\s*(?:and\s*)?(?:above|over)/i
        );

        // 6. Detect below-price requests
        const belowMatch = customerMessage.match(
            /\b(?:under|below|less than|within|upto|up to)\s*₹?\s*(\d+)|(?:₹\s*(\d+)|(\d+)\s*(?:rupees?|rs\.?))\s*(?:and\s*)?(?:under|below)/i
        );

        // 7. Detect exact-price requests
        const exactMatch = customerMessage.match(
            /\b(?:for|of|costing|priced at|worth|exactly)\s*₹?\s*(\d+)|₹\s*(\d+)\s*(?:food|item|dish)?|(\d+)\s*(?:rupees?|rs\.?)\s*(?:food|item|dish)?|\b(?:i want|show me|get me)\s+(?:a\s+)?(\d+)\s+food\b/i
        );

        console.log("Customer Message:", customerMessage);
        console.log("Detected Category:", categoryMatch);
        console.log("Above Match:", aboveMatch);
        console.log("Below Match:", belowMatch);
        console.log("Exact Match:", exactMatch);

        // 8. Apply category and price filters together
        const hasPriceCondition =
            Boolean(aboveMatch || belowMatch || exactMatch);

        if (categoryMatch || hasPriceCondition) {

            let filteredFoods = [...foods];

            // Category filtering
            if (categoryMatch) {
                filteredFoods = filteredFoods.filter((food) => {
                    const foodCategory = food.category
                        .toLowerCase()
                        .replace(/[\s-]/g, "");

                    if (categoryMatch === "veg") {
                        return foodCategory === "veg" ||
                            foodCategory === "vegetarian";
                    }

                    return foodCategory === categoryMatch;
                });
            }

            let priceDescription = "";

            // Above price filtering
            if (aboveMatch) {
                const price = Number(
                    aboveMatch[1] || aboveMatch[2] || aboveMatch[3]
                );

                filteredFoods = filteredFoods.filter(
                    (food) => food.price > price
                );

                priceDescription = `above ₹${price}`;
            }

            // Below price filtering
            else if (belowMatch) {
                const price = Number(
                    belowMatch[1] || belowMatch[2] || belowMatch[3]
                );

                filteredFoods = filteredFoods.filter(
                    (food) => food.price < price
                );

                priceDescription = `below ₹${price}`;
            }

            // Exact price filtering
            else if (exactMatch) {
                const price = Number(
                    exactMatch[1] ||
                    exactMatch[2] ||
                    exactMatch[3] ||
                    exactMatch[4]
                );

                filteredFoods = filteredFoods.filter(
                    (food) => food.price === price
                );

                priceDescription = `priced exactly at ₹${price}`;
            }

            // Prepare response
           // Prepare response
const categoryDescription =
    categoryMatch === "nonveg"
        ? "non-vegetarian"
        : categoryMatch === "veg"
        ? "vegetarian"
        : categoryMatch || "";

const description = [
    categoryDescription,
    priceDescription
].filter(Boolean).join(" food ");

const recommendations = filteredFoods
    .map((food, index) =>
        `${index + 1}. ${food.name} - ₹${food.price}\nDescription: ${food.description}`
    )
    .join("\n\n");

return res.status(200).json({
    success: true,
    reply: filteredFoods.length > 0
        ? `Here are the available ${description} options:\n\n${recommendations}`
        : `Sorry! No ${description} options are currently available.`,
    menuCount: filteredFoods.length
});
        }

        // 9. Convert MongoDB menu into readable text
        const menu = foods.map((food, index) => {
            return `${index + 1}. ${food.name}
Category: ${food.category}
Price: ₹${food.price}
Description: ${food.description}`;
        }).join("\n\n");

        // 10. Prepare AI prompt
        const prompt = `
You are the official AI food assistant for Delight Biryani Store.

Your responsibilities:
1. Help customers choose food.
2. Recommend food according to their preferences.
3. Suggest vegetarian and non-vegetarian options.
4. Answer questions about available menu items.

IMPORTANT RULES:
- Recommend ONLY food items from the menu below.
- Use exact food names and prices.
- Never invent food items or prices.
- Never claim an item is popular, best-selling or highly rated unless this information is provided.
- Do not invent ingredients or offers.
- If no suitable item exists, politely say so.
- Be friendly, helpful and concise.
- Do not claim that an order has been placed.

AVAILABLE MENU:
${menu || "Currently no food items are available."}

CUSTOMER MESSAGE:
${customerMessage}

Provide your answer:
`;

        // 11. Send request to local Ollama AI
        const response = await axios.post(
            "http://localhost:11434/api/generate",
            {
                model: "llama3.2",
                prompt: prompt,
                stream: false
            },
            {
                timeout: 120000
            }
        );

        const reply = response.data.response;

        // 12. Return AI response
        return res.status(200).json({
            success: true,
            reply: reply,
            menuCount: foods.length
        });

    } catch (error) {
        console.error("OLLAMA CHATBOT ERROR:", error.message);

        return res.status(500).json({
            success: false,
            message: "AI chatbot failed",
            error: error.message
        });
    }
};

module.exports = {
    sendChatMessage
};
