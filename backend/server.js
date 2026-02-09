const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const analyticsRoutes = require("./routes/analytics");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/analytics", analyticsRoutes);

mongoose.connect("mongodb://localhost:27017/adminDashboard")
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
