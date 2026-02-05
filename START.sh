#!/bin/bash

# College Management System - Quick Start Script
# This script installs dependencies and displays startup instructions

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║   COLLEGE MANAGEMENT SYSTEM - PREMIUM DASHBOARD             ║"
echo "║   Quick Start Setup Script                                  ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ ERROR: Node.js is not installed!"
    echo "📥 Please download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js is installed"
node --version
npm --version

echo ""
echo "📦 Installing Backend Dependencies..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd backend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "ℹ️  Dependencies already installed"
fi

echo ""
echo "📦 Installing Frontend Dependencies..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd ../frontend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "ℹ️  Dependencies already installed"
fi

cd ..

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 NEXT STEPS:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "1️⃣  TERMINAL 1 - Start Backend Server:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "   Backend will run on: http://localhost:5000"
echo ""
echo "2️⃣  TERMINAL 2 - Start Frontend Server:"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "   Frontend will run on: http://localhost:3000"
echo ""
echo "3️⃣  Open browser to:"
echo "   http://localhost:3000"
echo ""
echo "🔑 DEMO CREDENTIALS:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "   Student   | student@college.edu     | Password: demo123"
echo "   HOD       | hod@college.edu         | Password: demo123"
echo "   Principal | principal@college.edu   | Password: demo123"
echo "   Admin     | admin@college.edu       | Password: demo123"
echo ""
echo "📖 For detailed setup guide, read: SETUP.md"
echo ""
