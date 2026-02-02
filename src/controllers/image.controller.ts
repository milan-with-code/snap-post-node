import type { Request, Response } from "express";
import { styleImage } from "../services/image.service";

export const processImage = async (req: Request, res: Response) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        const filename = await styleImage(req.file.path);

        res.json({
            message: "Image processed",
            url: `http://localhost:5000/processed/${filename}`,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Processing failed" });
    }
};
