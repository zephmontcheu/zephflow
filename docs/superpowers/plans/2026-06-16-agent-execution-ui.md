# Agent Execution UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a web-based UI that wraps CLI agent executions (like agycli or claude code), streaming their logs in real-time and allowing human interaction via an in-browser terminal interface.

**Architecture:** A Node.js backend using Express and Socket.io to spawn and manage child processes (the CLI agents). The frontend will be a Vanilla JS/HTML app connecting via WebSockets to stream stdout/stderr and send stdin back to the process.

**Tech Stack:** Node.js, Express, Socket.io, Vanilla HTML/CSS/JS, Jest.

---

### Task 1: Project Initialization and API Tests

**Files:**
- Create: `package.json`
- Create: `server.js`
- Create: `tests/api.test.js`

- [ ] **Step 1: Initialize project and install dependencies**
```bash
npm init -y
npm install express socket.io
npm install --save-dev jest supertest
```
*Note: Add `"test": "jest"` to the scripts section of `package.json`.*

- [ ] **Step 2: Write the failing API test**

Create `tests/api.test.js`:
```javascript
const request = require('supertest');
const { app } = require('../server');

describe('API Endpoints', () => {
    it('should return a list of agents', async () => {
        const res = await request(app).get('/api/agents');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test`
Expected: FAIL due to `server.js` not existing or not exporting `app`.

- [ ] **Step 4: Write minimal implementation**

Create `server.js`:
```javascript
const express = require('express');
const app = express();

app.get('/api/agents', (req, res) => {
    res.json([]);
});

if (require.main === module) {
    app.listen(3000, () => console.log('Server running on port 3000'));
}

module.exports = { app };
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json server.js tests/api.test.js
git commit -m "test: add agent API endpoint"
```

### Task 2: Real-time UI and Socket Server

**Files:**
- Modify: `server.js`
- Create: `public/index.html`
- Create: `agentConfig.json`

- [ ] **Step 1: Define agent configuration**

Create `agentConfig.json`:
```json
{
  "agents": [
    {
      "id": "echo",
      "name": "Echo Agent",
      "command": "node",
      "args": ["-e", "console.log('Agent Ready'); process.stdin.pipe(process.stdout);"]
    }
  ]
}
```

- [ ] **Step 2: Update server for Websockets and Config**

Modify `server.js`:
```javascript
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

const agentConfigPath = path.join(__dirname, 'agentConfig.json');
const agentConfig = fs.existsSync(agentConfigPath) ? JSON.parse(fs.readFileSync(agentConfigPath, 'utf8')) : { agents: [] };

app.get('/api/agents', (req, res) => {
    res.json(agentConfig.agents);
});

let activeProcess = null;

io.on('connection', (socket) => {
    socket.on('start_agent', ({ agentId }) => {
        if (activeProcess) {
            socket.emit('log', { type: 'stderr', text: 'Agent already running.\n' });
            return;
        }
        const agent = agentConfig.agents.find(a => a.id === agentId);
        if (!agent) return;

        socket.emit('log', { type: 'stdout', text: `Starting: ${agent.name}\n` });
        activeProcess = spawn(agent.command, agent.args);

        activeProcess.stdout.on('data', data => socket.emit('log', { type: 'stdout', text: data.toString() }));
        activeProcess.stderr.on('data', data => socket.emit('log', { type: 'stderr', text: data.toString() }));

        activeProcess.on('close', code => {
            socket.emit('log', { type: 'stdout', text: `\nExited with code ${code}\n` });
            activeProcess = null;
        });
    });

    socket.on('send_input', input => {
        if (activeProcess) {
            activeProcess.stdin.write(input + '\n');
        } else {
            socket.emit('log', { type: 'stderr', text: 'No active agent to receive input.\n' });
        }
    });
});

if (require.main === module) {
    server.listen(3000, () => console.log('Server running on port 3000'));
}

module.exports = { app, server };
```

- [ ] **Step 3: Create UI**

Create `public/index.html`:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Agent Orchestrator UI</title>
    <style>
        body { font-family: sans-serif; background: #1e1e1e; color: #fff; padding: 20px; }
        #terminal { background: #000; padding: 10px; height: 400px; overflow-y: auto; font-family: monospace; white-space: pre-wrap; margin-bottom: 10px; border: 1px solid #333;}
        .out { color: #ccc; } 
        .err { color: #ff5555; }
        input, select, button { padding: 8px; margin-right: 5px; background: #333; color: white; border: 1px solid #555; }
        button { background: #007acc; cursor: pointer; }
    </style>
</head>
<body>
    <h2>Agent UI</h2>
    <div style="margin-bottom: 10px;">
        <select id="agentSelect"></select>
        <button id="startBtn">Start</button>
    </div>
    <div id="terminal"></div>
    <form id="inputForm"><input id="cmdInput" style="width:100%" placeholder="Type response and press enter..." autocomplete="off"></form>
    
    <script src="/socket.io/socket.io.js"></script>
    <script>
        const socket = io();
        const term = document.getElementById('terminal');
        
        fetch('/api/agents').then(r => r.json()).then(agents => {
            agents.forEach(a => {
                const opt = document.createElement('option');
                opt.value = a.id; opt.textContent = a.name;
                document.getElementById('agentSelect').appendChild(opt);
            });
        });

        document.getElementById('startBtn').onclick = () => {
            socket.emit('start_agent', { agentId: document.getElementById('agentSelect').value });
        };

        document.getElementById('inputForm').onsubmit = (e) => {
            e.preventDefault();
            const input = document.getElementById('cmdInput');
            socket.emit('send_input', input.value);
            input.value = '';
        };

        socket.on('log', data => {
            const span = document.createElement('span');
            span.className = data.type === 'stderr' ? 'err' : 'out';
            span.textContent = data.text;
            term.appendChild(span);
            term.scrollTop = term.scrollHeight;
        });
    </script>
</body>
</html>
```

- [ ] **Step 4: Run manual test**

Run: `node server.js`
Open browser at `http://localhost:3000`. Test starting the Echo Agent, typing input into the text field, and seeing output echoed back in the terminal.
Expected: Everything works properly and streams logs.

- [ ] **Step 5: Commit**

```bash
git add server.js public/index.html agentConfig.json
git commit -m "feat: implement realtime terminal UI and websocket agent runner"
```
