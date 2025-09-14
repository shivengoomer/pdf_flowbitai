# PDF FlowbitAI - Invoice Processing System

A full-stack application for uploading, viewing, and extracting data from PDF invoices using AI.

## Features

- 📄 PDF Upload and Viewing
- 🤖 AI-powered Invoice Data Extraction (Gemini/Groq)
- ✏️ Invoice Data Editing
- 💾 Invoice Storage and Management
- 🔍 Search Functionality

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Database**: MongoDB
- **File Upload**: Multer
- **PDF Processing**: react-pdf

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install API dependencies
cd apps/api
npm install

# Install Web dependencies
cd ../web
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `apps/api` directory:

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/invoice-app
DB_NAME=invoice-app
NODE_ENV=development
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

### 4. Start the Applications

#### Option 1: Start both apps simultaneously
```bash
npm run dev
```

#### Option 2: Start apps individually
```bash
# Terminal 1 - Start API server
npm run dev:api

# Terminal 2 - Start Web app
npm run dev:web
```

### 5. Access the Application

- **Web App**: http://localhost:3000
- **API Server**: http://localhost:4000

## Usage

1. **Upload PDF**: Navigate to the invoices page and upload a PDF file
2. **View PDF**: The uploaded PDF will be displayed in the viewer
3. **Extract Data**: Click "Extract with Gemini" or "Extract with Groq" to extract invoice data
4. **Edit Data**: Review and edit the extracted invoice information
5. **Save Invoice**: Save the processed invoice to the database

## API Endpoints

- `POST /upload` - Upload PDF file
- `POST /extract` - Extract invoice data from uploaded PDF
- `GET /invoices` - Get all invoices
- `POST /invoices` - Create new invoice
- `PUT /invoices/:id` - Update invoice
- `DELETE /invoices/:id` - Delete invoice

## Project Structure

```
pdf_flowbitai/
├── apps/
│   ├── api/                 # Express.js API server
│   │   ├── upload/          # File upload routes
│   │   ├── extract/         # Data extraction routes
│   │   ├── invoices/        # Invoice CRUD routes
│   │   └── lib/            # API utilities
│   └── web/                # Next.js web application
│       ├── app/            # App router pages
│       ├── components/     # React components
│       └── lib/           # Client-side utilities
├── package.json           # Root package.json
└── turbo.json            # Turborepo configuration
```

## Development

The project uses Turborepo for monorepo management. You can run commands for specific apps:

```bash
# Run web app only
turbo run dev --filter=web

# Run API only
turbo run dev --filter=api

# Build all apps
turbo run build
```

## Troubleshooting

1. **MongoDB Connection Issues**: Ensure MongoDB is running and the connection string is correct
2. **File Upload Issues**: Check file size limits (25MB max) and file type (PDF only)
3. **Port Conflicts**: Make sure ports 3000 and 4000 are available
4. **Dependencies**: Run `npm install` in both app directories if you encounter module errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
