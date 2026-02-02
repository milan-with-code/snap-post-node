import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import imageRoutes from "./routes/image.route";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/processed", express.static(path.join(__dirname, "../processed")));
app.use("/api/images", imageRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 SnapPost Backend running on port ${PORT}`);
});
