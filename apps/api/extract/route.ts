import express from "express";
import { ObjectId } from "mongodb";

const { Router } = express;
type Request = express.Request;
type Response = express.Response;

const router = Router();

// Extract data from uploaded PDF
router.post("/", async (req: Request, res: Response) => {
  try {
    const { fileId, model } = req.body;
    if (!fileId) {
      return res.status(400).json({ error: "Missing fileId" });
    }

    const db = req.db!;
    const doc = await db.collection("documents").findOne({ _id: new ObjectId(fileId) });

    if (!doc) return res.status(404).json({ error: "Document not found" });

    // 🔮 Mock AI extraction (replace with Gemini/Groq call)
    const extractedData = {
      vendor: {
        name: "ABC Corporation",
        address: "123 Business St, City, State 12345",
        taxId: "12-3456789"
      },
      invoice: {
        number: "INV-001",
        date: "2024-01-15",
        currency: "USD",
        subtotal: 1000.00,
        taxPercent: 8.5,
        total: 1085.00,
        poNumber: "PO-2024-001",
        poDate: "2024-01-10",
        lineItems: [
          {
            description: "Web Development Services",
            unitPrice: 500.00,
            quantity: 2,
            total: 1000.00
          }
        ]
      }
    };

    res.json(extractedData);
  } catch (err: any) {
    console.error('Extract error:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
