import React, { useState } from 'react';
import { usePageNavigation } from '../hooks/usePageNavigation';
import { restapiSections, restapiContent } from '../data/restapiContent';
import PageLayout from '../components/PageLayout';

const RestAPIPage: React.FC = () => {
  const { activeSection, searchTerm, handleSectionChange, handleSearchChange } = usePageNavigation('overview', restapiSections);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  return (
    <PageLayout
      title="REST API Design"
      icon="🔌"
      sections={restapiSections}
      activeSection={activeSection}
      searchTerm={searchTerm}
      content={restapiContent[activeSection] || null}
      loading={false}
      error={null}
      isSidePanelOpen={isSidePanelOpen}
      onSectionChange={handleSectionChange}
      onSearchChange={handleSearchChange}
      onToggleSidePanel={() => setIsSidePanelOpen(o => !o)}
      fallbackContent={{
        description: 'REST (Representational State Transfer) is the dominant architectural style for web APIs. These principles and patterns come up in virtually every backend interview and code review.',
        benefits: 'REST API design is a core competency for any backend or full-stack developer. Interviewers routinely ask about HTTP methods, status codes, resource naming, auth, and error handling — this guide covers all of it.',
        difficulty: 'Intermediate',
        topics: [
          { icon: '📡', text: 'HTTP methods and idempotency' },
          { icon: '🔢', text: 'Status codes and when to use them' },
          { icon: '🗺️', text: 'URL design and resource naming' },
          { icon: '📨', text: 'Request/response shape and conventions' },
          { icon: '🔒', text: 'JWT and API key authentication' },
          { icon: '⚠️', text: 'Consistent error handling' },
          { icon: '🏷️', text: 'Versioning strategies' },
          { icon: '✅', text: 'Rate limiting, validation, idempotency' },
        ],
        usefulLinks: [
          { name: 'HTTP Status Codes', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status' },
          { name: 'RESTful API Design', url: 'https://restfulapi.net' },
          { name: 'HTTP Methods (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods' },
        ],
      }}
    />
  );
};

export default RestAPIPage;
