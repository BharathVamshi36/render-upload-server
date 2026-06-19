const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

// Configure where uploaded files are stored
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Home route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Upload route
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    success: true,
    filename: req.file.filename
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});