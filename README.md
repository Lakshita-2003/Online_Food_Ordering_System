# 🍔 Online Food Ordering System (MERN Stack)

## 📌 Project Description
A **full-stack Online Food Ordering System** built using **MongoDB, Express.js, React (Vite), and Node.js**.  
The system supports **secure authentication, Razorpay payments, admin dashboard, order tracking, and ratings & reviews**.

---

## 🚀 Features

### 👤 User Features
- Signup & Login (JWT Authentication)
- Browse Food Items
- Add to Cart
- Place Orders
- Razorpay Payment Gateway
- Track Order Status
- Ratings & Reviews

### 🛠️ Admin Features
- Secure Admin Login
- Add / Update / Delete Food Items
- View All Orders
- Update Order Status (Pending → Delivered)
- Manage Reviews

---

## 🧰 Tech Stack

### 🌐 Frontend
- React (Vite)
- Axios
- React Router DOM
- Context API
- Razorpay Checkout

### ⚙️ Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt.js
- Razorpay API

---

## 📁 Project Structure

Online_Food_Ordering_System/
│
├── backend/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── server.js
│ └── .env
│
├── frontend/
│ ├── src/
│ ├── public/
│ └── vite.config.js
│
└── README.md

yaml
Copy code

---

## ⚙️ Backend Setup

### 1️⃣ Install Dependencies
```bash
cd backend
npm install
2️⃣ Create .env File
env
Copy code
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
3️⃣ Start Backend Server
bash
Copy code
node server.js
Backend runs at:

arduino
Copy code
http://localhost:5000
🎨 Frontend Setup
1️⃣ Install Dependencies
bash
Copy code
cd frontend
npm install
2️⃣ Start Frontend
bash
Copy code
npm run dev
Frontend runs at:

arduino
Copy code
http://localhost:5173
🔐 Authentication & Security
Passwords encrypted using bcrypt

JWT token-based authentication

Protected routes for users & admin

Role-based admin authorization

💳 Razorpay Payment Flow
Frontend sends order amount

Backend creates Razorpay order

Razorpay checkout opens

Payment verified

Order saved in database

📦 Order Tracking System
Default status: Pending

Admin updates status to Delivered

User sees live order updates

⭐ Ratings & Reviews
Users submit ratings & reviews

Reviews stored per food item

Average rating displayed on UI

🛡️ Security Features
JWT Secure APIs

Role-Based Access Control

Password Hashing

Secure Payment Gateway

🧪 Common Errors & Solutions
❌ Error: ECONNREFUSED 127.0.0.1:5000
✔ Backend server not running

❌ Error: Cannot POST /auth/signup
✔ API route missing or incorrect URL

❌ Error: JSX Adjacent Elements
✔ Wrap components inside <>...</>

📌 Future Enhancements
Email Notifications

Order History

Coupon System

Image Upload (Cloudinary)

Deployment (Render / Vercel)

👩‍💻 Author
Lakshita Sharma
Beginner-Friendly MERN Stack Project 🚀

⭐ Support
If you like this project, please give it a ⭐ on GitHub!

Copy code
