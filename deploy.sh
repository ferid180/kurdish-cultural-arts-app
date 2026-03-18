#!/bin/bash

# Kurdish Cultural Arts App - Production Deployment Script
# This script prepares the application for production deployment.

echo "🚀 Starting Production Deployment Sequence..."

# 1. Backend Preparation
echo "📦 Preparing Backend..."
cd server
npm install
npm run build
echo "✅ Backend built."

# 2. Database Migration (PostgreSQL)
# Note: This requires DATABASE_URL to be set in the environment.
if [ -z "$DATABASE_URL" ]; then
    echo "⚠️  DATABASE_URL not set. Skipping prisma push."
else
    echo "🗄️  Syncing Database Schema..."
    npx prisma db push --accept-data-loss
    echo "🌱 Seeding Admin User..."
    npm run seed:admin
fi
cd ..

# 3. Frontend Preparation
echo "💻 Preparing Frontend..."
cd client
npm install --legacy-peer-deps

# Ensure VITE_API_URL is set for the build
if [ -z "$VITE_API_URL" ]; then
    echo "⚠️  VITE_API_URL not set. Build will use local fallback."
fi
npm run build
cd ..

echo "🎉 Deployment Readiness Complete!"
echo "------------------------------------------------"
echo "Next Steps:"
echo "1. Upload 'server/' to Railway/Render."
echo "2. Upload 'client/dist/' to Vercel/Netlify."
echo "3. Configure env vars: DATABASE_URL, JWT_SECRET, VITE_API_URL."
echo "------------------------------------------------"
