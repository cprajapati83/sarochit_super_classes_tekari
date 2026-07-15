import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { NOTICES, BLOGS } from '../data';
import { Bell, FileText, Send, Calendar, CheckCircle2, ChevronRight, Calculator, Gift, BookOpen, Star, AlertCircle } from 'lucide-react';

interface InteractiveNoticeDemoProps {
  preSelectedCourseId?: string;
  onSuccess: () => void;
}

export default function InteractiveNoticeDemo({ preSelectedCourseId, onSuccess }: InteractiveNoticeDemoProps) {
  // Demo Booking State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: preSelectedCourseId || 'bssc-railway',
    city: 'Tekari',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Scholarship Slider State
  const [marksPercentage, setMarksPercentage] = useState(75);
  const [estimatedScholarship, setEstimatedScholarship] = useState(15);

  // Notice category filter
  const [activeNoticeCat, setActiveNoticeCat] = useState<'All' | 'Admission' | 'Exam' | 'Result' | 'Events'>('All');

  // Sync pre-selected course if changed from parent
  useEffect(() => {
    if (preSelectedCourseId) {
      setFormData(prev => ({ ...prev, course: preSelectedCourseId }));
    }
  }, [preSelectedCourseId]);

  // Recalculate scholarship dynamic amount
  useEffect(() => {
    let waiver = 10;
    if (marksPercentage >= 95) waiver = 100; // State topper special
    else if (marksPercentage >= 90) waiver = 50; // Super 30 bracket
    else if (marksPercentage >= 80) waiver = 25; // Merit bracket
    else if (marksPercentage >= 70) waiver = 15;
    setEstimatedScholarship(waiver);
  }, [marksPercentage]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBookDemo = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile Number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone.trim().replace(/[\s-+]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit number';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Persist to Local Storage (Durable state for lead preservation!)
    const existingLeads = JSON.parse(localStorage.getItem('sarochit_leads') || '[]');
    const newLead = {
      ...formData,
      id: Date.now().toString(),
      dateSubmitted: new Date().toISOString(),
      scholarshipClaimed: `${estimatedScholarship}%`
    };
    existingLeads.push(newLead);
    localStorage.setItem('sarochit_leads', JSON.stringify(existingLeads));

    setSubmitted(true);
    onSuccess();
    
    // Clear form
    setFormData({
      name: '',
      phone: '',
      email: '',
      course: 'bssc-railway',
      city: 'Tekari',
      message: ''
    });

    // Auto-reset submission success view after some time
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  const handleApplyScholarshipToForm = () => {
    setFormData(prev => ({
      ...prev,
      message: `I have calculated my scholarship eligibility. I scored ${marksPercentage}% in my previous class/exam. I qualify for an estimated ${estimatedScholarship}% fee waiver.`
    }));
    // Scroll smoothly to form
    const formEl = document.getElementById('demo-booking-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredNotices = activeNoticeCat === 'All'
    ? NOTICES
    : NOTICES.filter(n => n.category === activeNoticeCat);

  return (
    <section id="demo-notice" className="py-20 bg-white dark:bg-brand-slate transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Interactive Scholarship Calculator & Booking Form Grid */}
        <div id="demo-booking-form" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-brand-border dark:border-slate-800">
          
          {/* Left: Interactive Calculator */}
          <div className="lg:col-span-5 space-y-6 bg-brand-gray dark:bg-slate-800 p-8 rounded-3xl border border-brand-border dark:border-slate-700/80">
            <div className="flex items-center gap-2 text-brand-teal">
              <Calculator className="w-5 h-5" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest">MST ELIGIBILITY CALCULATOR</span>
            </div>

            <h3 className="font-display font-black text-xl text-brand-slate dark:text-white leading-tight">
              Calculate Your Scholarship & Fee Waiver
            </h3>
            
            <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed font-sans">
              Adjust the slider to represent your Matric (10th) or Intermediate (12th) Board marks. Discover your potential discount on courses by Mr. Ranjan Sir.
            </p>

            <div className="space-y-4 pt-4 border-t border-brand-border/40 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-brand-slate dark:text-white font-sans">Your Exam Marks:</span>
                <span className="text-lg font-mono font-black text-brand-teal bg-brand-teal/10 px-2.5 py-0.5 rounded">
                  {marksPercentage}%
                </span>
              </div>

              <input 
                type="range" 
                min="50" 
                max="100" 
                value={marksPercentage}
                onChange={(e) => setMarksPercentage(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-teal"
              />

              <div className="flex items-center justify-between text-[10px] text-brand-slate/50 dark:text-gray-400 font-mono">
                <span>50% Minimum</span>
                <span>100% State Topper</span>
              </div>
            </div>

            {/* Calculated Discount Card */}
            <div className="bg-gradient-premium p-5 rounded-2xl text-white text-center space-y-2 relative overflow-hidden shadow-md">
              <div className="absolute top-1 right-1 opacity-10">
                <Gift className="w-20 h-20" />
              </div>
              
              <p className="text-xs opacity-90 uppercase tracking-widest font-semibold font-mono">ESTIMATED FEE WAIVER</p>
              <p className="font-display font-black text-4xl">{estimatedScholarship}% SCHOLARSHIP</p>
              
              <p className="text-[10px] opacity-80 leading-snug">
                {estimatedScholarship === 100 
                  ? "★ Ranjan Sir Super 30 Board Selection - 100% Tuition Waiver!" 
                  : `Waiver is applicable on full course payment for competitive or computer DCA batches.`}
              </p>
            </div>

            <button
              onClick={handleApplyScholarshipToForm}
              className="w-full py-3 bg-white dark:bg-slate-900 border border-brand-teal text-brand-teal dark:text-brand-teal hover:bg-brand-teal/5 font-bold rounded-xl text-xs transition-all text-center flex items-center justify-center gap-1"
            >
              <span>Apply Scholarship to Lead Form</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right: Premium Lead Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">RESERVE A TRIAL SLOT</p>
              <h2 className="font-display font-black text-3xl text-brand-blue dark:text-white mt-1 leading-tight">
                Register For 3-Day Free Trial Class
              </h2>
              <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-xs sm:text-sm mt-1">
                Attend live lectures, inspect practical labs, and check Ranjan Sir’s shortcut math methodologies completely free.
              </p>
            </div>

            {submitted ? (
              <div className="bg-brand-teal/10 dark:bg-brand-teal/20 border border-brand-teal/30 p-8 rounded-3xl text-center space-y-4 animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-brand-teal mx-auto" />
                <h3 className="font-display font-bold text-lg text-brand-slate dark:text-white">Trial Request Submitted!</h3>
                <p className="text-xs text-brand-slate/75 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
                  Excellent! Your lead details have been stored securely. Mr. Ranjan Sir or our admission office will contact you via phone on <strong className="text-brand-blue dark:text-white">080769 85315</strong> within 2 hours to confirm your active batch timing.
                </p>
                <div className="pt-2">
                  <a
                    href="https://wa.me/918076985315?text=Hi%20Ranjan%20Sir,%20I%20just%20submitted%20the%20Free%20Demo%20Form%20on%20the%20website.%20My%20name%20is%20ready."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#25D366] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow"
                  >
                    <span>Instant WhatsApp Follow-up</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookDemo} className="space-y-4 font-sans text-sm text-brand-slate">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">Full Name *</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="e.g. Rahul Kumar Singh"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal focus:bg-white"
                    />
                    {errors.name && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.name}</p>}
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">Mobile Number (10 Digit) *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="e.g. 9123456789"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal focus:bg-white"
                    />
                    {errors.phone && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Course Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">Target Study Course</label>
                    <select 
                      name="course"
                      value={formData.course}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal focus:bg-white"
                    >
                      <option value="bssc-railway">BSSC, Civil Court & Railway Special</option>
                      <option value="ssc-chsl-cgl">SSC Foundation Combo Batch</option>
                      <option value="intermediate-science">Class 11th & 12th Board Science</option>
                      <option value="matric-foundation">Class 10th (Matric) Success Batch</option>
                      <option value="adca-computer">ADCA Diploma + Typing</option>
                      <option value="spoken-english">Spoken English & Personality</option>
                    </select>
                  </div>

                  {/* Address/City */}
                  <div>
                    <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">City/Village Name</label>
                    <input 
                      type="text" 
                      name="city"
                      placeholder="e.g. Tekari, Bihar"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal focus:bg-white"
                    />
                  </div>
                </div>

                {/* Message / Scholarship Details */}
                <div>
                  <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">Optional Notes / Scholarship Claims</label>
                  <textarea 
                    name="message"
                    rows={3}
                    placeholder="Provide queries regarding timings, discounts or target syllabus topics..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-gray-50 dark:bg-slate-800 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-brand-teal hover:bg-brand-teal/90 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Register Free Slot & Lock Scholarship Waiver</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* 17. Latest Notice Board */}
        <div id="noticeboard" className="py-20 border-b border-brand-border dark:border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold text-center md:text-left">OFFICIAL ANNOUNCEMENTS</p>
              <h2 className="font-display font-black text-3xl text-brand-blue dark:text-white mt-1 text-center md:text-left">
                Latest Notice & Alerts
              </h2>
            </div>

            {/* Notice Categories Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(['All', 'Admission', 'Exam', 'Result', 'Events'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveNoticeCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeNoticeCat === cat
                      ? 'bg-brand-blue text-white dark:bg-brand-teal'
                      : 'bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700 text-brand-slate/70 dark:text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNotices.map((notice) => (
              <div 
                key={notice.id}
                className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                  <Bell className="w-5 h-5 animate-pulse" />
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-bold uppercase text-brand-teal bg-brand-teal/10 px-2 py-0.5 rounded border border-brand-teal/20">
                      {notice.category}
                    </span>
                    <span className="text-[10px] font-mono text-brand-slate/50 dark:text-gray-400 font-bold">{notice.date}</span>
                  </div>

                  <h3 className="font-display font-bold text-sm text-brand-slate dark:text-white leading-snug">
                    {notice.title}
                  </h3>

                  <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed font-sans line-clamp-2">
                    {notice.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 18. Blog Section */}
        <div id="blog" className="pt-20">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">EDUCATIONAL BLOG & GUIDES</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
              Tips and Guides from Ranjan Sir
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
              Learn shortcuts, language enhancement strategies, and smart career tips written explicitly by our core mentors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map((blog) => (
              <div 
                key={blog.id}
                className="bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video overflow-hidden relative">
                    <img 
                      src={blog.image} 
                      alt={blog.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-brand-teal text-white font-mono text-[9px] font-bold uppercase px-2 py-1 rounded">
                      {blog.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center gap-2 text-[10px] text-brand-slate/50 dark:text-gray-400 font-mono font-bold">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>

                    <h3 className="font-display font-black text-sm sm:text-base text-brand-slate dark:text-white group-hover:text-brand-teal transition-colors line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed font-sans line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-brand-border/30 dark:border-slate-700/60 mt-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-brand-blue dark:text-brand-teal">By {blog.author}</span>
                  <span className="text-brand-teal font-bold flex items-center gap-1 hover:underline cursor-pointer">
                    Read Guide <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
