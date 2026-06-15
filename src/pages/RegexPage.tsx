import React, { useState } from 'react';
import { usePageNavigation } from '../hooks/usePageNavigation';
import { regexSections, regexContent } from '../data/regexContent';
import PageLayout from '../components/PageLayout';

const RegexPage: React.FC = () => {
  const { activeSection, searchTerm, handleSectionChange, handleSearchChange } = usePageNavigation('overview', regexSections);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);

  return (
    <PageLayout
      title="Regex"
      icon="🔍"
      sections={regexSections}
      activeSection={activeSection}
      searchTerm={searchTerm}
      content={regexContent[activeSection] || null}
      loading={false}
      error={null}
      isSidePanelOpen={isSidePanelOpen}
      onSectionChange={handleSectionChange}
      onSearchChange={handleSearchChange}
      onToggleSidePanel={() => setIsSidePanelOpen(o => !o)}
      fallbackContent={{
        description: 'Regular expressions are a pattern-matching language for strings. Once you understand them, you\'ll use them constantly for validation, parsing, searching, and transformation.',
        benefits: 'Regex comes up in technical interviews, code reviews, and day-to-day development. Having a solid reference for character classes, quantifiers, groups, and ready-to-use validation patterns saves real time.',
        difficulty: 'Intermediate',
        topics: [
          { icon: '🔤', text: 'Literals, methods, and creating patterns' },
          { icon: '📦', text: 'Character classes and shorthands (\\d \\w \\s)' },
          { icon: '🔢', text: 'Quantifiers — greedy vs lazy' },
          { icon: '⚓', text: 'Anchors and word boundaries' },
          { icon: '🎯', text: 'Capture groups and backreferences' },
          { icon: '👀', text: 'Lookahead and lookbehind' },
          { icon: '✅', text: 'Common patterns: email, URL, password, UUID' },
        ],
        usefulLinks: [
          { name: 'Regex101 (tester)', url: 'https://regex101.com' },
          { name: 'MDN RegExp', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp' },
          { name: 'RegexLearn (interactive)', url: 'https://regexlearn.com' },
        ],
      }}
    />
  );
};

export default RegexPage;
