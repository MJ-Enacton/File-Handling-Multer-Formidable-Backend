import express from "express";
import multer from "multer";
import path from "path";

const app = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "multer-uploads/");
  },
  filename: (req, file, cb) => {
    const sanitizedName = file.originalname.replace(/\s+/g, "-");
    cb(null, Date.now() + "-" + sanitizedName);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type"), false);
  }
};

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  }
});

app.use("/multer-uploads", express.static(path.join(process.cwd(), "multer-uploads")));

app.post("/upload", upload.single("file"), (req, res) => {
  const imageURL = `${req.protocol}://${req.get("host")}/multer-uploads/${req.file.filename}`;
  res.send(imageURL);
});

app.post("/multiple-uploads", upload.array("files", 5), (req, res) => {
  const imageURL = req.files.map(file => {
    return `${req.protocol}://${req.get("host")}/multer-uploads/${file.filename}`;
  });
  res.send(imageURL);
});

app.post("/mixed-uploads", upload.fields([{ name: "image" }, { name: "files" }]), (req, res) => {
  const imageURL = req.files.image.map(file => {
    return `${req.protocol}://${req.get("host")}/multer-uploads/${file.filename}`;
  });
  const filesURL = req.files.files.map(file => {
    return `${req.protocol}://${req.get("host")}/multer-uploads/${file.filename}`;
  });
  res.send({imageURL, filesURL});
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
