
import React, { useState } from 'react';
import { Badge } from './Badge';
import { Role } from '../types';

interface RoadmapCardProps {
  role: Role;
  onClick?: (id: string) => void;
}

export const RoadmapCard: React.FC<RoadmapCardProps> = ({ role, onClick }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Robust URL construction for HashRouter environment.
    // Uses origin + pathname to get the root, then appends the hash route.
    const origin = window.location.origin;
    const path = window.location.pathname.endsWith('/') 
      ? window.location.pathname 
      : window.location.pathname + '/';
    
    // Clean construction ensuring no double slashes except after protocol
    const shareUrl = `${origin}${path}#/role/${role.id}`;
    
    try {
      // Use modern Share API for mobile devices if supported
      if (navigator.share && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        await navigator.share({
          title: `RoadmapSha: ${role.title}`,
          text: `Check out the career roadmap for ${role.title} on RoadmapSha!`,
          url: shareUrl,
        });
      } else {
        // Primary clipboard fallback for desktop
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.warn('Sharing failed:', err);
      // Fallback: manually copy if Clipboard API fails for some reason
      const textArea = document.createElement("textarea");
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (copyErr) {
        console.error('Final copy fallback failed:', copyErr);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <div 
      onClick={() => onClick && onClick(role.id)}
      className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all duration-300 flex flex-col h-full relative overflow-hidden ${
        onClick 
          ? 'cursor-pointer group hover:shadow-lg hover:border-blue-200 hover:-translate-y-1' 
          : 'shadow-md'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="text-4xl transform group-hover:rotate-6 group-hover:scale-110 transition-transform duration-300">
          {role.icon}
        </div>
        <Badge difficulty={role.difficulty} />
      </div>
      
      <h3 className={`text-xl font-bold text-slate-800 mb-2 transition-colors duration-300 ${
        onClick ? 'group-hover:text-blue-600' : ''
      }`}>
        {role.title}
      </h3>
      
      <p className="text-slate-600 text-sm mb-4 flex-grow line-clamp-3 leading-relaxed">
        {role.description}
      </p>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center text-slate-500 font-semibold text-[10px] uppercase tracking-widest">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {role.timeframe}
        </div>
        
        <button 
          onClick={handleShare}
          className={`px-4 py-2 rounded-full text-[10px] font-black transition-all duration-300 flex items-center gap-1.5 border shadow-sm active:scale-90 select-none ${
            copied 
              ? 'bg-emerald-500 text-white border-emerald-500 ring-4 ring-emerald-100' 
              : 'text-slate-700 bg-white border-slate-200 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50/30'
          }`}
          aria-label={`Share ${role.title} career roadmap`}
          title="Share roadmap"
        >
          {copied ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              COPIED!
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              SHARE
            </>
          )}
        </button>
      </div>
    </div>
  );
};
