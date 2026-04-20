require("dotenv").config();

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const connectDB = require("./config/db");
const Student = require("./models/Student");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

/* 🔮 Predict + Store */
app.post("/predict", async (req, res) => {
  try {
    const mlRes = await axios.post("http://127.0.0.1:8000/predict", req.body);

    let riskLabel = "";
    if (mlRes.data.risk === 0) riskLabel = "LOW";
    else if (mlRes.data.risk === 1) riskLabel = "MEDIUM";
    else riskLabel = "HIGH";

    const student = new Student({
      ...req.body,
      risk: riskLabel
    });

    await student.save();

    res.json({ risk: riskLabel });

  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

/* 📊 Get All Records */
app.get("/students", async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

/* ❌ Delete Record */
app.delete("/student/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);