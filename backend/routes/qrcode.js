const express = require("express");
const QRCode = require("qrcode");
const router = express.Router();

router.get("/generate", async (req, res) => {
  try {
    const qrData = `${process.env.FRONTEND_URL}/pay/${req.user.id}`;
    const qrImage = await QRCode.toDataURL(qrData);
    res.json({ qrImage });
  } catch (error) {
    res.status(500).json({ message: "Error generating QR code" });
  }
});

module.exports = router;
