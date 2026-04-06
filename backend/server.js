const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/test");

const Test = mongoose.model("Test", { name: String });

app.get("/", async (req, res) => {
    const data = await Test.find();
    res.json(data);
});

app.get("/add", async (req, res) => {
    await Test.create({ name: "Hello DevOps" });
    res.send("Data Added");
});

app.listen(5000, () => {
    console.log("Backend running on port 5000");
});
