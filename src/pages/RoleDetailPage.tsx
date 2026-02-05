
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { roles } from '../data';
import { Badge } from '../components/Badge';
import { RoadmapCard } from '../components/RoadmapCard';

export const RoleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [certSearch, setCertSearch] = useState('');
  const role = roles.find(r => r.id === id);

  useEffect(() => {
    if (role) {
      document.title = `${role.seo.title} | RoadmapSha LK`;
      const updateMetaTag = (name: string, content: string) => {
        let element = document.querySelector(`meta[name="${name}"]`);
        if (!element) {
          element = document.createElement('meta');
          element.setAttribute('name', name);
          document.head.appendChild(element);
        }
        element.setAttribute('content', content);
      };
      updateMetaTag('description', role.seo.description);
      updateMetaTag('keywords', role.seo.keywords.join(', '));
    }
  }, [role]);

  if (!role) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-400 italic">Role not found.</h2>
        <Link to="/" className="text-blue-600 mt-4 block hover:underline">Return to Browse</Link>
      </div>
    );
  }

  const rawTitle = role.title.replace(' (Sri Lanka)', '');
  const encodedRawTitle = encodeURIComponent(rawTitle);

  const jobLinks = [
    { name: 'TopJobs SL', url: `http://www.topjobs.lk/applicant/vacancybykeyword.jsp?keyword=${encodedRawTitle}`, priority: true },
    { name: 'LinkedIn SL', url: `https://www.linkedin.com/jobs/search/?keywords=${encodedRawTitle}&location=Sri%20Lanka`, priority: true },
    { name: 'Indeed (Global)', url: `https://www.indeed.com/jobs?q=${encodedRawTitle}`, priority: false },
    { name: 'Glassdoor', url: `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${encodedRawTitle}`, priority: false },
  ];

  const filteredFreeCerts = role.certifications.free.filter(c => 
    c.name.toLowerCase().includes(certSearch.toLowerCase())
  );
  
  const filteredPaidCerts = role.certifications.paid.filter(c => 
    c.name.toLowerCase().includes(certSearch.toLowerCase())
  );

  const hasCerts = filteredFreeCerts.length > 0 || filteredPaidCerts.length > 0;

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <div className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <Link to="/" className="text-blue-600 text-sm font-semibold mb-6 block hover:underline">← Explore All Faculty Paths</Link>
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
            <span className="text-6xl">{role.icon}</span>
            <div>
              <div className="text-blue-600 text-xs font-black uppercase tracking-widest mb-1">Faculty of {role.faculty}</div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">{role.title}</h1>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <Badge difficulty={role.difficulty} size="lg" />
            <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm text-sm font-bold">
               <span>⏱️ {role.timeframe}</span>
            </div>
          </div>

          <p className="text-xl text-slate-600 leading-relaxed italic border-l-4 border-blue-500 pl-6 bg-blue-50/30 py-6 rounded-r-xl">
            "{role.introduction}"
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Salary Matrix */}
        <section className="mb-16">
          <h2 className="text-2xl font-black mb-8 text-slate-800 tracking-tight flex items-center">
            <span className="w-6 h-1 bg-emerald-500 mr-3 rounded-full"></span>
            Salary Insights 💵
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border-2 border-emerald-100 shadow-sm">
              <div className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-2">Sri Lanka (Monthly)</div>
              <div className="text-3xl font-black text-slate-900">{role.salary.local}</div>
              <div className="text-xs text-slate-400 mt-2">Source: Salary.lk / Industry Survey</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border-2 border-blue-100 shadow-sm">
              <div className="text-xs font-black text-blue-600 uppercase tracking-widest mb-2">Global (USA Yearly)</div>
              <div className="text-3xl font-black text-slate-900">{role.salary.foreign}</div>
              <div className="text-xs text-slate-400 mt-2">Source: BLS / PayScale</div>
            </div>
          </div>
        </section>

        {/* Roadmap Steps */}
        <section className="mb-20">
          <h2 className="text-2xl font-black mb-10 text-slate-800 tracking-tight flex items-center">
            <span className="w-6 h-1 bg-blue-600 mr-3 rounded-full"></span>
            Step-by-Step Learning Path
          </h2>
          <div className="space-y-12">
            {role.roadmap.map((step, idx) => (
              <div key={idx} className="relative pl-14">
                <div className="absolute left-0 top-0 w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black shadow-lg shadow-blue-200 text-lg">
                  {idx + 1}
                </div>
                <div className="absolute left-5 top-10 w-0.5 h-full bg-slate-200 last:hidden"></div>
                <h3 className="text-2xl font-bold mb-4 text-slate-800">{step.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {step.items.map((item, i) => (
                    <span key={i} className="bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-200 shadow-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Industry Tips Grid */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center text-blue-400">
                    <span className="mr-2">💡</span> Professional Tips
                </h3>
                <ul className="space-y-4">
                    {role.tips.map((tip, i) => (
                        <li key={i} className="text-slate-300 text-sm leading-relaxed flex items-start">
                            <span className="text-blue-500 mr-2">✔</span> {tip}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="bg-amber-50 p-8 rounded-3xl border border-amber-200 shadow-sm">
                <h3 className="text-xl font-bold mb-4 flex items-center text-amber-900">
                    <span className="mr-2">⚠️</span> Common Mistakes
                </h3>
                <ul className="space-y-4">
                    {role.mistakes.map((mistake, i) => (
                        <li key={i} className="text-amber-800 text-sm leading-relaxed flex items-start">
                            <span className="text-amber-600 mr-2">✖</span> {mistake}
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        {/* Resources & Certs */}
        <section className="mb-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center">
              <span className="w-6 h-1 bg-indigo-500 mr-3 rounded-full"></span>
              Top Learning Resources
            </h2>
            <div className="relative w-full md:w-64">
              <input 
                type="text" 
                placeholder="Filter by keyword..."
                value={certSearch}
                onChange={(e) => setCertSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all"
              />
              <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="grid gap-4">
            {hasCerts ? (
              <>
                {filteredFreeCerts.map((cert, i) => (
                  <a key={`free-${i}`} href={cert.url} target="_blank" rel="noopener noreferrer" className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex justify-between items-center group hover:bg-emerald-100 transition-colors">
                    <span className="font-bold text-emerald-900">🆓 {cert.name}</span>
                    <span className="text-xs font-black text-emerald-600 group-hover:underline">FREE COURSE →</span>
                  </a>
                ))}
                {filteredPaidCerts.map((cert, i) => (
                  <div key={`paid-${i}`} className="p-4 bg-white border border-slate-200 rounded-2xl flex justify-between items-center hover:border-slate-300 transition-colors">
                    <span className="font-bold text-slate-700">🎓 {cert.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded">Industry Standard</span>
                      {cert.url !== '#' && (
                        <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-blue-600 hover:underline">View →</a>
                      )}
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <div className="p-8 text-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl">
                <p className="text-slate-400 font-bold italic">No resources match "{certSearch}"</p>
                <button 
                  onClick={() => setCertSearch('')}
                  className="mt-2 text-indigo-600 text-sm font-bold hover:underline"
                >
                  Clear filter
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Job Search Matrix */}
        <section className="bg-slate-900 text-white p-12 rounded-[2.5rem] mb-20 shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-8 italic">Ready to Apply?</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {jobLinks.map((job, i) => (
                <a key={i} href={job.url} target="_blank" rel="noopener noreferrer" className={`p-4 rounded-xl text-center font-bold text-xs transition-all ${
                  job.priority ? 'bg-blue-600 hover:bg-blue-500' : 'bg-white/10 hover:bg-white/20 border border-white/20'
                }`}>
                  {job.name}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <div className="text-center bg-slate-50 p-16 rounded-[3rem] border-2 border-slate-100">
          <h2 className="text-3xl font-black mb-6 tracking-tight text-slate-900">Roadmap Success</h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-2xl mx-auto font-medium">
            {role.conclusion}
          </p>
          <Link to="/" className="inline-block bg-blue-600 text-white px-12 py-4 rounded-2xl font-black shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-all text-lg">
            Back to All Paths
          </Link>
        </div>
      </div>
    </div>
  );
};
