require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");


const studentRoutes = require("./routes/studentRoutes");
const companyRoutes = require("./routes/companyRoutes");
const placementDriveRoutes = require("./routes/placementDriveRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Placement Management System API is running");
});

app.use("/api/students", studentRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/placement-drives", placementDriveRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});