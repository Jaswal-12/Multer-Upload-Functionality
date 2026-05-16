const express = require("express");
const path = require("path");
const multer = require("multer");
const fs = require("fs");

const app = express();
const PORT = 8000;

// -------------------- UPLOAD FOLDER --------------------
const uploadPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

// -------------------- VIEW ENGINE --------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// -------------------- MIDDLEWARE --------------------
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// -------------------- MULTER CONFIG --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// -------------------- ROUTES --------------------

// Home page
app.get("/", (req, res) => {
  res.render("homepage");
});

// File upload route
app.post("/upload", upload.single("profileImage"), (req, res) => {
  console.log("🔥 ROUTE HIT");

  console.log("FILE:", req.file);
  console.log("BODY:", req.body);

  if (!req.file) {
    return res.status(400).send("❌ No file uploaded");
  }

  res.send("✅ File uploaded successfully");
});

// -------------------- SERVER START --------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log("Upload folder:", uploadPath);
});