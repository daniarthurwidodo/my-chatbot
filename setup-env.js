#!/usr/bin/env node

// Script to help set up environment variables
// Usage: node setup-env.js

const fs = require('fs');
const path = require('path');

console.log('Setting up environment variables...\n');

const envFilePath = path.join(__dirname, '.env.local');

// Check if .env.local already exists
if (fs.existsSync(envFilePath)) {
  console.log('.env.local file already exists.');
  console.log('Please make sure it contains your OpenRouter API key:');
  console.log('OPENROUTER_API_KEY=your_api_key_here\n');
  
  // Read and display current content (without the actual key for security)
  const content = fs.readFileSync(envFilePath, 'utf8');
  const maskedContent = content.replace(/OPENROUTER_API_KEY=.*/, 'OPENROUTER_API_KEY=********');
  console.log('Current content:');
  console.log(maskedContent);
} else {
  // Create .env.local with template
  const template = `# OpenRouter API Key
# Get your key at https://openrouter.ai/keys
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Uncomment and set to your preferred model if different
# OPENROUTER_MODEL=deepseek/deepseek-r1:free
`;
  
  fs.writeFileSync(envFilePath, template);
  
  console.log('.env.local file created successfully!');
  console.log('Please edit this file and add your OpenRouter API key.');
  console.log('You can get your API key at: https://openrouter.ai/keys\n');
  
  console.log('Template content:');
  console.log(template);
}

console.log('Next steps:');
console.log('1. Edit .env.local and add your OpenRouter API key');
console.log('2. Run "npm run dev" to start the development server');
console.log('3. Visit http://localhost:3000 to use the chatbot');