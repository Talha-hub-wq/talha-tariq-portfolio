#!/bin/bash

# Talha Tariq Portfolio - Automated Setup Script
# This script sets up and deploys your portfolio to Vercel

echo "🚀 Starting Portfolio Setup..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local file not found"
    echo "📧 Please create .env.local with your Formspree ID:"
    echo "   NEXT_PUBLIC_FORMSPREE_ID=your_id_here"
    echo ""
    echo "   Get your ID from: https://formspree.io"
    echo ""
fi

# Ask if user wants to build
read -p "Do you want to test the build? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🔨 Building project..."
    npm run build
    if [ $? -eq 0 ]; then
        echo "✅ Build successful!"
    else
        echo "❌ Build failed"
        exit 1
    fi
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Run 'npm run dev' to start development server"
echo "2. Visit http://localhost:3000"
echo "3. Push code to GitHub: git push"
echo "4. Deploy to Vercel: https://vercel.com/new"
echo ""
