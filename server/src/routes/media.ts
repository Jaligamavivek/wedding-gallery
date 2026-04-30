import { Router } from "express";
import multer from "multer";
import { uploadMedia, getAllMedia, deleteMedia } from "../controllers/mediaController";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.post("/upload", upload.single("file"), uploadMedia);
router.get("/media", getAllMedia);
router.delete("/media/:id", deleteMedia);

export default router;
