const express = require("express");
const axios = require("axios");

const app = express();

app.get("/", async (req, res) => {
    const response = await axios.get("http://backend:5000");
    res.send("<h1>Frontend</h1>" + JSON.stringify(response.data));
});

app.listen(3000, () => {
    console.log("Frontend running");
});
