#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Travel App Setup Script');
console.log('==========================\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js first.');
  process.exit(1);
}

// Check if npm is installed
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ npm version: ${npmVersion}\n`);
} catch (error) {
  console.error('❌ npm is not installed. Please install npm first.');
  process.exit(1);
}

// Create .env file from template
const envExamplePath = path.join(__dirname, 'env.example');
const envPath = path.join(__dirname, '.env');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Created .env file from template');
    console.log('⚠️  Please update the .env file with your actual configuration values\n');
  } else {
    console.log('⚠️  env.example file not found. Please create .env file manually\n');
  }
} else {
  console.log('✅ .env file already exists\n');
}

// Install dependencies for root project
console.log('📦 Installing root dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Root dependencies installed\n');
} catch (error) {
  console.error('❌ Failed to install root dependencies');
  process.exit(1);
}

// Install server dependencies
console.log('📦 Installing server dependencies...');
try {
  process.chdir(path.join(__dirname, 'server'));
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Server dependencies installed\n');
} catch (error) {
  console.error('❌ Failed to install server dependencies');
  process.exit(1);
}

// Go back to root directory
process.chdir(__dirname);

// Create uploads directories
const uploadDirs = [
  'uploads',
  'uploads/avatars',
  'uploads/tickets',
  'server/uploads',
  'server/uploads/avatars',
  'server/uploads/tickets'
];

uploadDirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Update the .env file with your configuration values');
console.log('2. Make sure MongoDB is running (or configure MongoDB Atlas)');
console.log('3. Run "npm start" to start the development server');
console.log('4. Run "cd server && npm run dev" to start the backend server');
console.log('\n📚 For more information, check the README.md file');
