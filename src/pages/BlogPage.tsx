import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';

export const BlogPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-slate-900 mb-4">Blog</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">Insights, career advice, and local context to help you build a global career from Sri Lanka.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map(b => (
            <article key={b.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-2xl transition-all">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={b.img} alt={b.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-slate-400 font-black uppercase tracking-widest mb-4">
                  <span>{b.date}</span>
                  <span className="text-blue-600">{b.category}</span>
                </div>
                <h2 className="text-xl font-black text-slate-900 mb-2">{b.title}</h2>
                <p className="text-slate-600 mb-4">{b.excerpt}</p>
                <div className="flex items-center justify-between">
                  <Link to={`/blog/${b.id}`} className="text-blue-600 font-bold">Read More →</Link>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold">Share</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/contact" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-3xl font-black">Contact the author</Link>
        </div>
      </div>
    </div>
  );
};
