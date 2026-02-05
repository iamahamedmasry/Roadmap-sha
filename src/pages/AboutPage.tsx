import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-white min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black text-slate-900 mb-4">About RoadmapSha</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">We build clear, local-first career roadmaps so Sri Lankan students and graduates can compete globally with confidence.</p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-start">
          <div>
            <h2 className="text-2xl font-black text-slate-900 mb-4">Our Mission</h2>
            <p className="text-slate-600 mb-6">To empower Sri Lankan youth with practical guidance, realistic milestones, and resources tailored to local education and the global job market.</p>

            <h3 className="text-xl font-black text-slate-900 mb-3">What we do</h3>
            <ul className="list-disc ml-6 text-slate-600 space-y-3">
              <li>Create step-by-step degree roadmaps</li>
              <li>Curate free and paid courses</li>
              <li>Share industry insights and interview tips</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-black text-slate-900 mb-4">Our Values</h2>
            <ul className="text-slate-600 space-y-3">
              <li><strong>Local-first:</strong> We contextualize advice for Sri Lankan students.</li>
              <li><strong>Practical:</strong> Milestone-based learning you can act on today.</li>
              <li><strong>Accessible:</strong> Free guidance where possible.</li>
            </ul>
          </div>
        </section>

        <section className="mb-16">
          <h3 className="text-2xl font-black text-slate-900 mb-6 text-center">Meet the Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {(() => {
              const team = [
                { name: 'Ahamed Masry', role: 'Founder & Product', avatar: 'C:\\Users\\Asus\\Downloads\\roadmapsha\\Photos\\Masry.jpg' },
                { name: 'Sanduni', role: 'Community & Ops', avatar: 'https://i.pravatar.cc/150?u=sanduni' },
                { name: 'Nimesha', role: 'Content & Partnerships', avatar: 'https://i.pravatar.cc/150?u=nimesha' },
                { name: 'Roshan', role: 'Research & Data', avatar: 'https://i.pravatar.cc/150?u=roshan' }
              ];

              const getAvatarSrc = (avatar: string) => {
                if (!avatar) return 'https://i.pravatar.cc/150?u=placeholder';
                if (/^https?:\/\//.test(avatar)) return avatar;

                // Detect Windows absolute path (e.g. C:\Users\...) or backslashes
                const isWindowsPath = /^[A-Za-z]:\\\\/.test(avatar) || avatar.includes('\\');
                if (isWindowsPath) {
                  const parts = avatar.split(/[:\\\\/]+/);
                  const basename = parts[parts.length - 1];
                  console.warn(`Detected local file path for avatar (${avatar}). Please copy ${basename} into your project's public/images folder and it will be served from /images/${basename}`);
                  return `/images/${basename}`; // user should copy photo into public/images
                }

                // Treat as relative path
                return avatar;
              };

              return team.map((m) => {
                const src = getAvatarSrc(m.avatar);
                return (
                  <div key={m.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                      <img
                        src={src}
                        alt={m.name}
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://i.pravatar.cc/150?u=placeholder'; }}
                      />
                    </div>
                    <h4 className="font-black text-slate-900">{m.name}</h4>
                    <p className="text-slate-500 text-sm mt-2">{m.role}</p>
                  </div>
                );
              });
            })()}
          </div>
        </section>

        <div className="text-center">
          <Link to="/contact" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-3xl font-black">Get in touch</Link>
        </div>
      </div>
    </div>
  );
};
