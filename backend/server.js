require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ===== ROUTES =====
const taskRoutes = require("./routes/taskRoutes");
app.use("/tasks", taskRoutes);

// ===== HEALTH CHECK =====
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// ===== ABOUT PAGE =====
app.get("/about", (req, res) => {
  res.send(`
    <h1>${process.env.APP_NAME}</h1>
    <h2>Thông tin sinh viên</h2>
    <p><b>Họ tên:</b> Nguyễn Thị Yến Nhi</p>
    <p><b>MSSV:</b> 2251220218 </p>
    <p><b>Lớp:</b> 22CT2</p>
  `);
});

// ===== ROOT TEST =====
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

// ===== CONNECT DATABASE =====
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ DB Error:", err));

// ===== START SERVER =====
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});