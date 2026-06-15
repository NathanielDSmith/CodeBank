import React, { useState } from 'react';
import { usePageNavigation } from '../hooks/usePageNavigation';
import { nextjsSections, nextjsContent } from '../data/nextjsContent';
import PageLayout from '../components/PageLayout';

const NextJSPage: React.FC = () => {
  const { activeSection, searchTerm, handleSectionChange, handleSearchChange } = usePageNavigation('overview', nextjsSections);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  return (
    <PageLayout
      title="Next.js"
      icon="▲"
      sections={nextjsSections}
      activeSection={activeSection}
      searchTerm={searchTerm}
      content={nextjsContent[activeSection] || null}
      loading={false}
      error={null}
      isSidePanelOpen={isSidePanelOpen}
      onSectionChange={handleSectionChange}
      onSearchChange={handleSearchChange}
      onToggleSidePanel={() => setIsSidePanelOpen(o => !o)}
      fallbackContent={{
        description: 'Next.js is the React framework for production — App Router, Server Components, file-based routing, and built-in optimisations for images, fonts, and performance.',
        benefits: 'Used by companies of all sizes for everything from marketing sites to complex web apps. Deep knowledge of Next.js (especially App Router and Server Components) is a strong signal in any frontend or full-stack role.',
        difficulty: 'Intermediate',
        topics: [
          { icon: '🗺️', text: 'App Router and file-based routing' },
          { icon: '🖥️', text: 'Server Components vs Client Components' },
          { icon: '📡', text: 'Data fetching, caching, and revalidation' },
          { icon: '🔌', text: 'API Routes and Server Actions' },
          { icon: '🏷️', text: 'Metadata and SEO' },
          { icon: '🔒', text: 'Middleware for auth and redirects' },
        ],
        usefulLinks: [
          { name: 'Next.js Docs', url: 'https://nextjs.org/docs' },
          { name: 'App Router Deep Dive', url: 'https://nextjs.org/docs/app' },
          { name: 'Next.js GitHub', url: 'https://github.com/vercel/next.js' },
        ],
      }}
    />
  );
};

export default NextJSPage;
