
const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const specialistRoutes = require("./routes/specialistRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

connectDB();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/specialists", specialistRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);

app.get("/", (req,res)=>{
  res.send("BeautyBook API running");
});

const PORT = 5000;

app.listen(PORT,()=>{
  console.log("Server running on port",PORT);
});
