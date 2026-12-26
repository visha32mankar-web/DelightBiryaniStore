
export const createOrder = async (orderData);
    try{
        const response = await applyTimestamps.post(
            "/orders/create",
            orderData
        );
        return response.data;
    }catch (error){
        console.log("Order API Error:", error.response?.data || error.message);
        throw error;

};

