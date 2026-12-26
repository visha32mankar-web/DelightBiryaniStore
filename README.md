# 🍛 Delight Biryani Store

### A Full-Stack Online Food Ordering and Restaurant Management System

Delight Biryani Store is a MERN Stack-based food ordering web application that allows customers to explore food items, add products to their cart, place orders, and manage their profiles.

The application also includes an Admin Panel designed to manage food menus, customer orders, offers, customers, and feedback through a centralized dashboard.

---

# Project Overview

Delight Biryani Store provides two separate interfaces:

### 👤 Customer Panel
- User Registration and Login
- Email and OTP Authentication
- Browse Food Menu
- Search Food Items
- Food Categories
- Add to Cart and Wishlist
- Place Orders
- Multiple Payment Options
- User Profile Management
- Order Management
- Feedback and Reviews

### 👨‍💼 Admin Panel
- Secure Admin Login
- Interactive Admin Dashboard
- Manage Food Items (Add, Edit, Delete)
- Manage Food Categories
- Manage Customer Orders
- Update Order Status
- Manage Offers and Discounts
- View Customer Details
- Manage Customer Feedback
- Sales Reports and Analytics
- Inventory and Stock Management
- Notifications

---
## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- Bootstrap
- React Router DOM
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB
- Mongoose

### Authentication & Security
- JWT Authentication
- OTP Verification
- Password Hashing
- Role-Based Access Control

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman
- MongoDB Compass
- Vite

---

## 📂 Project Structure

```text
Delight-Biryani-Store/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── admin/
│       ├── context/
│       ├── services/
│       ├── assets/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── server.js
│   └── .env
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Project

```bash
cd Delight-Biryani-Store
```

### Step 3: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 4: Run Frontend

```bash
npm run dev
```

### Step 5: Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### Step 6: Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add other credentials required by your configured email, OTP and payment services.

### Step 7: Run Backend

```bash
npm start
```

## 🗄️ Database

MongoDB is used to store application information, including:

- User Details
- Admin Details / Roles
- Food Items
- Food Categories
- Customer Orders
- Offers and Coupons
- Customer Feedback
- Payment Information

---

## 🔐 Authentication

The application uses authentication and authorization to protect user and admin functionality.

- Customer Registration and Login
- OTP Verification
- JWT-Based Authentication
- Protected Routes
- Admin Role Verification

---

## 📊 Admin Dashboard

The Admin Dashboard is designed to provide:

- Total Orders
- Total Revenue
- Total Customers
- Total Menu Items
- Pending Orders
- Recent Orders
- Sales Overview
- Best-Selling Food Items
- Order Status Tracking

---

## 🎯 Project Objectives

1. Develop a user-friendly online food ordering platform.
2. Provide secure customer authentication.
3. Simplify restaurant order management.
4. Provide centralized menu and offer management.
5. Improve customer experience through dynamic features.
6. Provide an interactive admin dashboard.

---

## 🔮 Future Enhancements

- Real-Time Order Tracking
- Online Payment Gateway Integration
- Live Delivery Partner Tracking
- Advanced Sales Analytics
- Automated Notifications
- Advanced Inventory Management

---

## 👩‍💻 Developer

**Vishakha Mankar**

MERN Stack Developer

**Project:** Delight Biryani Store

**Technologies:** React.js | Node.js | Express.js | MongoDB
