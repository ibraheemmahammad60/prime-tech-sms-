require("dotenv").config();

const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Gwajin backend
app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "PRIME TECH SMS Backend is running"
  });
});

// Gwajin SMS endpoint
app.post("/send-sms", async (req, res) => {
  const { phone, message } = req.body;

  if (!phone || !message) {
    return res.status(400).json({
      status: false,
      message: "Phone and message are required"
    });
  }

  try {
    res.json({
      status: true,
      message: "SMS request received successfully",
      phone: phone,
      sms: message
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});