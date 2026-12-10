
const mongoose =  require("mongoose");
const User =require("./models/User");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});  
 console.log("Environment check:");

console.log("MONGO_URI:", process.env.MONGO_URI ? "Loaded" : "Missing");
console.log("ADMIN_EMAIL:", process.env.ADMIN_EMAIL ? "Loaded" : "Missing");
console.log("ADMIN_PASSWORD:", process.env.ADMIN_PASSWORD ? "Loaded" : "Missing");
const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        const existingAdmin = await User.findOne({
            email : process.env.ADMIN_EMAIL
        });

        if(existingAdmin){
            console.log(" This email already exists No new admin created!!!");
            return;
        }
        const admin = await User.create({
            name : process.env.ADMIN_NAME,
            email : process.env.ADMIN_EMAIL,
            password : process.env.ADMIN_PASSWORD,
            role : "admin"
        });

        console.log("Admin account Created Sucessfilly!!!");
        console.log("Admin Email:", admin.email);
        console.log("Admin Role:", admin.role);
    
    }catch(error){
        console.log("Admin Creation Error:", error.message);
    }finally{
        await mongoose.disconnect();
    }
};

createAdmin();
