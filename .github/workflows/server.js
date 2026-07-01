const WORKER_URL = 'https://executer.abdo-xchg-61892.workers.dev/monitor';
const PUSH_TOKEN = 'UR6Unq4dzL3gGghw9dD2QHTYFE9mTRJa'; // Replace this
const INTERVAL = 10000; // 10 seconds

async function ping() {
  const timestamp = new Date().toISOString();
  try {
    const res = await fetch(WORKER_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PUSH_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    const result = await res.json();
    console.log(`[${timestamp}] ✓ Success:`, result);
  } catch (e) {
    console.error(`[${timestamp}] ✗ Error:`, e.message);
  }
}

console.log('🚀 Bybit Monitor Pinger Started (every 10 seconds)');
ping(); // First ping immediately
setInterval(ping, INTERVAL);

// Keep the process alive
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bybit Monitor Pinger is running!'));
app.listen(process.env.PORT || 3000);
