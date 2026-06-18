const express = require("express");
const cors = require("cors");
const Razorpay = require("razorpay");

const app = express();
app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
  key_id: "YOUR_KEY",
  key_secret: "YOUR_SECRET",
});

app.post("/create-order", async (req, res) => {
  const options = {
    amount: 50000,
    currency: "INR",
  };

  const order = await razorpay.orders.create(options);
  res.json(order);
});

app.listen(5000, () => console.log("Server running"));