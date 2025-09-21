// Simple test script to verify API route
// Run with: node test-api.js

const testApi = async () => {
  try {
    console.log('Testing chat API route...');
    
    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          { role: 'user', content: 'Hello, what can you help me with?' }
        ]
      }),
    });
    
    if (!response.ok) {
      console.error('API test failed:', response.status, response.statusText);
      return;
    }
    
    console.log('API test successful!');
    console.log('Response status:', response.status);
    
    // Test streaming response
    const reader = response.body?.getReader();
    if (!reader) {
      console.log('No response body available');
      return;
    }
    
    const decoder = new TextDecoder();
    let fullResponse = '';
    
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      fullResponse += chunk;
      process.stdout.write(chunk); // Print streaming response
    }
    
    console.log('\n\nFull response received:', fullResponse.substring(0, 100) + '...');
  } catch (error) {
    console.error('API test failed with error:', error.message);
  }
};

// Run test if script is executed directly
if (require.main === module) {
  testApi();
}

module.exports = { testApi };