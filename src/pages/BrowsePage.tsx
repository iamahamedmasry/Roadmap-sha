
import React, { useState, useEffect } from 'react';
import { RoadmapCard } from '../components/RoadmapCard';
import { roles } from '../data';
import { Faculty } from '../types';
import { useNavigate } from 'react-router-dom';

const faculties: Faculty[] = [
  'Arts & Humanities', 'Science', 'IT & Computing', 'Business & Management',
  'Engineering', 'Medicine & Health', 'Law', 'Agriculture', 'Education', 'Commerce'
];

export const BrowsePage: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | 'All'>('All');

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredRoles = roles.filter(role => {
    const matchesSearch = role.title.toLowerCase().includes(search.toLowerCase()) ||
      role.description.toLowerCase().includes(search.toLowerCase()) ||
      role.seo.keywords.some(k => k.toLowerCase().includes(search.toLowerCase()));
    
    const matchesFaculty = selectedFaculty === 'All' || role.faculty === selectedFaculty;
    
    return matchesSearch && matchesFaculty;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6">
          Sri Lanka's Career Hub 🇱🇰
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">
          Master Your <span className="text-blue-600">Career Path</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
          Step-by-step roadmaps for Sri Lankan degrees. Find salaries, top local companies, and free global courses.
        </p>
        
        <div className="mt-10 max-w-4xl mx-auto space-y-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search roles like 'Software Engineer', 'Nurse', 'Lawyer'..."
              className="w-full px-6 py-5 rounded-2xl border-2 border-slate-200 shadow-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all text-lg font-medium pr-16"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
               </svg>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            <button 
              onClick={() => setSelectedFaculty('All')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                selectedFaculty === 'All' 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600'
              }`}
            >
              All Roles
            </button>
            {faculties.map(faculty => (
              <button 
                key={faculty}
                onClick={() => setSelectedFaculty(faculty)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                  selectedFaculty === faculty 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600'
                }`}
              >
                {faculty}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
         <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Showing {filteredRoles.length} {selectedFaculty === 'All' ? 'Career Paths' : `${selectedFaculty} Roles`}
         </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRoles.map(role => (
          <div key={role.id} className="transform hover:scale-[1.02] transition-transform">
            <RoadmapCard 
              role={role} 
              onClick={(id) => navigate(`/role/${id}`)}
            />
          </div>
        ))}
      </div>

      {filteredRoles.length === 0 && (
        <div className="text-center py-24 bg-slate-100 rounded-[3rem] border-2 border-dashed border-slate-200 mt-8">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-slate-500 text-xl font-bold italic">We couldn't find any roadmaps matching "{search}".</p>
          <p className="text-slate-400 mt-2">Try a broader term or select a different faculty.</p>
          <button 
            onClick={() => { setSearch(''); setSelectedFaculty('All'); }}
            className="mt-6 bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};
