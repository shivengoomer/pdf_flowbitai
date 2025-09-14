import express from "express";
import { ObjectId } from "mongodb";

const { Router } = express;
type Request = express.Request;
type Response = express.Response;

const router = Router();

// Get all invoices
router.get("/", async (req: Request, res: Response) => {
  try {
    const db = req.db!;
    const searchQuery = req.query.q as string;
    
    let filter = {};
    if (searchQuery) {
      filter = {
        $or: [
          { "vendor.name": { $regex: searchQuery, $options: "i" } },
          { "invoice.number": { $regex: searchQuery, $options: "i" } }
        ]
      };
    }
    
    const invoices = await db.collection("invoices").find(filter).sort({ createdAt: -1 }).toArray();
    res.json(invoices);
  } catch (err: any) {
    console.error('Get invoices error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Get single invoice
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const db = req.db!;
    const invoice = await db
      .collection("invoices")
      .findOne({ _id: new ObjectId(req.params.id) });

    if (!invoice) return res.status(404).json({ error: "Invoice not found" });

    res.json(invoice);
  } catch (err: any) {
    console.error('Get invoice error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Create new invoice
router.post("/", async (req: Request, res: Response) => {
  try {
    const db = req.db!;
    const invoiceData = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection("invoices").insertOne(invoiceData);
    const newInvoice = await db.collection("invoices").findOne({ _id: result.insertedId });

    res.status(201).json(newInvoice);
  } catch (err: any) {
    console.error('Create invoice error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Update invoice
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const db = req.db!;
    const updates = {
      ...req.body,
      updatedAt: new Date()
    };

    const result = await db.collection("invoices").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updates }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    const updatedInvoice = await db.collection("invoices").findOne({ _id: new ObjectId(req.params.id) });
    res.json(updatedInvoice);
  } catch (err: any) {
    console.error('Update invoice error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Delete invoice
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const db = req.db!;
    const result = await db.collection("invoices").deleteOne({
      _id: new ObjectId(req.params.id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    res.status(204).send();
  } catch (err: any) {
    console.error('Delete invoice error:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
