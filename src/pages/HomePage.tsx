
import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { roles } from '../data';
import { blogs } from '../data/blogs';
import { RoadmapCard } from '../components/RoadmapCard';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [loopIndex, setLoopIndex] = useState(0);
  
  // Form State
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Visibility states for section lines
  const [roadmapsLineVisible, setRoadmapsLineVisible] = useState(false);
  const [guideLineVisible, setGuideLineVisible] = useState(false);
  const [voicesLineVisible, setVoicesLineVisible] = useState(false);
  const [blogsLineVisible, setBlogsLineVisible] = useState(false);

  // Refs for section lines
  const roadmapsLineRef = useRef<HTMLDivElement>(null);
  const guideLineRef = useRef<HTMLDivElement>(null);
  const voicesLineRef = useRef<HTMLDivElement>(null);
  const blogsLineRef = useRef<HTMLDivElement>(null);

  const titleLoopItems = [
    { text: 'in Sri Lanka 🇱🇰', color: 'text-emerald-400' },
    { text: 'from Colombo 🏙️', color: 'text-orange-400' },
    { text: 'for SL Students 🎓', color: 'text-blue-400' },
    { text: 'locally to globally 🌍', color: 'text-purple-400' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLoopIndex((prev) => (prev + 1) % titleLoopItems.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observerOptions = { 
      threshold: 0.2, 
      rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.target === roadmapsLineRef.current) {
          setRoadmapsLineVisible(entry.isIntersecting);
        }
        if (entry.target === guideLineRef.current) {
          setGuideLineVisible(entry.isIntersecting);
        }
        if (entry.target === voicesLineRef.current) {
          setVoicesLineVisible(entry.isIntersecting);
        }
        if (entry.target === blogsLineRef.current) {
          setBlogsLineVisible(entry.isIntersecting);
        }
      });
    }, observerOptions);

    if (roadmapsLineRef.current) observer.observe(roadmapsLineRef.current);
    if (guideLineRef.current) observer.observe(guideLineRef.current);
    if (voicesLineRef.current) observer.observe(voicesLineRef.current);
    if (blogsLineRef.current) observer.observe(blogsLineRef.current);

    return () => observer.disconnect();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        alert('Invalid file format. Please upload PDF, JPG, or PNG only.');
        e.target.value = '';
        setFileName(null);
        return;
      }
      setFileName(file.name);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;
    
    const recipient = "ahamedmasry2003@gmail.com";
    const mailSubject = encodeURIComponent(`RoadmapSha Inquiry: ${subject}`);
    const mailBody = encodeURIComponent(
      `Full Name: ${name}\n` +
      `Subject: ${subject}\n\n` +
      `Message:\n${message}\n\n` +
      (fileName ? `[Please attach the selected file: ${fileName}]` : "")
    );

    // Opening Gmail/Mail client via mailto
    window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  };

  const testimonials = [
    { 
      name: 'Kavindu Perera', 
      role: 'Software Engineer @ WSO2', 
      text: 'RoadmapSha helped me identify the exact stack I needed to land my internship. The focus on DSA was spot on for Lankan companies.', 
      avatar: 'https://i.pravatar.cc/150?u=kavindu' 
    },
    { 
      name: 'Sanduni Silva', 
      role: 'HR Executive @ MAS', 
      text: 'The local industry tips about labor laws were a lifesaver during my first interview. It gives you a huge edge.', 
      avatar: 'https://i.pravatar.cc/150?u=sanduni' 
    },
    { 
      name: 'Tharindu Fernando', 
      role: 'Chartered Accountant', 
      text: 'Finding free global courses to supplement my CA studies was exactly what I needed to stand out in the finance sector.', 
      avatar: 'https://i.pravatar.cc/150?u=tharindu' 
    },
    { 
      name: 'Nimesha Rathnayake', 
      role: 'Product Manager @ Dialog', 
      text: 'Transitioning from science to tech was scary, but the clear milestones made it achievable step by step.', 
      avatar: 'https://i.pravatar.cc/150?u=nimesha' 
    },
    { 
      name: 'Amara Gunawardena', 
      role: 'QA Engineer @ Sysco LABS', 
      text: 'The certification paths are so well-organized. I knew exactly which ones to prioritize for the Lankan market.', 
      avatar: 'https://i.pravatar.cc/150?u=amara' 
    },
    { 
      name: 'Roshan Abeysekara', 
      role: 'Data Analyst @ HSBC', 
      text: 'The salary insights helped me negotiate my first offer with confidence. Truly a game-changer for graduates.', 
      avatar: 'https://i.pravatar.cc/150?u=roshan' 
    },
  ];

  const firstRowRoles = roles.slice(0, 3);
  const secondRowRoles = roles.slice(3, 6);

  const guideVideos = [
    {
      title: "1. Navigating Your Roadmap",
      desc: "Learn how to find your specific degree and understand the milestone markers for your career journey.",
      img: "https://img.youtube.com/vi/bFew8mgQJ9o/maxresdefault.jpg",
      url: "https://youtu.be/bFew8mgQJ9o?si=sm3ZnC1BzRk7-to3"
    },
    {
      title: "2. Finding Free Resources",
      desc: "We show you how to unlock the global free courses and certifications linked inside every roadmap.",
      img: "https://img.youtube.com/vi/bFew8mgQJ9o/maxresdefault.jpg",
      url: "https://youtu.be/bFew8mgQJ9o?si=sm3ZnC1BzRk7-to3"
    },
    {
      title: "3. Applying Locally vs Globally",
      desc: "See how to use our localized salary insights and direct job links to apply for roles in SL or abroad.",
      img: "https://img.youtube.com/vi/bFew8mgQJ9o/maxresdefault.jpg",
      url: "https://youtu.be/bFew8mgQJ9o?si=sm3ZnC1BzRk7-to3"
    }
  ];

  return (
    <div className="bg-white">
      {/* CSS for Marquees */}
      <style>{`
        @keyframes marqueeRight { 
          0% { transform: translateX(-50%); } 
          100% { transform: translateX(0); } 
        }
        @keyframes marqueeLeft { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        }
        .animate-marquee-right { animation: marqueeRight 40s linear infinite; }
        .animate-marquee-left { animation: marqueeLeft 40s linear infinite; }
        .marquee-container:hover .marquee-content { animation-play-state: paused; }
        
        .contact-input::placeholder { color: #cbd5e1; font-weight: 500; }
      `}</style>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover scale-105 filter brightness-[0.4]">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-scenic-railway-passing-through-a-forest-4254-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-transparent to-slate-900/80"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <h1 className="text-6xl md:text-9xl font-black mb-4 tracking-tighter leading-none">
            Your Shortcut to a<br />
            <span className="text-orange-500 block mt-2 drop-shadow-2xl">Global Career</span>
          </h1>
          
          <div className="flex flex-col items-center justify-center mb-10">
            <div className="h-10 relative flex justify-center items-center overflow-hidden italic font-black text-2xl md:text-4xl">
              <span className={`transition-all duration-700 block ${titleLoopItems[loopIndex].color}`}>
                {titleLoopItems[loopIndex].text}
              </span>
            </div>
          </div>
          
          <p className="text-lg md:text-xl text-slate-200/90 mb-12 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-lg">
            Stop guessing your future. Access step-by-step career roadmaps tailored for the Sri Lankan education system and the global job market.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/explore" className="w-full sm:w-auto bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-500 hover:-translate-y-1 transition-all active:scale-95 shadow-[0_0_30px_rgba(37,99,235,0.4)]">
              Explore Roadmaps
            </Link>
          </div>
        </div>
      </section>

      {/* Top Degree Roadmaps */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 flex flex-col items-center">
            <div className="relative inline-block pb-4">
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">Top Degree Roadmaps</h2>
              <div 
                ref={roadmapsLineRef}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 bg-yellow-400 rounded-full transition-all duration-[1000ms] ease-in-out origin-center"
                style={{ 
                  width: '80%',
                  transform: `translateX(-50%) scaleX(${roadmapsLineVisible ? 1 : 0})`,
                  opacity: roadmapsLineVisible ? 1 : 0
                }}
              ></div>
            </div>
            <p className="text-slate-500 font-medium mt-6">Join 5,000+ students navigating their path.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {firstRowRoles.map(role => <RoadmapCard key={role.id} role={role} onClick={(id) => navigate(`/role/${id}`)} />)}
            {secondRowRoles.map(role => <RoadmapCard key={role.id} role={role} onClick={(id) => navigate(`/role/${id}`)} />)}
          </div>
        </div>
      </section>

      {/* How to use Section */}
      <section id="guide" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 flex flex-col items-center">
            <div className="relative inline-block pb-4">
              <h2 className="text-5xl font-black text-slate-900 tracking-tight italic">How to use RoadmapSha</h2>
              <div 
                ref={guideLineRef}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 bg-yellow-400 rounded-full transition-all duration-[1000ms] ease-in-out origin-center"
                style={{ 
                  width: '80%',
                  transform: `translateX(-50%) scaleX(${guideLineVisible ? 1 : 0})`,
                  opacity: guideLineVisible ? 1 : 0
                }}
              ></div>
            </div>
            <p className="text-slate-500 font-medium mt-8 text-lg">Follow these step-by-step video guides to maximize your experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {guideVideos.map((video, i) => (
              <a key={i} href={video.url} target="_blank" rel="noopener noreferrer" className="flex flex-col group">
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl border-4 border-white transition-all hover:shadow-2xl hover:-translate-y-1">
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all z-10">
                    <div className="w-16 h-16 bg-white/90 text-blue-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform backdrop-blur-sm">
                      <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" /></svg>
                    </div>
                  </div>
                  <img src={video.img} className="w-full h-full object-cover transition-transform duration-500" alt={video.title} />
                </div>
                <div className="mt-6 px-2">
                  <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{video.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">{video.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Voices of Success */}
      <section className="py-24 bg-white overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 flex flex-col items-center">
          <div className="relative inline-block pb-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">Voices of Success</h2>
            <div 
              ref={voicesLineRef}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 bg-yellow-400 rounded-full transition-all duration-[1000ms] ease-in-out origin-center"
              style={{ 
                width: '80%',
                transform: `translateX(-50%) scaleX(${voicesLineVisible ? 1 : 0})`,
                opacity: voicesLineVisible ? 1 : 0
              }}
            ></div>
          </div>
          <p className="text-slate-500 font-medium mt-6">Industry stories from our growing community of professionals.</p>
        </div>
        
        <div className="marquee-container relative flex overflow-hidden w-full">
          <div className="flex animate-marquee-left marquee-content py-8 w-max">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="flex-none w-[320px] md:w-[400px] mx-6">
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center h-full group">
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-8 border-4 border-slate-50 shadow-lg group-hover:scale-110 transition-transform duration-500">
                    <img src={t.avatar} className="w-full h-full object-cover" alt={t.name} />
                  </div>
                  <p className="text-slate-600 italic text-base leading-relaxed mb-8 font-medium">"{t.text}"</p>
                  <div className="mt-auto">
                    <h5 className="font-black text-slate-900 text-lg tracking-tight">{t.name}</h5>
                    <p className="text-blue-600 text-xs font-black uppercase tracking-widest mt-2">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Insights */}
      <section className="py-24 bg-slate-50 overflow-hidden text-center border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col items-center">
          <div className="relative inline-block pb-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">Recent Insights</h2>
            <div 
              ref={blogsLineRef}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 bg-yellow-400 rounded-full transition-all duration-[1000ms] ease-in-out origin-center"
              style={{ 
                width: '80%',
                transform: `translateX(-50%) scaleX(${blogsLineVisible ? 1 : 0})`,
                opacity: blogsLineVisible ? 1 : 0
              }}
            ></div>
          </div>
          <p className="text-slate-500 font-medium mt-6">Industry trends curated for the local context.</p>
        </div>
        
        <div className="space-y-4">
          <div className="marquee-container relative flex overflow-hidden w-full">
            <div className="flex animate-marquee-right marquee-content py-4 w-max">
              {[...blogs, ...blogs].map((blog, idx) => (
                <div key={`row1-${blog.id}-${idx}`} className="flex-none w-[350px] mx-4">
                  <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all p-5 flex flex-col h-full group text-left">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 relative">
                      <img src={blog.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={blog.title} />
                    </div>
                    <h4 className="text-xl font-bold leading-snug mb-3 flex-grow text-slate-900">{blog.title}</h4>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-black uppercase mt-4">
                      <span>{blog.date}</span>
                      <Link to={`/blog/${blog.id}`} className="text-blue-600 group-hover:underline font-bold">Read More →</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="marquee-container relative flex overflow-hidden w-full">
            <div className="flex animate-marquee-left marquee-content py-4 w-max">
              {[...blogs.slice().reverse(), ...blogs.slice().reverse()].map((blog, idx) => (
                <div key={`row2-${blog.id}-${idx}`} className="flex-none w-[350px] mx-4">
                  <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all p-5 flex flex-col h-full group text-left">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 relative">
                      <img src={blog.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={blog.title} />
                    </div>
                    <h4 className="text-xl font-bold leading-snug mb-3 flex-grow text-slate-900">{blog.title}</h4>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-black uppercase mt-4">
                      <span>{blog.date}</span>
                      <Link to={`/blog/${blog.id}`} className="text-blue-600 group-hover:underline font-bold">Read More →</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Contact Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-blue-600 p-8 md:p-16 rounded-[4.5rem] text-white shadow-2xl relative overflow-hidden flex flex-col lg:flex-row gap-12 items-center">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>

            <div className="relative z-10 lg:w-1/3 text-center lg:text-left">
              <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter leading-tight">Contact Us.</h2>
              <p className="text-blue-100 text-lg font-medium opacity-80 italic max-w-sm mx-auto lg:mx-0">
                Need personalized roadmap guidance or want to report a bug? Our team is ready to assist you in your global career journey.
              </p>
              <div className="mt-10 hidden lg:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-blue-200/50">Direct Support</div>
                    <div className="font-bold text-sm">ahamedmasry2003@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 lg:w-2/3 w-full">
              <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                {/* Name field */}
                <div className="md:col-span-1">
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] mb-2 text-blue-100/70 ml-2">1. FULL NAME (REQUIRED)</label>
                  <input 
                    required
                    name="name"
                    type="text" 
                    placeholder="Enter your name"
                    className="contact-input w-full px-8 py-4 rounded-3xl bg-white text-slate-900 border-none shadow-lg focus:ring-4 focus:ring-blue-400 transition-all font-bold"
                  />
                </div>

                {/* Subject field */}
                <div className="md:col-span-1">
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] mb-2 text-blue-100/70 ml-2">2. SUBJECT (REQUIRED)</label>
                  <div className="relative">
                    <select 
                      required
                      name="subject"
                      className="w-full px-8 py-4 rounded-3xl bg-white text-slate-900 border-none shadow-lg focus:ring-4 focus:ring-blue-400 transition-all font-bold appearance-none cursor-pointer"
                    >
                      <option value="" disabled selected>Select reason</option>
                      <option value="Bug / Issue Report (Roadmapsha)">Bug / Issue Report (Roadmapsha)</option>
                      <option value="Career Roadmap Guidance Request">Career Roadmap Guidance Request</option>
                      <option value="Degree & Education Guidance (FAQ Candidate)">Degree & Education Guidance (FAQ Candidate)</option>
                      <option value="Other / General Inquiry">Other / General Inquiry</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Message field */}
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] mb-2 text-blue-100/70 ml-2">3. YOUR MESSAGE (REQUIRED)</label>
                  <textarea 
                    required
                    name="message"
                    rows={4}
                    placeholder="How can we help your career journey?"
                    className="contact-input w-full px-8 py-5 rounded-[2.5rem] bg-white text-slate-900 border-none shadow-lg focus:ring-4 focus:ring-blue-400 transition-all font-bold resize-none"
                  ></textarea>
                </div>

                {/* File Upload field */}
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-[0.25em] mb-2 text-blue-100/70 ml-2">4. ATTACHMENT (REQUIRED: PDF/JPG/PNG)</label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-8 py-4 rounded-3xl bg-blue-700/50 border-2 border-dashed border-blue-400 text-white cursor-pointer hover:bg-blue-700 transition-all flex items-center justify-between shadow-inner group"
                  >
                    <span className="font-bold text-sm truncate pr-4 opacity-90">
                      {fileName || "Select PDF, JPG, or PNG"}
                    </span>
                    <div className="bg-white/10 p-2 rounded-xl group-hover:bg-white/20 transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                    </div>
                  </div>
                  <input 
                    required
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                  />
                </div>

                {/* Submit Button */}
                <div className="md:col-span-2 pt-4">
                  <button 
                    type="submit"
                    className="w-full py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4 bg-white text-blue-600 hover:bg-slate-900 hover:text-white"
                  >
                    START YOUR JOURNEY
                  </button>
                  <p className="text-center text-[10px] font-bold text-blue-200/50 mt-4 italic uppercase tracking-widest">
                    * Clicking will open your Gmail to send the request securely.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
