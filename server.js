require("dotenv").config();

const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

const TERMII_API_KEY = process.env.SECRET_KEY;
const TERMII_BASE_URL =
  process.env.TERMII_BASE_URL || "https://api.ng.termii.com";

const SENDER_ID = process.env.TERMII_SENDER_ID || "Termii";

// Gwajin backend
app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "PRIME TECH SMS Backend is running"
  });
});

// Aika SMS ta Termii
app.post("/send-sms", async (req, res) => {
  const { phone, message } = req.body;

  if (!phone || !message) {
    return res.status(400).json({
      status: false,
      message: "Phone and message are required"
    });
  }

  if (!TERMII_API_KEY) {
    return res.status(500).json({
      status: false,
      message: "Termii API key is not configured"
    });
  }

  try {
    const response = await axios.post(
      `${TERMII_BASE_URL}/api/sms/send`,
      {
        to: phone,
        from: SENDER_ID,
        sms: message,
        type: "plain",
        channel: "dnd",
        api_key: TERMII_API_KEY
      }
    );

    return res.status(200).json({
      status: true,
      message: "SMS request sent to Termii",
      data: response.data
    });
  } catch (error) {
    return res.status(error.response?.status || 500).json({
      status: false,
      message: "Failed to send SMS",
      error: error.response?.data || error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});