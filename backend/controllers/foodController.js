
const Food = require("../models/Foods");

//get all foods 
const getFoods = async (req, res) => {
    try{
        const foods = await Food.find().sort({createdAt: -1});

        return res.status(200).json({
            success: true,
            count: foods.length,
            foods,
        });
    }catch(error){
        console.log("Get Foods Error:", error);

        return res.status(500).json({
            success: false,
            message: "failed to fetch foods",
            error: error.message,
        });
    }
};
module.exports = {
    getFoods,
};