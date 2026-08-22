require("dotenv").config();

const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({
        status: true,
        message: "PRIME TECH SMS Backend is running"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

