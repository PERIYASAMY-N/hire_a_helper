#!/bin/bash

# HireHelper Quick Start Script
# This script sets up the entire project

echo "🚀 HireHelper - Quick Start Setup"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Backend Setup
echo "📦 Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    npm install
else
    echo "Dependencies already installed"
fi

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "⚠️  Created .env file - please fill in your credentials"
else
    echo "✅ .env file already exists"
fi

echo "✅ Backend setup complete!"
echo ""

# Frontend Setup
echo "📦 Setting up Frontend..."
cd ../frontend

if [ ! -d "node_modules" ]; then
    npm install
else
    echo "Dependencies already installed"
fi

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created .env file for frontend"
elsef
    echo "✅ .env file already exists"
fi

echo "✅ Frontend setup complete!"
echo ""

echo "=================================="
echo "✨ Setup Complete!"
echo "=================================="
echo ""
echo "Next steps:"
echo "1. Configure backend/.env with your:"
echo "   - MongoDB URI"
echo "   - Gmail credentials (email & app password)"
echo "   - Cloudinary credentials"
echo "   - JWT secret"
echo ""
echo "2. Start the backend:"
echo "   cd backend && npm run dev"
echo ""
echo "3. Start the frontend (in another terminal):"
echo "   cd frontend && npm run dev"
echo ""
echo "4. Open http://localhost:5173 in your browser"
echo ""
echo "For detailed setup instructions, see SETUP_GUIDE.md"
