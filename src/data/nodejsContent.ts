import { Section, PageContent } from '../types/index';

export const nodejsSections: Section[] = [
  { id: 'overview', title: 'Overview', icon: '📖' },
  { id: 'modules', title: 'Modules & Imports', icon: '📦' },
  { id: 'filesystem', title: 'File System', icon: '📁' },
  { id: 'http', title: 'HTTP Server', icon: '🌐' },
  { id: 'express', title: 'Express Basics', icon: '🚂' },
  { id: 'env', title: 'Environment & Config', icon: '⚙️' },
  { id: 'events', title: 'Events & Streams', icon: '📡' },
  { id: 'async', title: 'Async Patterns', icon: '⏱️' },
  { id: 'packages', title: 'npm & packages', icon: '📦' },
];

export const nodejsContent: PageContent = {
  modules: [
    {
      title: 'CommonJS vs ES Modules',
      examples: [
        {
          title: 'ES Modules (modern — recommended)',
          code: `// package.json → "type": "module"  (or use .mjs extension)

// Named export
export const add = (a, b) => a + b;
export function greet(name) { return \`Hello \${name}\`; }

// Default export
export default class Logger { ... }

// Import
import { add, greet } from './utils.js';   // extension required in Node ESM
import Logger from './logger.js';
import * as utils from './utils.js';

// Dynamic import (works in both systems)
const { default: config } = await import('./config.js');`,
          keyIdeas: [
            'Use "type": "module" in package.json for .js ESM files',
            'File extensions are required when importing in Node ESM',
            'Top-level await is supported in ES modules',
          ],
        },
        {
          title: 'CommonJS (default without "type": "module")',
          code: `// Exporting
module.exports = { add, greet };         // named
module.exports = function handler() {};  // default-style

// Or
exports.add = (a, b) => a + b;

// Importing
const { add, greet } = require('./utils');
const fs = require('fs');
const path = require('path');`,
        },
      ],
    },
  ],

  filesystem: [
    {
      title: 'Reading and writing files',
      examples: [
        {
          title: 'fs/promises — async file operations',
          code: `import { readFile, writeFile, appendFile, mkdir, readdir, unlink, stat } from 'fs/promises';
import path from 'path';

// Read
const content = await readFile('data.txt', 'utf8');
const buffer  = await readFile('image.png');  // raw buffer

// Write (overwrites)
await writeFile('output.txt', 'Hello World', 'utf8');
await writeFile('data.json', JSON.stringify(data, null, 2));

// Append
await appendFile('log.txt', \`\${new Date().toISOString()} — event\n\`);

// Directory
await mkdir('logs', { recursive: true });  // like mkdir -p
const files = await readdir('./src');

// File info
const info = await stat('file.txt');
console.log(info.size, info.mtime, info.isDirectory());

// Delete
await unlink('temp.txt');`,
        },
        {
          title: '__dirname equivalent in ESM',
          code: `import { fileURLToPath } from 'url';
import path from 'path';

// ESM has no __dirname — derive it:
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const dataPath = path.join(__dirname, '..', 'data', 'config.json');
const content  = await readFile(dataPath, 'utf8');`,
        },
        {
          title: 'Checking existence safely',
          code: `import { access, constants } from 'fs/promises';

async function fileExists(filepath) {
  try {
    await access(filepath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

// Or with stat:
async function ensureDir(dir) {
  try {
    await mkdir(dir, { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}`,
        },
      ],
    },
  ],

  http: [
    {
      title: 'Built-in HTTP server',
      examples: [
        {
          title: 'Basic HTTP server',
          code: `import http from 'http';

const server = http.createServer((req, res) => {
  const url = new URL(req.url, \`http://\${req.headers.host}\`);

  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET' && url.pathname === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});`,
          keyIdeas: [
            'The built-in http module is fine for simple servers and lambdas',
            'Use Express or Fastify for anything with routing and middleware',
            'Always set Content-Type before calling writeHead',
          ],
        },
        {
          title: 'Making HTTP requests with fetch (Node 18+)',
          code: `// fetch is built-in since Node 18 — no node-fetch needed
const res = await fetch('https://api.example.com/data');
if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
const data = await res.json();

// POST with JSON body
const res = await fetch('https://api.example.com/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Authorization': \`Bearer \${token}\` },
  body: JSON.stringify({ name: 'Alice' }),
});`,
        },
      ],
    },
  ],

  express: [
    {
      title: 'Express.js patterns',
      examples: [
        {
          title: 'Basic Express server with middleware',
          code: `import express from 'express';

const app = express();

// Built-in middleware
app.use(express.json());            // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse form data

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Hello World' });
});

app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await db.user.findUnique({ where: { id: req.params.id } });
    if (!user) return res.status(404).json({ error: 'Not found' });
    res.json(user);
  } catch (err) {
    next(err); // pass to error handler
  }
});

app.post('/users', async (req, res, next) => {
  try {
    const user = await db.user.create({ data: req.body });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

// Global error handler (4 args — must be last)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

app.listen(3000, () => console.log('Listening on :3000'));`,
        },
        {
          title: 'Router — splitting routes into modules',
          code: `// routes/users.js
import { Router } from 'express';
const router = Router();

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;

// app.js
import usersRouter from './routes/users.js';
app.use('/api/users', usersRouter);`,
        },
        {
          title: 'Middleware patterns',
          code: `// Auth middleware
function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Use on specific routes
app.get('/profile', requireAuth, (req, res) => {
  res.json(req.user);
});

// CORS header middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.CLIENT_URL);
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});`,
        },
      ],
    },
  ],

  env: [
    {
      title: 'Environment variables and config',
      examples: [
        {
          title: 'Loading .env files',
          code: `// Node 20.6+ — built-in .env loading
node --env-file=.env server.js

// Or with dotenv package (most common)
import 'dotenv/config';  // ESM — call before any other imports
// or
require('dotenv').config();  // CJS

// .env
DATABASE_URL=postgres://user:pass@localhost:5432/mydb
JWT_SECRET=supersecret
PORT=3000
NODE_ENV=development

// Usage
const dbUrl = process.env.DATABASE_URL;
const port  = parseInt(process.env.PORT ?? '3000', 10);`,
        },
        {
          title: 'Validated config module',
          code: `// config.js — validate at startup, fail fast
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment:', parsed.error.flatten());
  process.exit(1);
}

export const config = parsed.data;

// Usage everywhere else
import { config } from './config.js';
app.listen(config.PORT);`,
          keyIdeas: [
            'Validate env vars at startup — fail fast with a clear error',
            'Never import process.env directly in business logic',
            'A central config module is easier to test and mock',
          ],
        },
      ],
    },
  ],

  events: [
    {
      title: 'Events and streams',
      examples: [
        {
          title: 'EventEmitter',
          code: `import { EventEmitter } from 'events';

class Queue extends EventEmitter {
  constructor() {
    super();
    this.jobs = [];
  }

  add(job) {
    this.jobs.push(job);
    this.emit('job:added', job);
  }
}

const queue = new Queue();
queue.on('job:added', (job) => console.log('New job:', job));
queue.once('job:added', (job) => console.log('First job only:', job));

// Remove listener
const handler = (job) => process(job);
queue.on('job:added', handler);
queue.off('job:added', handler);`,
        },
        {
          title: 'Readable streams — process large files without loading into memory',
          code: `import { createReadStream, createWriteStream } from 'fs';
import { createInterface } from 'readline';
import { pipeline } from 'stream/promises';
import { createGzip } from 'zlib';

// Read a large file line by line
const rl = createInterface({
  input: createReadStream('big-file.txt'),
  crlfDelay: Infinity,
});

for await (const line of rl) {
  console.log(line);
}

// Pipe: file → gzip → output (memory-efficient)
await pipeline(
  createReadStream('input.txt'),
  createGzip(),
  createWriteStream('output.txt.gz'),
);`,
        },
      ],
    },
  ],

  async: [
    {
      title: 'Async patterns in Node.js',
      examples: [
        {
          title: 'Handling async errors properly',
          code: `// Unhandled promise rejections crash Node in production
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
  process.exit(1);
});

// Wrap async express routes (or use express-async-errors)
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

app.get('/users', asyncHandler(async (req, res) => {
  const users = await db.user.findMany();
  res.json(users);
}));`,
        },
        {
          title: 'Concurrency patterns',
          code: `// Run all in parallel (fail if any fails)
const [users, products] = await Promise.all([
  db.user.findMany(),
  db.product.findMany(),
]);

// Settle all — get results even if some fail
const results = await Promise.allSettled([
  fetch('/api/a'),
  fetch('/api/b'),
  fetch('/api/c'),
]);
const succeeded = results
  .filter(r => r.status === 'fulfilled')
  .map(r => r.value);

// Race — first to resolve wins
const data = await Promise.race([
  fetch('/api/fast'),
  new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 5000)),
]);

// Limit concurrency (process N at a time)
const CONCURRENCY = 5;
for (let i = 0; i < items.length; i += CONCURRENCY) {
  await Promise.all(items.slice(i, i + CONCURRENCY).map(processItem));
}`,
        },
      ],
    },
  ],

  packages: [
    {
      title: 'npm and package management',
      examples: [
        {
          title: 'Essential npm commands',
          code: `# Initialise project
npm init -y

# Install
npm install express          # save to dependencies
npm install -D typescript    # save to devDependencies
npm install -g nodemon       # global

# Update
npm update                   # update within semver range
npm outdated                 # list outdated packages

# Run scripts
npm run dev
npm test
npm start

# Audit and fix
npm audit
npm audit fix

# Useful flags
npm install --frozen-lockfile  # CI — don't update lockfile
npm ci                         # clean install from lockfile (faster in CI)`,
        },
        {
          title: 'package.json essentials',
          code: `{
  "name": "my-app",
  "version": "1.0.0",
  "type": "module",
  "main": "src/index.js",
  "scripts": {
    "start":   "node src/index.js",
    "dev":     "nodemon src/index.js",
    "build":   "tsc",
    "test":    "vitest",
    "lint":    "eslint src"
  },
  "engines": {
    "node": ">=18.0.0"
  },
  "dependencies": {
    "express": "^4.18.2",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0",
    "typescript": "^5.0.0",
    "vitest": "^1.0.0"
  }
}`,
          keyIdeas: [
            '"type": "module" enables ESM (.js files treated as ESM)',
            'Use ^ for dependencies (allows minor/patch updates)',
            'engines.node documents the Node version requirement',
            'npm ci is faster and more reliable than npm install in CI',
          ],
        },
      ],
    },
  ],
};
