#!/bin/bash

# CYGNOVA NEXUS V6 ULTRA - Process Flow UI Startup

echo "🚀 CYGNOVA NEXUS V6 ULTRA - Process Flow UI"
echo "==========================================="

cd "$(dirname "$0")" || exit 1

# Check if we're in the frontend directory
if [ ! -f "package.json" ]; then
  echo "❌ Please run this script from the frontend directory"
  exit 1
fi

# Option 1: Development mode
if [ "$1" == "dev" ]; then
  echo "📡 Starting development server..."
  npm run dev
  exit 0
fi

# Option 2: Production build + serve
if [ "$1" == "prod" ] || [ "$1" == "" ]; then
  echo "🔨 Building production bundle..."
  npm run build

  if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📝 To start the server:"
    echo "   npm run start"
  else
    echo "❌ Build failed"
    exit 1
  fi
  exit 0
fi

echo "Usage:"
echo "  ./start.sh dev      - Start development server"
echo "  ./start.sh prod     - Build for production"
echo "  ./start.sh          - Same as prod"
