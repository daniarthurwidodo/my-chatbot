#!/usr/bin/env node

// Simple health check script
// Usage: node health.js

const healthCheck = async () => {
  try {
    console.log('Checking application health...');
    
    const response = await fetch('http://localhost:3000/api/health');
    
    if (!response.ok) {
      console.error('Health check failed:', response.status, response.statusText);
      process.exit(1);
    }
    
    const data = await response.json();
    
    console.log('Health check successful!');
    console.log('Status:', data.status);
    console.log('Service:', data.service);
    console.log('Timestamp:', data.timestamp);
    
    process.exit(0);
  } catch (error) {
    console.error('Health check failed with error:', error.message);
    process.exit(1);
  }
};

// Run health check if script is executed directly
if (require.main === module) {
  healthCheck();
}

module.exports = { healthCheck };