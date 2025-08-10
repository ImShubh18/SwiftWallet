  const express = require("express");
  const dotenv = require("dotenv");
  const cors = require("cors");
  // const { connectDB } = require("./index"); // from your existing file
  const connectDB = require("./index"); // now works

  dotenv.config();
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Connect to MongoDB
  connectDB();

  // Routes
  app.use("/transactions", require("./routes/transactions"));
  app.use("/profile", require("./routes/profile"));
  app.use("/qrcode", require("./routes/qrcode"));
  app.use("/auth", require("./routes/auth"));

  // Test route
  app.get("/", (req, res) => {
    res.send("SwiftWallet API is running...");
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
