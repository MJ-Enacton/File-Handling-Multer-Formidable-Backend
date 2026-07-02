import { Router } from "express"
import { handleUploadFile, handleGetAllImages, handleGetImage } from "../controllers/file.js"
const router = Router()

router.post("/", handleUploadFile)
router.get("/all", handleGetAllImages)
router.get("/image/:id", handleGetImage)

export default router