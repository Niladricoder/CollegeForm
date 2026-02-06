const express = require("express");
const Student = require("../models/student");
const cors = require("cors");

const app = express();

// middleware
app.use(cors()); 
app.use(express.json());

// test route
app.get("/", (req, res) => {
    res.send("Server is running");
});

// store student data
app.post("/add-user", async (req, res) => {
    const { name, section, roll, year } = req.body;

    if (!name || !section || !roll || !year) {
        return res.status(400).json({ message: "All fields required" });
    }

    const student = await Student.create({ name, section, roll, year });

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});


module.exports = app;
