const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const authRoutes = require("./authRoutes");
const blogRoutes = require("./blogRoutes"); // ✅ ADD THIS LINE

dotenv.config();
const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

// ✅ Register Routes
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes); // ✅ ADD THIS LINE

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ MongoDB connected");
  app.listen(8080, () => console.log("🚀 Server running on port 8080"));
})
.catch(err => {
  console.error("❌ MongoDB connection error:", err.message);
});
