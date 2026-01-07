const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Razorpay = require("razorpay");

const User = require("./models/User");
const Food = require("./models/Food");
const Order = require("./models/Order");
const { verifyToken, isAdmin } = require("./middleware/auth");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://lakshitaduttsharma2003:admin123@cluster0.holmuhv.mongodb.net/blogDB?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ---------- AUTH ---------- */
app.post("/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.json({ message: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const role = email === "admin@gmail.com" ? "admin" : "user";

  await User.create({ name, email, password: hashed, role });
  res.json({ message: "Signup successful" });
});

app.post("/auth/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(401).json({ message: "Wrong password" });

  const token = jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    "SECRET_KEY"
  );

  res.json({ token, user });
});

/* ---------- FOODS ---------- */
app.get("/foods", async (req, res) => {
  res.json(await Food.find());
});

/* ---------- REVIEWS ---------- */
app.post("/review/:id", verifyToken, async (req, res) => {
  const food = await Food.findById(req.params.id);
  food.ratings.push(req.body);
  await food.save();
  res.json({ message: "Review added" });
});

/* ---------- ORDERS ---------- */
app.post("/orders", verifyToken, async (req, res) => {
  const order = await Order.create({
    items: req.body.items,
    total: req.body.total,
    userEmail: req.user.email
  });
  res.json(order);
});

app.get("/orders", verifyToken, isAdmin, async (req, res) => {
  res.json(await Order.find());
});

app.put("/orders/:id", verifyToken, isAdmin, async (req, res) => {
  await Order.findByIdAndUpdate(req.params.id, { status: "Delivered" });
  res.json({ message: "Order delivered" });
});

/* ---------- PAYMENT ---------- */
const razorpay = new Razorpay({
  key_id: "YOUR_KEY_ID",
  key_secret: "YOUR_SECRET"
});

app.post("/payment", async (req, res) => {
  const order = await razorpay.orders.create({
    amount: req.body.amount * 100,
    currency: "INR"
  });
  res.json(order);
});

app.listen(5000, () => console.log("Server running on 5000"));
