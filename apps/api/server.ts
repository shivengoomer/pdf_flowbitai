import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient, type Db } from "mongodb";

// Routes
import  uploadRoutes from "./upload/route";
import  extractRoutes from "./extract/route.ts";
import  invoiceRoutes from "./invoices/route.ts";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// MongoDB connection
let db: Db;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/invoice-app";
const DB_NAME = process.env.DB_NAME || "invoice-app";

async function connectToDatabase(): Promise<Db> {
  if (db) return db;
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db(DB_NAME);
  return db;
}

// Extend Express Request type to include db
declare global {
  namespace Express {
    interface Request {
      db?: Db;
    }
  }
}

// Attach db to every request
app.use(async (req: Request, res: Response, next: NextFunction) => {
  try {
    req.db = await connectToDatabase();
    next();
  } catch (err) {
    next(err);
  }
});

// Health check
app.get("/", (req: Request, res: Response) => {
  res.json({ status: "API running" });
});

// API routes
app.use("/upload", uploadRoutes);
app.use("/extract", extractRoutes);
app.use("/invoices", invoiceRoutes);

// Global error handler
app.use(
  (error: any, req: Request, res: Response, next: NextFunction) => {
    console.error(error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
