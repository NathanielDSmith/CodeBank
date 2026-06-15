import React, { useState } from 'react';
import { usePageNavigation } from '../hooks/usePageNavigation';
import { tailwindSections, tailwindContent } from '../data/tailwindContent';
import PageLayout from '../components/PageLayout';

const TailwindPage: React.FC = () => {
  const { activeSection, searchTerm, handleSectionChange, handleSearchChange } = usePageNavigation('overview', tailwindSections);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  return (
    <PageLayout
      title="Tailwind CSS"
      icon="🎨"
      sections={tailwindSections}
      activeSection={activeSection}
      searchTerm={searchTerm}
      content={tailwindContent[activeSection] || null}
      loading={false}
      error={null}
      isSidePanelOpen={isSidePanelOpen}
      onSectionChange={handleSectionChange}
      onSearchChange={handleSearchChange}
      onToggleSidePanel={() => setIsSidePanelOpen(o => !o)}
      fallbackContent={{
        description: 'Tailwind CSS is a utility-first framework — compose styles directly in your markup using small, single-purpose classes instead of writing custom CSS.',
        benefits: 'Tailwind has become the dominant CSS approach in React/Next.js projects. Being fluent in utility classes, responsive prefixes, and the customisation system is expected at most modern frontend roles.',
        difficulty: 'Beginner to Intermediate',
        topics: [
          { icon: '📐', text: 'Flexbox and Grid layouts' },
          { icon: '↔️', text: 'Spacing, sizing, and positioning' },
          { icon: '✍️', text: 'Typography utilities' },
          { icon: '🎨', text: 'Colors, gradients, and backgrounds' },
          { icon: '📱', text: 'Responsive design with breakpoint prefixes' },
          { icon: '🖱️', text: 'Hover, focus, and state variants' },
          { icon: '⚙️', text: 'Theme customisation and arbitrary values' },
        ],
        usefulLinks: [
          { name: 'Tailwind Docs', url: 'https://tailwindcss.com/docs' },
          { name: 'Tailwind Play', url: 'https://play.tailwindcss.com' },
          { name: 'Tailwind UI', url: 'https://tailwindui.com' },
        ],
      }}
    />
  );
};

export default TailwindPage;
