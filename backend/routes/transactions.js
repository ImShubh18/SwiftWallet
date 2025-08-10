const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");

// ✅ Get all transactions (public for now, later filter by user)
router.get("/", async (req, res) => {
  try {
    let filter = {};
    
    // If auth is added later, filter by userId
    if (req.user && req.user.id) {
      filter.userId = req.user.id;
    }

    const transactions = await Transaction.find(filter).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    console.error("❌ Error fetching transactions:", error.message);
    res.status(500).json({ message: "Error fetching transactions" });
  }
});

// ✅ Create a new transaction
router.post("/", async (req, res) => {
  try {
    const { amount, description } = req.body;

    if (!amount || !description) {
      return res.status(400).json({ message: "Amount and description are required" });
    }

    const newTransaction = new Transaction({
      amount,
      description,
      userId: req.user?.id || null // will work later when you have auth
    });

    await newTransaction.save();
    res.status(201).json(newTransaction);
  } catch (error) {
    console.error("❌ Error creating transaction:", error.message);
    res.status(500).json({ message: "Error creating transaction" });
  }
});

// ✅ Delete a transaction by ID
router.delete("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    res.json({ message: "Transaction deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting transaction:", error.message);
    res.status(500).json({ message: "Error deleting transaction" });
  }
});

module.exports = router;
