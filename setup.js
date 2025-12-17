#!/usr/bin/env node

/**
 * PictoBlox Setup Script - Fixes common npm install issues
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('\n🚀 LeapBlocks Installation Setup\n');
console.log('================================\n');

try {
  // Step 1: Clean npm cache
  console.log('📦 Step 1: Cleaning npm cache...');
  execSync('npm cache clean --force', { stdio: 'inherit' });
  console.log('✅ Cache cleaned\n');

  // Step 2: Install dependencies
  console.log('📦 Step 2: Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed\n');

  // Step 3: Create data directory
  console.log('📁 Step 3: Creating data directory for SQLite...');
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
    console.log(`✅ Created: ${dataDir}\n`);
  } else {
    console.log(`✅ Directory already exists: ${dataDir}\n`);
  }

  // Step 4: Create .env if it doesn't exist
  console.log('⚙️  Step 4: Setting up environment...');
  const envFile = path.join(__dirname, '.env');
  if (!fs.existsSync(envFile)) {
    const envContent = `PORT=3001
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
`;
    fs.writeFileSync(envFile, envContent);
    console.log(`✅ Created: ${envFile}\n`);
  } else {
    console.log(`✅ .env file already exists\n`);
  }

  console.log('\n================================');
  console.log('✨ Setup Complete!\n');
  console.log('📖 Next Steps:\n');
  console.log('1. Terminal 1 - Start Backend:');
  console.log('   npm run backend\n');
  console.log('2. Terminal 2 - Start Frontend:');
  console.log('   npm run dev\n');
  console.log('3. Open browser at: http://localhost:5173\n');
  console.log('4. Click "Sign In" to create account\n');
  console.log('5. Start coding!\n');
  console.log('================================\n');

} catch (error) {
  console.error('\n❌ Setup Error:', error.message);
  console.error('\nTroubleshooting:\n');
  console.error('1. Delete node_modules: rm -r node_modules');
  console.error('2. Delete package-lock.json: rm package-lock.json');
  console.error('3. Run again: npm install');
  process.exit(1);
}
