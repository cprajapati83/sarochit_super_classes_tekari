import { useState } from 'react';
import { Course, Faculty } from '../types';
import { COURSES, FACULTY } from '../data';
import { BookOpen, Clock, GraduationCap, Star, ArrowRight, CheckCircle2, ChevronRight, Sparkles, Phone, MessageCircle } from 'lucide-react';

interface CoursesFacultyProps {
  onSelectCourse: (course: Course) => void;
}

export default function CoursesFaculty({ onSelectCourse }: CoursesFacultyProps) {
  const [activeTab, setActiveTab] = useState<'All' | 'Competitive' | 'Academic' | 'Computer' | 'Language'>('All');

  const filteredCourses = activeTab === 'All' 
    ? COURSES 
    : COURSES.filter(c => c.category === activeTab);

  return (
    <section id="courses" className="py-20 bg-brand-gray dark:bg-[#090d16] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Course Header & Tabs */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">EXPLORE OUR PROGRAMS</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
            Comprehensive Training Curriculums
          </h2>
          <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
            Whether preparing for high school boards, competitive central and state jobs, or mastering digital computer applications, find the perfect batch here.
          </p>

          {/* Dynamic Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {(['All', 'Competitive', 'Academic', 'Computer', 'Language'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-brand-teal text-white shadow-md shadow-brand-teal/20'
                    : 'bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 text-brand-slate/75 dark:text-gray-300 hover:border-brand-teal'
                }`}
              >
                {tab} {tab === 'All' ? '' : 'Courses'}
              </button>
            ))}
          </div>
        </div>

        {/* 7. Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => {
            const discountPercentage = Math.round(((course.originalFee - course.discountedFee) / course.originalFee) * 100);
            return (
              <div 
                key={course.id}
                className="bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1.5 flex flex-col relative group"
              >
                {/* Popular Ribbon / Discount Badge */}
                {course.popular && (
                  <div className="absolute top-4 left-4 z-10 bg-brand-accent text-brand-slate font-bold font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Popular Batch</span>
                  </div>
                )}
                
                <div className="absolute top-4 right-4 z-10 bg-brand-teal text-white font-black font-mono text-xs px-2.5 py-1 rounded-full shadow-md">
                  {discountPercentage}% OFF
                </div>

                {/* Course Thumbnail */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={course.image} 
                    alt={course.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
                    <span className="bg-brand-blue/90 px-2.5 py-1 rounded-md uppercase font-mono tracking-wider">
                      {course.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-accent" />
                      {course.duration}
                    </span>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg text-brand-slate dark:text-white leading-snug group-hover:text-brand-teal transition-colors line-clamp-2">
                      {course.name}
                    </h3>
                    
                    <p className="text-xs text-brand-slate/60 dark:text-gray-400 mt-2.5 line-clamp-3">
                      {course.description}
                    </p>

                    {/* Eligibility & Career Title */}
                    <div className="mt-4 pt-4 border-t border-brand-border/40 dark:border-slate-700 space-y-2">
                      <p className="text-[11px] font-semibold text-brand-slate/60 dark:text-gray-400">
                        ELIGIBILITY: <span className="text-brand-slate dark:text-white font-bold">{course.eligibility}</span>
                      </p>
                      
                      {/* Features bullets */}
                      <div className="space-y-1.5 pt-1.5">
                        {course.features.slice(0, 3).map((f, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-brand-slate/85 dark:text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and Action Bottom Bar */}
                  <div className="mt-6 pt-4 border-t border-brand-border dark:border-slate-700">
                    <div className="flex items-baseline justify-between mb-4">
                      <div>
                        <span className="text-xs text-brand-slate/50 dark:text-gray-400 line-through">₹{course.originalFee}</span>
                        <div className="text-xl font-display font-black text-brand-blue dark:text-brand-teal flex items-baseline">
                          ₹{course.discountedFee}
                          <span className="text-[10px] text-brand-slate/60 dark:text-gray-400 font-normal ml-1">full course</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-[10px] font-semibold text-brand-accent uppercase tracking-wider bg-brand-accent/10 px-2 py-0.5 rounded font-mono">
                          Installments available
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => onSelectCourse(course)}
                        className="w-full bg-brand-teal hover:bg-brand-teal/90 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow-md transition-all text-center flex items-center justify-center gap-1"
                      >
                        <span>Enroll Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      
                      <a
                        href={`https://wa.me/918076985315?text=Hi%20Ranjan%20Sir,%20I%20am%20interested%20in%20enrolling%20for%20${encodeURIComponent(course.name)}.`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full bg-gray-50 dark:bg-slate-700/60 hover:bg-gray-100 dark:hover:bg-slate-700 text-brand-slate dark:text-gray-200 border border-brand-border dark:border-slate-700 font-bold py-2.5 px-3 rounded-xl text-xs transition-all text-center flex items-center justify-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]/10" />
                        <span>Chat Info</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 9. Faculty Section */}
        <div id="faculty" className="mt-28 pt-20 border-t border-brand-border dark:border-slate-800">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">MEET OUR ACADEMIC LEADERS</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
              Gaya’s Premier Mentoring Minds
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
              Learn from teachers who have produced top ranks. Our faculty offers rigorous training, daily mentoring, and specialized short-cut math techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FACULTY.map((teacher) => (
              <div 
                key={teacher.id}
                className="bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={teacher.image} 
                    alt={teacher.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-transparent opacity-85" />
                  
                  {/* Stats Tag */}
                  <div className="absolute bottom-4 left-4 bg-brand-teal/90 text-white font-mono text-xs font-bold px-3 py-1 rounded-md shadow-md">
                    {teacher.experience} Exp
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="font-display font-black text-lg text-brand-slate dark:text-white leading-tight">
                      {teacher.name}
                    </h3>
                    <p className="text-xs text-brand-teal font-mono mt-1 font-semibold">{teacher.qualification}</p>
                  </div>

                  <p className="text-xs text-brand-slate/60 dark:text-gray-400 font-sans italic">
                    Specialization: <strong className="text-brand-slate dark:text-gray-200">{teacher.specialization}</strong>
                  </p>

                  <p className="text-xs text-brand-slate/75 dark:text-gray-300 leading-relaxed font-sans line-clamp-3">
                    {teacher.bio}
                  </p>

                  <div className="pt-4 border-t border-brand-border/40 dark:border-slate-700 flex items-center justify-between gap-4">
                    <span className="text-[10px] text-brand-accent font-mono font-bold uppercase bg-brand-accent/10 px-2 py-0.5 rounded">
                      Available at Desk
                    </span>
                    
                    <a
                      href="tel:08076985315"
                      className="text-xs text-brand-teal font-bold flex items-center gap-1 hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Contact Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
