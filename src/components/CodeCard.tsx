import React from 'react';
import { Link } from 'react-router-dom';
import { LanguageTopic } from '../types/index';

interface CodeCardProps {
  topic: LanguageTopic;
  to?: string;
  onClick?: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (topic: LanguageTopic) => void;
}

const CATEGORY_STYLES: Record<string, { badge: string; border: string; title: string }> = {
  'Programming Languages': {
    badge: 'bg-green-500/20 text-green-300 border border-green-500/40',
    border: 'hover:border-green-400',
    title: 'text-green-400 group-hover:text-green-300',
  },
  'Frontend Frameworks': {
    badge: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40',
    border: 'hover:border-cyan-400',
    title: 'text-cyan-400 group-hover:text-cyan-300',
  },
  'Web Technologies': {
    badge: 'bg-purple-500/20 text-purple-300 border border-purple-500/40',
    border: 'hover:border-purple-400',
    title: 'text-purple-400 group-hover:text-purple-300',
  },
  'Programming Concepts': {
    badge: 'bg-amber-500/20 text-amber-300 border border-amber-500/40',
    border: 'hover:border-amber-400',
    title: 'text-amber-400 group-hover:text-amber-300',
  },
  'Backend Frameworks': {
    badge: 'bg-orange-500/20 text-orange-300 border border-orange-500/40',
    border: 'hover:border-orange-400',
    title: 'text-orange-400 group-hover:text-orange-300',
  },
  'Database & Data': {
    badge: 'bg-blue-500/20 text-blue-300 border border-blue-500/40',
    border: 'hover:border-blue-400',
    title: 'text-blue-400 group-hover:text-blue-300',
  },
  'Tools & Platforms': {
    badge: 'bg-slate-500/20 text-slate-300 border border-slate-500/40',
    border: 'hover:border-slate-400',
    title: 'text-slate-300 group-hover:text-slate-200',
  },
  'DevOps & Deployment': {
    badge: 'bg-rose-500/20 text-rose-300 border border-rose-500/40',
    border: 'hover:border-rose-400',
    title: 'text-rose-400 group-hover:text-rose-300',
  },
};

const DEFAULT_STYLE = {
  badge: 'bg-green-500/20 text-green-300 border border-green-500/40',
  border: 'hover:border-green-400',
  title: 'text-green-400 group-hover:text-green-300',
};

const CodeCard: React.FC<CodeCardProps> = ({ topic, to, onClick, isFavorite = false, onToggleFavorite }) => {
  const style = CATEGORY_STYLES[topic.category] ?? DEFAULT_STYLE;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (onClick && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onClick();
    }
  };

  const handleStarClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onToggleFavorite) onToggleFavorite(topic);
  };

  const cardClassName = `group bg-black/70 backdrop-blur-sm rounded-lg border border-green-500/20 ${style.border} transition-all duration-300 cursor-pointer hover:-translate-y-1 overflow-hidden focus:outline-none focus:ring-2 focus:ring-green-500/30 font-mono`;

  const cardContent = (
    <div className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="text-2xl min-w-[2.5rem] min-h-[2.5rem] flex items-center justify-center bg-black/40 rounded-lg border border-white/5">
          {topic.icon}
        </div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${style.badge}`}>
          {topic.category}
        </span>
      </div>

      <h3 className={`text-base font-bold mb-2 transition-colors ${style.title}`}>
        {topic.title}
      </h3>

      <p className="text-green-300/70 text-sm mb-4 line-clamp-2 leading-relaxed">
        {topic.description}
      </p>

      <div className="space-y-1.5">
        {topic.topics.slice(0, 3).map((topicItem, index) => (
          <div key={index} className="flex items-start text-xs text-green-400/60 group-hover:text-green-400/80 transition-colors">
            <span className="mr-1.5 flex-shrink-0">›</span>
            <span className="line-clamp-1">{topicItem}</span>
          </div>
        ))}
        {topic.topics.length > 3 && (
          <div className="text-xs text-green-500/50 mt-1">
            +{topic.topics.length - 3} more
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative group">
      {onToggleFavorite && (
        <button
          onClick={handleStarClick}
          className="absolute top-2 right-2 z-20 p-1.5 rounded-full bg-black/80 border border-green-500/30 hover:border-yellow-400/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500/30"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg
            className={`w-4 h-4 transition-colors duration-200 ${isFavorite ? 'text-yellow-400 fill-current' : 'text-green-500/50 hover:text-yellow-400'}`}
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        </button>
      )}
      {to ? (
        <Link to={to} className={`block no-underline text-inherit ${cardClassName}`} aria-label={`View ${topic.title} guide`}>
          {cardContent}
        </Link>
      ) : (
        <div onClick={onClick} onKeyDown={handleKeyDown} tabIndex={0} role="button" aria-label={`View ${topic.title} guide`} className={cardClassName}>
          {cardContent}
        </div>
      )}
    </div>
  );
};

export default CodeCard;
