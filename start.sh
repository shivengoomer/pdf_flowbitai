#!/bin/bash

# PDF FlowbitAI Startup Script

echo "🚀 Starting PDF FlowbitAI..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first:"
    echo "   mongod"
    echo ""
    echo "   Or use MongoDB Atlas and update the connection string in apps/api/.env"
    echo ""
fi

# Create .env file if it doesn't exist
if [ ! -f "apps/api/.env" ]; then
    echo "📝 Creating .env file for API..."
    cat > apps/api/.env << EOF
PORT=4000
MONGODB_URI=mongodb://localhost:27017/invoice-app
DB_NAME=invoice-app
NODE_ENV=development
EOF
    echo "✅ Created apps/api/.env"
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing root dependencies..."
    npm install
fi

if [ ! -d "apps/api/node_modules" ]; then
    echo "📦 Installing API dependencies..."
    cd apps/api && npm install && cd ../..
fi

if [ ! -d "apps/web/node_modules" ]; then
    echo "📦 Installing Web dependencies..."
    cd apps/web && npm install && cd ../..
fi

echo ""
echo "🎯 Starting both applications..."
echo "   Web App: http://localhost:3000"
echo "   API Server: http://localhost:4000"
echo ""
echo "Press Ctrl+C to stop both applications"
echo ""

# Start both applications
npm run dev
