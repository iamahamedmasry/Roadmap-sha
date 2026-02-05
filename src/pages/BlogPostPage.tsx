import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogs } from '../data/blogs';

export const BlogPostPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const post = blogs.find(b => String(b.id) === String(id));

  if (!post) {
    return (
      <div className="bg-white min-h-screen py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-black mb-6">Post not found</h1>
          <p className="text-slate-500 mb-6">We couldn't find the blog post you're looking for.</p>
          <div className="flex justify-center gap-4">
            <button onClick={() => navigate(-1)} className="px-6 py-3 rounded-xl bg-slate-100 font-black">Go Back</button>
            <Link to="/blog" className="px-6 py-3 rounded-xl bg-blue-600 text-white font-black">View All Posts</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="text-sm text-slate-400 uppercase font-black tracking-widest mb-2">{post.date} • {post.category}</div>
          <h1 className="text-4xl font-black text-slate-900 mb-4">{post.title}</h1>
          <p className="text-slate-600 mb-6">{post.excerpt}</p>
        </div>

        <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
          <img src={post.img} alt={post.title} className="w-full h-[420px] object-cover" />
        </div>

        <article className="prose max-w-none text-slate-700">
          <p>{post.content}</p>
          <p>— End of post —</p>
        </article>

        <div className="mt-12 flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="px-6 py-3 rounded-2xl bg-slate-100 font-black">Go Back</button>
          <Link to="/blog" className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-black">View All Posts</Link>
        </div>
      </div>
    </div>
  );
};
