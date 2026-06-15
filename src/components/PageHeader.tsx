import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeaderProps } from '../types/index';

const PageHeader: React.FC<PageHeaderProps & { section?: string }> = ({ title, icon, section }) => {
  return (
    <header className="bg-black/80 backdrop-blur-sm border-b border-green-500/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center py-3 sm:py-4 lg:py-5 gap-2 font-mono text-sm overflow-x-auto whitespace-nowrap">
          <Link to="/" className="text-green-500/70 hover:text-green-300 transition-colors duration-200 flex-shrink-0">
            $ cd /home
          </Link>
          <span className="text-green-500/40 flex-shrink-0">›</span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-lg">{icon}</span>
            <span className={`font-bold ${section ? 'text-green-400/70' : 'text-green-300 matrix-glow'}`}>
              {title}
            </span>
          </div>
          {section && (
            <>
              <span className="text-green-500/40 flex-shrink-0">›</span>
              <span className="text-green-300 font-semibold flex-shrink-0 matrix-glow">{section}</span>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default PageHeader;
