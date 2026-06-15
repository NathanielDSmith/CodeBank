import { Section, PageContent } from '../types/index';

export const nextjsSections: Section[] = [
  { id: 'overview', title: 'Overview', icon: '📖' },
  { id: 'routing', title: 'App Router', icon: '🗺️' },
  { id: 'server-components', title: 'Server Components', icon: '🖥️' },
  { id: 'data-fetching', title: 'Data Fetching', icon: '📡' },
  { id: 'api-routes', title: 'API Routes', icon: '🔌' },
  { id: 'metadata', title: 'Metadata & SEO', icon: '🏷️' },
  { id: 'image', title: 'Image & Font', icon: '🖼️' },
  { id: 'middleware', title: 'Middleware', icon: '🔒' },
  { id: 'patterns', title: 'Common Patterns', icon: '⚙️' },
];

export const nextjsContent: PageContent = {
  routing: [
    {
      title: 'File-based routing with App Router',
      examples: [
        {
          title: 'Folder structure maps to URL',
          code: `app/
  page.tsx           // /
  about/
    page.tsx         // /about
  blog/
    page.tsx         // /blog
    [slug]/
      page.tsx       // /blog/:slug
  (auth)/            // route group — no URL segment
    login/
      page.tsx       // /login
  @modal/            // parallel route slot
    page.tsx`,
          explanation: 'The app/ directory is the root. Each folder with a page.tsx becomes a route. Parentheses create route groups (no URL impact). Square brackets create dynamic segments.',
          keyIdeas: [
            'page.tsx — the UI for a route',
            'layout.tsx — wraps children, persists across navigations',
            'loading.tsx — automatic Suspense boundary',
            'error.tsx — error boundary for the segment',
            'not-found.tsx — 404 UI for the segment',
          ],
        },
        {
          title: 'Dynamic segments',
          code: `// app/blog/[slug]/page.tsx
interface Props {
  params: { slug: string };
  searchParams: { page?: string };
}

export default function BlogPost({ params, searchParams }: Props) {
  return <h1>Post: {params.slug}</h1>;
}

// Catch-all: app/docs/[...path]/page.tsx  → /docs/a/b/c
// Optional catch-all: app/docs/[[...path]]/page.tsx`,
        },
        {
          title: 'Layouts persist across navigation',
          code: `// app/layout.tsx — root layout (required)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>...</nav>
        {children}
      </body>
    </html>
  );
}

// app/dashboard/layout.tsx — nested layout
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />
      <main>{children}</main>
    </div>
  );
}`,
        },
      ],
    },
    {
      title: 'Navigation',
      examples: [
        {
          title: 'Link component and programmatic navigation',
          code: `import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Declarative
<Link href="/about">About</Link>
<Link href={{ pathname: '/blog', query: { page: 2 } }}>Page 2</Link>

// Programmatic (client components only)
const router = useRouter();
router.push('/dashboard');
router.replace('/login');    // no history entry
router.back();
router.prefetch('/cart');    // manually prefetch`,
        },
      ],
    },
  ],

  'server-components': [
    {
      title: 'Server vs Client Components',
      examples: [
        {
          title: 'Server Components (default) — run only on the server',
          code: `// app/products/page.tsx — Server Component by default
// No "use client" directive needed
import { db } from '@/lib/db';

export default async function ProductsPage() {
  // Can use async/await directly — no useEffect needed
  const products = await db.product.findMany();

  return (
    <ul>
      {products.map(p => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
}
// ✓ Zero JS shipped for this component
// ✓ Direct DB/filesystem access
// ✗ No useState, useEffect, onClick, browser APIs`,
          keyIdeas: [
            'Server Components are the default in app/ directory',
            'They can be async — await data directly',
            'They do not ship JavaScript to the client',
            'They cannot use React hooks or browser APIs',
          ],
        },
        {
          title: 'Client Components — interactive UI',
          code: `'use client'; // Must be first line

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}

// Best practice: keep Client Components as leaf nodes
// Pass server-fetched data as props`,
        },
        {
          title: 'Composing Server and Client together',
          code: `// Server Component — fetches data
export default async function Page() {
  const user = await getUser();
  return (
    <div>
      <h1>{user.name}</h1>
      {/* Pass server data to client component as props */}
      <LikeButton initialCount={user.likes} />
    </div>
  );
}

// You can also pass Server Components as children to Client Components
export default async function Layout({ children }) {
  const nav = await getNavItems(); // runs on server
  return (
    <ClientShell nav={nav}>
      {children}  {/* children can still be a Server Component */}
    </ClientShell>
  );
}`,
        },
      ],
    },
  ],

  'data-fetching': [
    {
      title: 'Fetching and caching data',
      examples: [
        {
          title: 'fetch() with caching options',
          code: `// Static — cached forever (default, like getStaticProps)
const data = await fetch('https://api.example.com/data');

// Dynamic — no cache (like getServerSideProps)
const data = await fetch('https://api.example.com/data', {
  cache: 'no-store',
});

// Revalidate — ISR (stale-while-revalidate)
const data = await fetch('https://api.example.com/data', {
  next: { revalidate: 60 }, // seconds
});

// Tag-based revalidation
const data = await fetch('https://api.example.com/posts', {
  next: { tags: ['posts'] },
});
// Revalidate from server action:
import { revalidateTag } from 'next/cache';
revalidateTag('posts');`,
          keyIdeas: [
            'fetch() is extended by Next.js with caching semantics',
            'Default is cached (static) — opt out with cache: "no-store"',
            'revalidate: N makes it ISR (regenerated every N seconds)',
            'Tags let you invalidate specific cached data on demand',
          ],
        },
        {
          title: 'generateStaticParams — pre-render dynamic routes',
          code: `// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(post => ({ slug: post.slug }));
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return <article>{post.content}</article>;
}`,
        },
        {
          title: 'Parallel data fetching',
          code: `// Start both requests simultaneously
export default async function Page() {
  const [user, posts] = await Promise.all([
    getUser(),
    getPosts(),
  ]);

  return <Dashboard user={user} posts={posts} />;
}

// Or use Suspense to stream them independently
export default function Page() {
  return (
    <>
      <Suspense fallback={<UserSkeleton />}>
        <UserSection />
      </Suspense>
      <Suspense fallback={<PostsSkeleton />}>
        <PostsSection />
      </Suspense>
    </>
  );
}`,
        },
      ],
    },
  ],

  'api-routes': [
    {
      title: 'Route Handlers (app/api/)',
      examples: [
        {
          title: 'Basic GET and POST handlers',
          code: `// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const users = await db.user.findMany();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const user = await db.user.create({ data: body });
  return NextResponse.json(user, { status: 201 });
}`,
        },
        {
          title: 'Dynamic route handlers',
          code: `// app/api/users/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await db.user.findUnique({ where: { id: params.id } });
  if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(user);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  await db.user.delete({ where: { id: params.id } });
  return new NextResponse(null, { status: 204 });
}`,
        },
        {
          title: 'Server Actions — forms without API routes',
          code: `// app/actions.ts
'use server';

import { revalidatePath } from 'next/cache';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  await db.post.create({ data: { title } });
  revalidatePath('/posts');
}

// In a Server Component:
<form action={createPost}>
  <input name="title" />
  <button type="submit">Create</button>
</form>`,
          keyIdeas: [
            'Server Actions replace POST API routes for form submissions',
            '"use server" marks functions that run exclusively on the server',
            'Can be called from both Server and Client Components',
            'revalidatePath/revalidateTag refreshes cached data after mutation',
          ],
        },
      ],
    },
  ],

  metadata: [
    {
      title: 'SEO and metadata',
      examples: [
        {
          title: 'Static and dynamic metadata',
          code: `// Static metadata
export const metadata = {
  title: 'My App',
  description: 'My app description',
  openGraph: {
    title: 'My App',
    description: 'My app description',
    images: [{ url: '/og.png' }],
  },
};

// Dynamic metadata
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, images: [post.coverImage] },
  };
}`,
        },
        {
          title: 'Title template',
          code: `// app/layout.tsx
export const metadata = {
  title: {
    template: '%s | MyApp',
    default: 'MyApp',
  },
};

// app/about/page.tsx
export const metadata = { title: 'About' };
// Renders: "About | MyApp"`,
        },
      ],
    },
  ],

  image: [
    {
      title: 'next/image and next/font',
      examples: [
        {
          title: 'Optimised Image component',
          code: `import Image from 'next/image';

// Local image — width/height inferred from import
import hero from '@/public/hero.png';
<Image src={hero} alt="Hero" priority />

// Remote image — width/height required
<Image
  src="https://example.com/photo.jpg"
  alt="Photo"
  width={800}
  height={600}
  sizes="(max-width: 768px) 100vw, 50vw"
/>

// Fill parent container
<div style={{ position: 'relative', height: 400 }}>
  <Image src={hero} alt="Hero" fill style={{ objectFit: 'cover' }} />
</div>

// next.config.js — whitelist remote domains
module.exports = {
  images: { remotePatterns: [{ hostname: 'example.com' }] },
};`,
          keyIdeas: [
            'Automatically lazy-loads, serves WebP, and resizes',
            'priority on above-the-fold images prevents LCP penalty',
            'sizes hint lets browser pick the right srcset entry',
          ],
        },
        {
          title: 'Optimised fonts with next/font',
          code: `// app/layout.tsx
import { Inter, Fira_Code } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
});

export default function RootLayout({ children }) {
  return (
    <html className={\`\${inter.variable} \${firaCode.variable}\`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}`,
          keyIdeas: [
            'Fonts are downloaded at build time — zero layout shift',
            'No request to Google Fonts at runtime',
            'CSS variables let you use them in Tailwind config',
          ],
        },
      ],
    },
  ],

  middleware: [
    {
      title: 'Middleware for auth, redirects, and rewrites',
      examples: [
        {
          title: 'Protecting routes',
          code: `// middleware.ts (project root)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value;
  const isProtected = request.nextUrl.pathname.startsWith('/dashboard');

  if (isProtected && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Only run middleware on these paths (skips static files)
export const config = {
  matcher: ['/dashboard/:path*', '/settings/:path*'],
};`,
        },
      ],
    },
  ],

  patterns: [
    {
      title: 'Common Next.js patterns',
      examples: [
        {
          title: 'Environment variables',
          code: `// .env.local
DATABASE_URL="postgres://..."
NEXT_PUBLIC_API_URL="https://api.example.com"  // exposed to browser

// Usage
process.env.DATABASE_URL         // server only
process.env.NEXT_PUBLIC_API_URL  // server + client

// Type-safe env with validation (zod)
import { z } from 'zod';
const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXT_PUBLIC_API_URL: z.string().url(),
});
export const env = envSchema.parse(process.env);`,
        },
        {
          title: 'Error and loading states',
          code: `// app/dashboard/loading.tsx — shown during navigation
export default function Loading() {
  return <div className="animate-pulse">Loading...</div>;
}

// app/dashboard/error.tsx — catches errors in the segment
'use client'; // error boundaries must be client components
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <p>Something went wrong: {error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}`,
        },
        {
          title: 'Conditional rendering pattern for auth',
          code: `// Clerk / NextAuth pattern
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function ProtectedPage() {
  const { userId } = auth();
  if (!userId) redirect('/sign-in');

  const user = await getUserById(userId);
  return <Dashboard user={user} />;
}`,
        },
      ],
    },
  ],
};
