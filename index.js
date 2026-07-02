import dotenv from "dotenv"
dotenv.config()
import express from "express";
// import formidable from "formidable";
import path from "path"
// import fs from "fs/promises"
import fileRoutes from "./routes/file.js"
import connect from "./config/db.js"

connect(process.env.MONGODB_URL)

const app = express()

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// const form = formidable({
//   uploadDir: "./uploads",
//   keepExtensions: true,
// //   filter : function({name , originalFilename, mimetype}) {
// //     return mimetype && mimetype.includes("image/");
// //   }
// });

// app.post("/upload", (req, res) => {
//     form.parse(req, (err, fields, files) => {
//         if (err && err.code == 1009) {
//             res.json({message: "File size is too large"})
//             return
//         }
//         const {image} = files
//         const arr = image?.map(file => {
//             return req.protocol + "://" + req.get("host") + "/uploads/" + file.newFilename;
//         })
//         res.send(files);
//     });
// });

// app.get("/image/:filename", (req,res) => {
//     const { filename } = req.params
//     const filePath = path.join(process.cwd(), "uploads", filename)
//     res.sendFile(filePath)
// })

// app.delete("/delete/:filename", async(req, res) => {
//     const { filename } = req.params
//     const filePath = path.join(process.cwd(), "uploads", filename)
//     await fs.unlink(filePath)
//     res.send("File deleted successfully")
// })

app.use("/file", fileRoutes)

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});