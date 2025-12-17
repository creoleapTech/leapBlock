#!/bin/bash
# SQLite Database Setup Script

# Create data directory
mkdir -p data

# Install dependencies
echo "Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
  cp .env.example .env
  echo ".env file created. Please update it with your configuration."
fi

echo "✅ SQLite setup complete!"
echo "📁 Database will be created at: data/pictoblox.db"
echo "▶️  Start the backend with: npm run backend"
