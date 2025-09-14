import express from "express";
import multer from "multer";
import { ObjectId } from "mongodb";

const { Router } = express;
type Request = express.Request;
type Response = express.Response;

const router = Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024, // 25MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  },
});

// Upload PDF file
router.post("/", upload.single('pdf'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const db = req.db!;
    const fileId = new ObjectId().toString();
    
    // Store file metadata and buffer in database
    const result = await db.collection("documents").insertOne({
      _id: new ObjectId(fileId),
      fileName: req.file.originalname,
      fileBuffer: req.file.buffer,
      mimeType: req.file.mimetype,
      size: req.file.size,
      createdAt: new Date(),
    });

    res.json({ 
      fileId: fileId,
      fileName: req.file.originalname 
    });
  } catch (err: any) {
    console.error('Upload error:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
