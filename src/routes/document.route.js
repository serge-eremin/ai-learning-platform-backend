import express from "express";

import {
  uploadDocument,
  getDocuments,
} from "../controllers/document.controller.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../config/multer.js";

const router = express.Router();

// All routes protected
router.use(protect);

// router.post("/upload", upload.single("file"), uploadDocument);
router.get("/", getDocuments);

export default router;
