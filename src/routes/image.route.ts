import express from "express";
import { processImage } from "../controllers/image.controller";
import { upload } from "../config/multer";

const router = express.Router();

router.post("/process", upload.single("image"), processImage);

export default router;
