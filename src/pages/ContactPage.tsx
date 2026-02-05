
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const ContactPage: React.FC = () => {
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        alert('Security Alert: Only PDF, JPG, and PNG files are allowed.');
        e.target.value = '';
        setFileName(null);
        return;
      }
      setFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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

  return (
    <div className="bg-white min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* The Horizontal Blue Block Form Container */}
        <div className="bg-blue-600 rounded-[4.5rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden flex flex-col lg:flex-row gap-12 items-center">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-indigo-500 rounded-full opacity-20 blur-3xl"></div>

          <div className="relative z-10 lg:w-1/3 text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter leading-tight">Contact Us.</h1>
            <p className="text-blue-100 text-lg font-medium opacity-90 max-w-sm mx-auto lg:mx-0 italic">
              Need roadmap guidance, have a specific question about your degree, or want to report a platform issue? We're here to help.
            </p>
            
            <div className="mt-12 hidden lg:grid grid-cols-1 gap-6">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">📍</div>
                  <div className="text-sm font-bold">Colombo, Sri Lanka</div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">🚀</div>
                  <div className="text-sm font-bold">Global Career Support</div>
               </div>
            </div>
          </div>

          <div className="relative z-10 lg:w-2/3 w-full">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name field */}
              <div className="md:col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] mb-3 ml-2 text-blue-100/70">1. Full Name (Required)</label>
                <input 
                  required
                  name="name"
                  type="text" 
                  placeholder="Ex: Ahamed Masry"
                  className="w-full px-8 py-4 rounded-3xl bg-white text-slate-900 border-none shadow-xl focus:ring-4 focus:ring-blue-400 transition-all font-bold placeholder:text-slate-300"
                />
              </div>

              {/* Subject field */}
              <div className="md:col-span-1">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] mb-3 ml-2 text-blue-100/70">2. Subject (Required)</label>
                <div className="relative">
                  <select 
                    required
                    name="subject"
                    className="w-full px-8 py-4 rounded-3xl bg-white text-slate-900 border-none shadow-xl focus:ring-4 focus:ring-blue-400 transition-all font-bold appearance-none cursor-pointer"
                  >
                    <option value="" disabled selected>Select a category</option>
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
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] mb-3 ml-2 text-blue-100/70">3. Message Details (Required)</label>
                <textarea 
                  required
                  name="message"
                  rows={5}
                  placeholder="Describe your request in detail..."
                  className="w-full px-8 py-5 rounded-[2.5rem] bg-white text-slate-900 border-none shadow-xl focus:ring-4 focus:ring-blue-400 transition-all font-bold placeholder:text-slate-300 resize-none"
                ></textarea>
              </div>

              {/* File Upload field */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] mb-3 ml-2 text-blue-100/70">4. Supporting Docs (PDF/JPG/PNG Required)</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full px-8 py-4 rounded-3xl bg-blue-700/40 border-2 border-dashed border-blue-300/50 text-white cursor-pointer hover:bg-blue-700/60 transition-all flex items-center justify-between group shadow-inner"
                >
                  <span className="font-bold text-sm truncate pr-4 opacity-90">
                    {fileName || "Click to select a file"}
                  </span>
                  <div className="bg-white/10 p-2 rounded-xl group-hover:bg-white/20 transition-colors">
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
                  className="w-full py-5 rounded-3xl font-black text-sm uppercase tracking-widest transition-all shadow-2xl active:scale-95 flex items-center justify-center bg-white text-blue-600 hover:bg-slate-900 hover:text-white"
                >
                  Start Your Journey
                </button>
                <p className="text-center text-[10px] font-bold text-blue-200/50 mt-4 italic uppercase tracking-widest">
                  * Opens your mail client to send request securely.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
