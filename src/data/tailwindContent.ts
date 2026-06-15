import { Section, PageContent } from '../types/index';

export const tailwindSections: Section[] = [
  { id: 'overview', title: 'Overview', icon: '📖' },
  { id: 'layout', title: 'Layout & Flex/Grid', icon: '📐' },
  { id: 'spacing', title: 'Spacing', icon: '↔️' },
  { id: 'typography', title: 'Typography', icon: '✍️' },
  { id: 'colors', title: 'Colors & Backgrounds', icon: '🎨' },
  { id: 'borders', title: 'Borders & Shadows', icon: '🔲' },
  { id: 'responsive', title: 'Responsive Design', icon: '📱' },
  { id: 'states', title: 'States & Variants', icon: '🖱️' },
  { id: 'animations', title: 'Animations', icon: '✨' },
  { id: 'custom', title: 'Customisation', icon: '⚙️' },
];

export const tailwindContent: PageContent = {
  layout: [
    {
      title: 'Flexbox',
      examples: [
        {
          title: 'Flex container and alignment',
          code: `{/* Horizontal row, centred both axes */}
<div className="flex items-center justify-center gap-4">
  <span>A</span><span>B</span>
</div>

{/* Space between, vertically centred */}
<div className="flex items-center justify-between">
  <Logo />
  <Nav />
</div>

{/* Column, children fill remaining space */}
<div className="flex flex-col min-h-screen">
  <Header />
  <main className="flex-1">...</main>
  <Footer />
</div>

{/* Wrap onto multiple rows */}
<div className="flex flex-wrap gap-3">
  {items.map(i => <Card key={i.id} />)}
</div>`,
          keyIdeas: [
            'flex — display: flex',
            'flex-col — column direction',
            'items-center — align-items: center (cross axis)',
            'justify-between — space-between on main axis',
            'flex-1 — grow to fill available space',
            'gap-4 — spacing between children (1rem)',
          ],
        },
      ],
    },
    {
      title: 'CSS Grid',
      examples: [
        {
          title: 'Grid layouts',
          code: `{/* Fixed column count */}
<div className="grid grid-cols-3 gap-6">
  <Card /><Card /><Card />
</div>

{/* Responsive columns */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {items.map(i => <Card key={i.id} />)}
</div>

{/* Auto-fit columns (fill available space) */}
<div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
  {items.map(i => <Card key={i.id} />)}
</div>

{/* Span columns */}
<div className="grid grid-cols-12 gap-4">
  <div className="col-span-8">Main</div>
  <div className="col-span-4">Sidebar</div>
</div>`,
        },
        {
          title: 'Centering anything',
          code: `{/* Flex centre — most common */}
<div className="flex items-center justify-center h-screen">
  <Modal />
</div>

{/* Grid centre */}
<div className="grid place-items-center h-screen">
  <Modal />
</div>

{/* Absolute centre */}
<div className="relative h-64">
  <div className="absolute inset-0 flex items-center justify-center">
    <Spinner />
  </div>
</div>`,
        },
      ],
    },
  ],

  spacing: [
    {
      title: 'Margin, padding, and gap',
      examples: [
        {
          title: 'The spacing scale',
          code: `{/* Tailwind spacing scale: 1 unit = 0.25rem (4px) */}
{/* p-1=4px  p-2=8px  p-4=16px  p-6=24px  p-8=32px  p-12=48px  p-16=64px */}

{/* Padding */}
<div className="p-4">          {/* all sides */}
<div className="px-6 py-3">   {/* x=left+right, y=top+bottom */}
<div className="pt-2 pb-4">   {/* individual sides */}
<div className="pl-8">        {/* left only */}

{/* Margin */}
<div className="m-auto">      {/* centre block element horizontally */}
<div className="mx-auto max-w-4xl">  {/* centred container */}
<div className="mt-8 mb-4">   {/* top + bottom */}
<div className="-mt-2">       {/* negative margin */}

{/* Gap (flex/grid children) */}
<div className="flex gap-4">          {/* all axes */}
<div className="flex gap-x-6 gap-y-2"> {/* separate axes */}`,
        },
        {
          title: 'Width and height',
          code: `{/* Fixed widths */}
<div className="w-64">    {/* 16rem / 256px */}
<div className="w-full">  {/* 100% */}
<div className="w-screen">{/* 100vw */}

{/* Max-width containers */}
<div className="max-w-sm">  {/* 384px */}
<div className="max-w-2xl"> {/* 672px */}
<div className="max-w-7xl"> {/* 1280px */}

{/* Heights */}
<div className="h-screen">  {/* 100vh */}
<div className="min-h-screen">
<div className="h-64">      {/* 16rem */}

{/* Fractional sizes */}
<div className="w-1/2">   {/* 50% */}
<div className="w-1/3">   {/* 33.33% */}
<div className="w-2/3">   {/* 66.66% */}`,
        },
      ],
    },
  ],

  typography: [
    {
      title: 'Text styling',
      examples: [
        {
          title: 'Font size, weight, and family',
          code: `{/* Size scale */}
<p className="text-xs">   {/* 12px */}
<p className="text-sm">   {/* 14px */}
<p className="text-base"> {/* 16px */}
<p className="text-lg">   {/* 18px */}
<p className="text-xl">   {/* 20px */}
<p className="text-2xl">  {/* 24px */}
<p className="text-4xl">  {/* 36px */}
<p className="text-8xl">  {/* 96px */}

{/* Weight */}
<p className="font-normal">   {/* 400 */}
<p className="font-medium">   {/* 500 */}
<p className="font-semibold"> {/* 600 */}
<p className="font-bold">     {/* 700 */}
<p className="font-black">    {/* 900 */}

{/* Family */}
<p className="font-sans">  {/* system UI stack */}
<p className="font-serif">
<p className="font-mono">  {/* code / terminal */}`,
        },
        {
          title: 'Line height, tracking, and alignment',
          code: `{/* Leading (line height) */}
<p className="leading-none">    {/* 1 */}
<p className="leading-tight">   {/* 1.25 */}
<p className="leading-normal">  {/* 1.5 */}
<p className="leading-relaxed"> {/* 1.625 */}
<p className="leading-loose">   {/* 2 */}

{/* Letter spacing */}
<p className="tracking-tight">  {/* -0.05em */}
<p className="tracking-normal">
<p className="tracking-wide">   {/* 0.025em */}
<p className="tracking-widest"> {/* 0.1em */}

{/* Alignment */}
<p className="text-left">
<p className="text-center">
<p className="text-right">

{/* Decoration */}
<p className="underline decoration-green-400">
<p className="line-through">
<p className="truncate">  {/* single-line overflow ellipsis */}
<p className="line-clamp-3"> {/* 3-line clamp */}`,
        },
      ],
    },
  ],

  colors: [
    {
      title: 'Colors and backgrounds',
      examples: [
        {
          title: 'Text and background colors',
          code: `{/* Text color — shade 50 (lightest) to 950 (darkest) */}
<p className="text-gray-900">
<p className="text-blue-600">
<p className="text-green-400">
<p className="text-red-500">

{/* Background */}
<div className="bg-white">
<div className="bg-gray-900">
<div className="bg-blue-50">

{/* Opacity modifier */}
<div className="bg-black/50">     {/* 50% opacity */}
<p className="text-gray-500/80">  {/* 80% opacity */}

{/* Gradient */}
<div className="bg-gradient-to-r from-blue-500 to-purple-600">
<div className="bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900">`,
        },
        {
          title: 'Arbitrary colors',
          code: `{/* One-off values with square bracket syntax */}
<div className="bg-[#1a1a2e]">
<p className="text-[#00ff00]">
<div className="bg-[rgb(0,255,0)]">

{/* CSS variable */}
<div className="bg-[var(--brand-color)]">
<p className="text-[color:var(--text)]">`,
        },
      ],
    },
  ],

  borders: [
    {
      title: 'Borders, radius, and shadows',
      examples: [
        {
          title: 'Border utilities',
          code: `{/* Border width */}
<div className="border">        {/* 1px all sides */}
<div className="border-2">      {/* 2px */}
<div className="border-t">      {/* top only */}
<div className="border-b-2">    {/* bottom 2px */}

{/* Border color */}
<div className="border border-gray-200">
<div className="border border-blue-500/30">  {/* with opacity */}

{/* Border radius */}
<div className="rounded">      {/* 4px */}
<div className="rounded-lg">   {/* 8px */}
<div className="rounded-xl">   {/* 12px */}
<div className="rounded-2xl">  {/* 16px */}
<div className="rounded-full"> {/* 9999px — circle */}
<div className="rounded-t-xl"> {/* top corners only */}`,
        },
        {
          title: 'Box shadows',
          code: `<div className="shadow-sm">   {/* subtle */}
<div className="shadow">      {/* default */}
<div className="shadow-md">
<div className="shadow-lg">
<div className="shadow-xl">
<div className="shadow-2xl">
<div className="shadow-none">

{/* Colored shadow */}
<div className="shadow-lg shadow-blue-500/50">

{/* Arbitrary shadow */}
<div className="shadow-[0_0_20px_rgba(0,255,0,0.3)]">

{/* Ring (outline-based) */}
<button className="focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">`,
        },
      ],
    },
  ],

  responsive: [
    {
      title: 'Responsive design',
      examples: [
        {
          title: 'Breakpoint prefixes — mobile first',
          code: `{/* Breakpoints (min-width):
  sm  — 640px
  md  — 768px
  lg  — 1024px
  xl  — 1280px
  2xl — 1536px
*/}

{/* No prefix = all sizes, prefix overrides upward */}
<div className="text-sm md:text-base lg:text-lg">

{/* Column count responsive */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

{/* Show/hide */}
<div className="hidden md:block">Desktop only</div>
<div className="md:hidden">Mobile only</div>

{/* Responsive padding */}
<div className="px-4 sm:px-6 lg:px-8">

{/* Responsive flex direction */}
<div className="flex flex-col md:flex-row gap-4">`,
        },
        {
          title: 'Container utility',
          code: `{/* Container centres content and applies responsive max-widths */}
<div className="container mx-auto px-4">
  {/* max-width matches current breakpoint */}
</div>

{/* Or use max-w-* directly for more control */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">`,
        },
      ],
    },
  ],

  states: [
    {
      title: 'Pseudo-class and state variants',
      examples: [
        {
          title: 'Hover, focus, active',
          code: `<button className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-colors">
  Click me
</button>

<input className="border border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />

{/* Group hover — parent triggers children */}
<div className="group relative">
  <img ... />
  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 bg-black/50">
    Overlay
  </div>
</div>

{/* Peer — sibling triggers sibling */}
<input type="checkbox" className="peer" />
<label className="peer-checked:text-green-500">Checked!</label>`,
        },
        {
          title: 'Dark mode and disabled states',
          code: `{/* Dark mode (requires darkMode: 'class' in config) */}
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">

{/* Disabled */}
<button className="bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
  Submit
</button>

{/* First/last/odd/even */}
<ul>
  {items.map((item, i) => (
    <li key={i} className="border-b last:border-b-0 odd:bg-gray-50">
      {item}
    </li>
  ))}
</ul>`,
        },
      ],
    },
  ],

  animations: [
    {
      title: 'Built-in animations and transitions',
      examples: [
        {
          title: 'Transitions',
          code: `{/* Apply to properties that change on hover/focus */}
<div className="transition-colors duration-200 bg-blue-500 hover:bg-blue-600">

{/* Multiple properties */}
<div className="transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg">

{/* Duration and easing */}
<div className="transition duration-75 ease-linear">   {/* 75ms */}
<div className="transition duration-300 ease-in-out">  {/* 300ms */}
<div className="transition duration-700 ease-in">`,
        },
        {
          title: 'Built-in animations',
          code: `<div className="animate-spin">     {/* Loading spinner */}
<div className="animate-ping">     {/* Radar ping */}
<div className="animate-pulse">    {/* Skeleton loader */}
<div className="animate-bounce">   {/* Bounce */}

{/* Skeleton loader pattern */}
<div className="animate-pulse space-y-3">
  <div className="h-4 bg-gray-200 rounded w-3/4" />
  <div className="h-4 bg-gray-200 rounded" />
  <div className="h-4 bg-gray-200 rounded w-5/6" />
</div>`,
        },
        {
          title: 'Transform utilities',
          code: `{/* Scale */}
<div className="hover:scale-105 transition-transform">
<div className="active:scale-95">

{/* Translate */}
<div className="hover:-translate-y-1">   {/* up on hover */}
<div className="hover:translate-x-2">

{/* Rotate */}
<div className="rotate-45">
<div className="hover:rotate-180 transition-transform duration-300">`,
        },
      ],
    },
  ],

  custom: [
    {
      title: 'Customising Tailwind',
      examples: [
        {
          title: 'tailwind.config.js — extending the theme',
          code: `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0fdf4',
          500: '#22c55e',
          900: '#14532d',
        },
        // or use CSS variables for runtime theming:
        primary: 'var(--color-primary)',
      },
      fontFamily: {
        sans: ['Inter', 'var(--font-inter)', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};`,
        },
        {
          title: 'Arbitrary values and CSS variables',
          code: `{/* Arbitrary values — square bracket syntax */}
<div className="w-[337px]">
<div className="top-[117px]">
<div className="bg-[#bada55]">
<div className="grid-cols-[1fr_2fr_1fr]">
<div className="h-[calc(100vh-4rem)]">

{/* CSS variables in Tailwind */}
<div className="bg-[var(--brand-color)]">
<div className="text-[color:var(--text)]">

{/* @apply in CSS — use sparingly */}
/* globals.css */
.btn-primary {
  @apply px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors;
}`,
          keyIdeas: [
            'Prefer inline Tailwind utilities over @apply',
            '@apply is useful for third-party HTML you cannot modify',
            'CSS variables bridge Tailwind and runtime theming',
          ],
        },
      ],
    },
  ],
};
