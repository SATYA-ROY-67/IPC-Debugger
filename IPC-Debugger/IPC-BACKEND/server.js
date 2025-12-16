console.log("Server file loaded");

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ================= IN-MEMORY DATA =================
let events = [];
let issues = [];

// ================= EVENT GENERATOR =================
function generateEvent() {
  const ipcTypes = ['pipe', 'socket', 'message_queue', 'shared_memory', 'signal'];
  const operations = ['read', 'write', 'send', 'recv'];

  return {
    sourceName: 'process_' + Math.ceil(Math.random() * 5),
    targetName: 'process_' + Math.ceil(Math.random() * 5),
    ipcType: ipcTypes[Math.floor(Math.random() * ipcTypes.length)],
    operation: operations[Math.floor(Math.random() * operations.length)],
    messageSize: Math.floor(Math.random() * 8000),
    status: Math.random() > 0.85 ? 'failed' : 'success',
    timestamp: Date.now()
  };
}

// ================= AUTO-GENERATE EVENTS =================
setInterval(() => {
  events.unshift(generateEvent());
  if (events.length > 50) events.pop();
}, 2000);

// ================= APIs =================

// EVENTS
app.get('/api/events', (req, res) => {
  res.json(events);
});

// ISSUES (empty for now)
app.get('/api/issues', (req, res) => {
  res.json(issues);
});

// STATS (REAL-TIME)
app.get('/api/stats', (req, res) => {
  res.json({
    totalEvents: events.length,
    activeProcesses: 5,
    avgLatency: 5 + Math.random() * 3,
    activeIssues: issues.length
  });
});

// ================= START SERVER =================
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
