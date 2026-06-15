import { Section, PageContent } from '../types/index';

export const restapiSections: Section[] = [
  { id: 'overview', title: 'Overview', icon: '📖' },
  { id: 'methods', title: 'HTTP Methods', icon: '📡' },
  { id: 'status-codes', title: 'Status Codes', icon: '🔢' },
  { id: 'routing', title: 'URL Design', icon: '🗺️' },
  { id: 'request', title: 'Request & Response', icon: '📨' },
  { id: 'auth', title: 'Authentication', icon: '🔒' },
  { id: 'errors', title: 'Error Handling', icon: '⚠️' },
  { id: 'versioning', title: 'Versioning', icon: '🏷️' },
  { id: 'patterns', title: 'Best Practices', icon: '✅' },
];

export const restapiContent: PageContent = {
  methods: [
    {
      title: 'HTTP methods and when to use them',
      examples: [
        {
          title: 'Method semantics',
          code: `GET    /users          → list all users          (safe, idempotent)
GET    /users/42       → get one user           (safe, idempotent)
POST   /users          → create a user          (not idempotent)
PUT    /users/42       → replace a user fully   (idempotent)
PATCH  /users/42       → partial update         (idempotent)
DELETE /users/42       → delete a user          (idempotent)

# Safe     = no side effects (GET, HEAD, OPTIONS)
# Idempotent = same result if repeated (GET, PUT, PATCH, DELETE)`,
          keyIdeas: [
            'GET must never modify state — use POST/PUT/PATCH for mutations',
            'POST creates a new resource — response should include the created ID',
            'PUT replaces the whole resource; PATCH updates specific fields',
            'DELETE is idempotent — deleting an already-deleted resource returns 204 or 404',
          ],
        },
        {
          title: 'Express route handlers by method',
          code: `const router = express.Router();

router.get('/',       getAll);    // GET    /api/posts
router.post('/',      create);    // POST   /api/posts
router.get('/:id',   getOne);    // GET    /api/posts/42
router.put('/:id',   replace);   // PUT    /api/posts/42
router.patch('/:id', update);    // PATCH  /api/posts/42
router.delete('/:id', remove);   // DELETE /api/posts/42

// HEAD and OPTIONS are handled automatically by Express
// Manual OPTIONS for CORS preflight:
router.options('*', cors());`,
        },
      ],
    },
  ],

  'status-codes': [
    {
      title: 'HTTP status codes',
      examples: [
        {
          title: '2xx — Success',
          code: `200 OK             → successful GET, PUT, PATCH
201 Created        → successful POST (include Location header)
204 No Content     → successful DELETE, or PUT with no response body

// Example
res.status(201).json({ id: newUser.id });
res.setHeader('Location', \`/api/users/\${newUser.id}\`);`,
        },
        {
          title: '3xx — Redirects',
          code: `301 Moved Permanently  → resource has a new permanent URL
302 Found              → temporary redirect
304 Not Modified       → client can use cached version (ETags)

// Example — redirect after POST (Post/Redirect/Get pattern)
res.redirect(303, \`/orders/\${order.id}\`);`,
        },
        {
          title: '4xx — Client errors',
          code: `400 Bad Request      → malformed JSON, missing required fields
401 Unauthorized     → not authenticated (no/invalid token)
403 Forbidden        → authenticated but not authorised
404 Not Found        → resource doesn't exist
405 Method Not Allowed → wrong HTTP method for this endpoint
409 Conflict         → duplicate resource, version conflict
410 Gone             → resource existed but was deleted permanently
422 Unprocessable    → body is valid JSON but fails validation
429 Too Many Requests → rate limit exceeded

// Use 401 for "who are you?" and 403 for "I know who you are, but no."`,
          keyIdeas: [
            '401 means the client needs to authenticate',
            '403 means the client is authenticated but lacks permission',
            '422 is better than 400 for validation failures — body is syntactically valid',
            '409 for uniqueness conflicts (duplicate email, optimistic lock failure)',
          ],
        },
        {
          title: '5xx — Server errors',
          code: `500 Internal Server Error  → unhandled exception, bug
502 Bad Gateway            → upstream service returned invalid response
503 Service Unavailable    → server is down or overloaded
504 Gateway Timeout        → upstream service timed out

// Never leak stack traces in 500 responses in production
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message,
  });
});`,
        },
      ],
    },
  ],

  routing: [
    {
      title: 'Designing clean URL structures',
      examples: [
        {
          title: 'Resource naming conventions',
          code: `# Use nouns, not verbs — the method IS the verb
✓  GET  /articles
✗  GET  /getArticles
✗  POST /createArticle

# Plural nouns for collections
✓  /users          → collection
✓  /users/42       → single resource
✗  /user/42

# Nested resources for relationships
✓  GET  /users/42/posts        → posts by user 42
✓  POST /users/42/posts        → create a post for user 42
✓  GET  /users/42/posts/7      → specific post by that user

# Avoid deep nesting (>2 levels) — use flat routes instead
✗  /users/42/posts/7/comments/3/likes
✓  /comments/3/likes           → resource has its own identity`,
          keyIdeas: [
            'URL paths are nouns; HTTP methods are the verbs',
            'Keep URLs lowercase with hyphens, not underscores or camelCase',
            'Nested routes for resources that belong to a parent (max 2 levels)',
            'Flat routes when the child resource has its own identity',
          ],
        },
        {
          title: 'Query parameters vs path parameters',
          code: `# Path params — identify a specific resource
GET /users/42
GET /posts/my-first-post

# Query params — filtering, sorting, pagination
GET /users?role=admin&active=true
GET /posts?sort=createdAt&order=desc
GET /posts?page=2&limit=20
GET /products?minPrice=10&maxPrice=100&category=electronics

# Consistent pagination pattern
{
  "data": [...],
  "pagination": {
    "page": 2,
    "limit": 20,
    "total": 143,
    "totalPages": 8
  }
}`,
        },
      ],
    },
  ],

  request: [
    {
      title: 'Request and response shape',
      examples: [
        {
          title: 'Consistent response envelope',
          code: `// Success — collection
{
  "data": [
    { "id": "1", "name": "Alice" },
    { "id": "2", "name": "Bob" }
  ],
  "meta": {
    "page": 1,
    "total": 2
  }
}

// Success — single resource
{
  "data": { "id": "1", "name": "Alice", "email": "alice@example.com" }
}

// Error
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Request validation failed",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}`,
          keyIdeas: [
            'Wrap all responses in a consistent envelope',
            'Use a "data" key for the payload — easy to add "meta" later',
            'Error responses must have a machine-readable "code" field',
            'Include field-level detail for validation errors (422)',
          ],
        },
        {
          title: 'Important request headers',
          code: `// Content negotiation
Content-Type: application/json      // body format you're sending
Accept: application/json            // format you want back

// Auth
Authorization: Bearer <jwt-token>
Authorization: Basic <base64(user:pass)>
X-API-Key: <key>

// Caching
If-None-Match: "etag-value"         // conditional GET
If-Modified-Since: Wed, 1 Jan 2025 00:00:00 GMT

// Idempotency
Idempotency-Key: <uuid>             // safe to retry POSTs

// Rate limiting (response headers)
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 73
X-RateLimit-Reset: 1704067200       // Unix timestamp`,
        },
      ],
    },
  ],

  auth: [
    {
      title: 'Authentication patterns',
      examples: [
        {
          title: 'JWT Bearer token flow',
          code: `// 1. Client POSTs credentials
POST /auth/login
{ "email": "alice@example.com", "password": "secret" }

// 2. Server returns tokens
{
  "accessToken":  "<jwt — short lived, 15min>",
  "refreshToken": "<opaque — long lived, 7d, stored in httpOnly cookie>"
}

// 3. Client sends access token on every request
GET /api/profile
Authorization: Bearer <accessToken>

// 4. When access token expires, client refreshes
POST /auth/refresh
Cookie: refreshToken=<value>
→ { "accessToken": "<new jwt>" }

// Server-side JWT verification
import jwt from 'jsonwebtoken';

function verifyToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' });
  try {
    req.user = jwt.verify(auth.slice(7), process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}`,
          keyIdeas: [
            'Access tokens are short-lived (15min) and stateless',
            'Refresh tokens are long-lived and stored in httpOnly cookies (not localStorage)',
            'httpOnly cookies are invisible to JavaScript — protect against XSS',
            'Validate JWT signature on every request — never trust the payload blindly',
          ],
        },
        {
          title: 'API Key authentication',
          code: `// Simple — good for server-to-server
GET /api/data
X-API-Key: cb8e2f4a-...

// Server validates
function requireApiKey(req, res, next) {
  const key = req.headers['x-api-key'];
  if (!key) return res.status(401).json({ error: 'API key required' });

  // Hash before comparing (keys are hashed at rest, like passwords)
  const hash = crypto.createHash('sha256').update(key).digest('hex');
  const valid = await db.apiKey.findUnique({ where: { hash } });

  if (!valid || valid.revokedAt) return res.status(401).json({ error: 'Invalid key' });
  req.apiKey = valid;
  next();
}`,
        },
      ],
    },
  ],

  errors: [
    {
      title: 'Consistent error handling',
      examples: [
        {
          title: 'Error class hierarchy',
          code: `class AppError extends Error {
  constructor(message, statusCode, code) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

class NotFoundError extends AppError {
  constructor(resource = 'Resource') {
    super(\`\${resource} not found\`, 404, 'NOT_FOUND');
  }
}

class ValidationError extends AppError {
  constructor(details) {
    super('Validation failed', 422, 'VALIDATION_FAILED');
    this.details = details;
  }
}

class UnauthorizedError extends AppError {
  constructor() {
    super('Authentication required', 401, 'UNAUTHORIZED');
  }
}

// Usage
if (!user) throw new NotFoundError('User');
if (!token) throw new UnauthorizedError();`,
        },
        {
          title: 'Global error handler (Express)',
          code: `app.use((err, req, res, next) => {
  // Known operational error
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details && { details: err.details }),
      },
    });
  }

  // Unknown error — log the full thing, hide from client
  console.error('Unexpected error:', err);
  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred',
    },
  });
});`,
        },
      ],
    },
  ],

  versioning: [
    {
      title: 'API versioning strategies',
      examples: [
        {
          title: 'URL versioning (most common)',
          code: `# Version in the URL path
GET /api/v1/users
GET /api/v2/users

// Express setup
app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);

// Keep v1 working while building v2
// Only break v1 once all clients have migrated`,
          keyIdeas: [
            'URL versioning is explicit and easy to test in a browser',
            'Header versioning (Accept: application/vnd.api+json;version=2) is cleaner but harder to debug',
            'Never break a version without a deprecation period and migration guide',
            'Start versioning from v1 before you ship — retrofitting is painful',
          ],
        },
        {
          title: 'Deprecation headers',
          code: `// Tell clients a version is going away
res.setHeader('Deprecation', 'true');
res.setHeader('Sunset', 'Sat, 31 Dec 2025 23:59:59 GMT');
res.setHeader('Link', '</api/v2/users>; rel="successor-version"');

// Document in response body too
{
  "data": { ... },
  "meta": {
    "deprecation": {
      "notice": "This endpoint is deprecated. Migrate to /api/v2/users.",
      "sunsetDate": "2025-12-31"
    }
  }
}`,
        },
      ],
    },
  ],

  patterns: [
    {
      title: 'REST best practices',
      examples: [
        {
          title: 'Idempotency for safe retries',
          code: `// Client generates a unique key per operation
POST /api/orders
Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000

// Server stores the key and result
async function createOrder(req, res) {
  const key = req.headers['idempotency-key'];

  if (key) {
    const cached = await cache.get(\`idempotency:\${key}\`);
    if (cached) return res.status(cached.status).json(cached.body);
  }

  const order = await db.order.create({ data: req.body });
  const response = { data: order };

  if (key) {
    await cache.set(\`idempotency:\${key}\`, { status: 201, body: response }, 86400);
  }

  res.status(201).json(response);
}`,
          keyIdeas: [
            'Idempotency keys let clients safely retry POST requests on network failure',
            'Store results for 24h — enough for any reasonable retry window',
            'Always return the same response for the same key, including status code',
          ],
        },
        {
          title: 'Rate limiting',
          code: `import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,                  // requests per window per IP
  standardHeaders: true,     // Return X-RateLimit-* headers
  legacyHeaders: false,
  message: {
    error: { code: 'RATE_LIMITED', message: 'Too many requests, slow down.' }
  },
});

// Apply globally
app.use('/api', limiter);

// Stricter limit on auth endpoints
const authLimiter = rateLimit({ windowMs: 60_000, max: 5 });
app.use('/api/auth', authLimiter);`,
        },
        {
          title: 'Input validation with Zod',
          code: `import { z } from 'zod';

const createUserSchema = z.object({
  name:  z.string().min(1).max(100),
  email: z.string().email(),
  role:  z.enum(['user', 'admin']).default('user'),
  age:   z.number().int().min(18).optional(),
});

async function createUser(req, res, next) {
  const result = createUserSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(422).json({
      error: {
        code: 'VALIDATION_FAILED',
        message: 'Validation failed',
        details: result.error.issues.map(i => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      },
    });
  }
  const user = await db.user.create({ data: result.data });
  res.status(201).json({ data: user });
}`,
        },
      ],
    },
  ],
};
