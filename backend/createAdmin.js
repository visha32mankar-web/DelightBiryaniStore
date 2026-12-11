const mongoose = require("mongoose");
const User = require("./models/User");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");
        console.log("Database:", mongoose.connection.name);
        console.log("Collection:", User.collection.name);
        console.log("MongoDB Host:", mongoose.connection.host);
        // console.log("Connected Database:", mongoose.connection.name);

        let admin = await User.findOne({
            email: process.env.ADMIN_EMAIL
        });

        if (admin) {
            admin.name = process.env.ADMIN_NAME;
            admin.password = process.env.ADMIN_PASSWORD;
            admin.role = "admin";

            await admin.save();

            const checkAdmin = await User.findOne({
                email: process.env.ADMIN_EMAIL
            });

            console.log("Admin found in database:", checkAdmin);

            console.log("Existing admin password updated successfully!");
        } else {
            admin = await User.create({
                name: process.env.ADMIN_NAME,
                email: process.env.ADMIN_EMAIL,
                password: process.env.ADMIN_PASSWORD,
                role: "admin"
            });

            console.log("New admin account created successfully!");
        }

        console.log("Admin Email:", admin.email);
        console.log("Admin Role:", admin.role);

    } catch (error) {
        console.log("Admin Creation Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();