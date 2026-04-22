const http = require('http');
const url = require('url');

const PORT = 3000;

let tasks = [];
let nextId = 1;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const method = req.method;

    // Helper to send JSON response
    const sendJson = (statusCode, data) => {
        res.writeHead(statusCode, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
    };

    // Helper to send error response
    const sendError = (statusCode, message) => {
        sendJson(statusCode, { error: message });
    };

    // Read request body for POST/PATCH
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {
        let requestData = {};
        if (body) {
            try {
                requestData = JSON.parse(body);
            } catch (e) {
                return sendError(400, 'Invalid JSON payload');
            }
        }

        // GET /tasks
        if (method === 'GET' && path === '/tasks') {
            return sendJson(200, tasks);
        }

        // POST /tasks
        if (method === 'POST' && path === '/tasks') {
            const { title, done } = requestData;

            if (typeof title !== 'string' || title.trim() === '') {
                return sendError(400, 'Title is required and must be a non-empty string');
            }
            if (done !== undefined && typeof done !== 'boolean') {
                return sendError(400, 'Done must be a boolean');
            }

            const newTask = {
                id: (nextId++).toString(),
                title: title.trim(),
                done: done === true
            };
            tasks.push(newTask);
            return sendJson(201, newTask);
        }

        // PATCH /tasks/:id
        if (method === 'PATCH' && path.startsWith('/tasks/')) {
            const taskId = path.split('/')[2];
            let taskIndex = tasks.findIndex(t => t.id === taskId);

            if (taskIndex === -1) {
                return sendError(404, 'Task not found');
            }

            const task = tasks[taskIndex];
            const { title, done } = requestData;

            if (title !== undefined) {
                if (typeof title !== 'string' || title.trim() === '') {
                    return sendError(400, 'Title must be a non-empty string if provided');
                }
                task.title = title.trim();
            }
            if (done !== undefined) {
                if (typeof done !== 'boolean') {
                    return sendError(400, 'Done must be a boolean if provided');
                }
                task.done = done;
            }

            tasks[taskIndex] = task;
            return sendJson(200, task);
        }

        // DELETE /tasks/:id
        if (method === 'DELETE' && path.startsWith('/tasks/')) {
            const taskId = path.split('/')[2];
            const initialLength = tasks.length;
            tasks = tasks.filter(t => t.id !== taskId);

            if (tasks.length === initialLength) {
                return sendError(404, 'Task not found');
            }

            res.writeHead(204);
            res.end();
            return;
        }

        // 404 Not Found
        sendError(404, 'Route not found');
    });
});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
