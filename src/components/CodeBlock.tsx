import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { CodeBlockProps } from '../types/index';

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'javascript' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API not available (e.g. non-HTTPS), silently ignore
    }
  };

  return (
    <div className="relative group" role="region" aria-label={`${language} code example`}>
      <button
        onClick={handleCopy}
        aria-label={copied ? 'Copied' : 'Copy code'}
        className={`absolute top-2 right-2 z-10 px-2 py-1 text-xs font-mono rounded border transition-all duration-200
          ${copied
            ? 'bg-green-500/30 border-green-400 text-green-300'
            : 'bg-black/60 border-green-500/30 text-green-500 opacity-0 group-hover:opacity-100'
          }`}
      >
        {copied ? 'Copied!' : 'Copy'}
      </button>

      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          borderRadius: '0.5rem',
          fontSize: '0.8rem',
          background: 'rgba(0,0,0,0.7)',
          border: '1px solid rgba(34,197,94,0.15)',
          padding: '1rem',
        }}
        wrapLongLines
        PreTag="div"
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeBlock;
