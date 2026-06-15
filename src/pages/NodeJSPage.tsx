import React, { useState } from 'react';
import { usePageNavigation } from '../hooks/usePageNavigation';
import { nodejsSections, nodejsContent } from '../data/nodejsContent';
import PageLayout from '../components/PageLayout';

const NodeJSPage: React.FC = () => {
  const { activeSection, searchTerm, handleSectionChange, handleSearchChange } = usePageNavigation('overview', nodejsSections);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  return (
    <PageLayout
      title="Node.js"
      icon="🟢"
      sections={nodejsSections}
      activeSection={activeSection}
      searchTerm={searchTerm}
      content={nodejsContent[activeSection] || null}
      loading={false}
      error={null}
      isSidePanelOpen={isSidePanelOpen}
      onSectionChange={handleSectionChange}
      onSearchChange={handleSearchChange}
      onToggleSidePanel={() => setIsSidePanelOpen(o => !o)}
      fallbackContent={{
        description: 'Node.js lets you run JavaScript on the server. It powers everything from REST APIs and CLI tools to real-time apps and build tooling.',
        benefits: 'Node.js is the backbone of the JS ecosystem — npm, Express, Next.js, Vite, and most build tools run on it. Understanding modules, the file system, HTTP, and async patterns is fundamental for any full-stack or backend role.',
        difficulty: 'Beginner to Intermediate',
        topics: [
          { icon: '📦', text: 'CommonJS and ES Modules' },
          { icon: '📁', text: 'File system (fs/promises)' },
          { icon: '🌐', text: 'HTTP servers and fetch' },
          { icon: '🚂', text: 'Express.js patterns and middleware' },
          { icon: '⚙️', text: 'Environment variables and config' },
          { icon: '⏱️', text: 'Async patterns and concurrency' },
          { icon: '📦', text: 'npm and package.json' },
        ],
        usefulLinks: [
          { name: 'Node.js Docs', url: 'https://nodejs.org/docs/latest/api/' },
          { name: 'Express Docs', url: 'https://expressjs.com/en/4x/api.html' },
          { name: 'Node.js Best Practices', url: 'https://github.com/goldbergyoni/nodebestpractices' },
        ],
      }}
    />
  );
};

export default NodeJSPage;
