# IPC Debugger: Inter-Process Communication Monitor

A web dashboard that **simulates and visualizes Inter-Process Communication (IPC)** in an operating system. It shows how processes talk to each other through **pipes, sockets, message queues, shared memory and signals**, with a live event log, timeline, process graph and latency stats.

Built as an **Operating Systems course project** to turn textbook IPC concepts into something you can watch happen.

---

## Features

- **Live IPC event stream**: new events every 2 seconds (source → target process, IPC type, operation, message size, status)
- **Filter by IPC type**: pipe, socket, message queue, shared memory, signal
- **Realistic system calls per mechanism**: `read/write` (pipe), `send/recv/connect/accept` (socket), `msgsnd/msgrcv` (message queue), `shmat/shmdt` (shared memory), `kill/sigaction/sigwait` (signal)
- **Process view**: process states (running, blocked, waiting)
- **Issue detection panel**: deadlock, timeout, missing response, delay and error cases
- **Charts**: IPC type distribution and latency, drawn with the Canvas API
- **Stats bar**: total events, active processes, average latency, active issues, uptime

> The IPC events are **simulated**. They are generated so that each mechanism can be demonstrated safely in a browser, without hooking into a real kernel.

---

## Tech Stack

| Layer    | Technology                                    |
|----------|-----------------------------------------------|
| Frontend | HTML5, CSS3 (glassmorphism UI), Vanilla JavaScript, Canvas API |
| Backend  | Node.js, Express.js, CORS                     |
| Data     | In-memory (browser state; backend keeps the last 50 events) |

---

## Architecture

```
IPC-FRONTEND   Standalone dashboard: simulates processes and IPC events
               in the browser and draws the log, timeline, graph and charts.

IPC-BACKEND    Express REST API (port 5001) that generates IPC events
               every 2 s and serves them on:
                 GET /api/events   GET /api/issues   GET /api/stats
```

---

## Run Locally

**Dashboard:** open `IPC-Debugger/IPC-FRONTEND/ipc-debugger.html` in any browser. It needs no setup.

**REST API (optional):**

```bash
git clone https://github.com/SATYA-ROY-67/IPC-Debugger.git
cd IPC-Debugger/IPC-Debugger/IPC-BACKEND
npm install
npm start          # Backend running at http://localhost:5001
```

---

## OS Concepts Covered

- Inter-Process Communication mechanisms and their system calls
- Process states and lifecycle
- Deadlocks, timeouts and failed communication
- Client-server architecture and REST APIs
- Event-driven, real-time monitoring

---

## Project Structure

```
IPC-Debugger/
├── IPC-BACKEND/
│   ├── server.js        # Express server + IPC event generator
│   └── package.json
├── IPC-FRONTEND/
│   ├── ipc-debugger.html
│   ├── ipc-debugger.css
│   └── ipc-debugger.js  # Dashboard logic, filters, charts
└── README.md            # Detailed module notes
```

---

## Author

**Satyajeet Roy Chaudhary**, B.Tech CSE, Lovely Professional University
