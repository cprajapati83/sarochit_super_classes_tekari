import { useState } from 'react';
import { Target, Eye, Award, CheckCircle, Shield, Landmark, BookOpen, Clock, Users, BadgeHelp, IndianRupee, Video, FileText } from 'lucide-react';

export default function AboutWhy() {
  const [activeTab, setActiveTab] = useState<'director' | 'mission' | 'history'>('director');

  return (
    <section id="about" className="py-20 bg-white dark:bg-brand-slate transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 5. About Coaching Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-brand-border dark:border-slate-800">
          
          {/* Left Column: Rich Text & Tabs */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">DISCOVER OUR INSTITUTION</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white leading-tight">
              A Legacy of Academic Excellence in Tekari Since 2009
            </h2>
            <p className="text-brand-slate/70 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              Founded over 17 years ago, <strong>Sarochit Super Classes</strong> has established itself as the pinnacle of qualitative learning in the Tekari block of Gaya district. Our core objective has always been to bridge the educational gap, offering rural aspirants premium, modern education resources comparable to big state capitals.
            </p>

            {/* Segment Toggles */}
            <div className="flex border-b border-brand-border dark:border-slate-700 gap-4 text-sm font-semibold">
              <button
                onClick={() => setActiveTab('director')}
                className={`pb-3 border-b-2 transition-all ${
                  activeTab === 'director'
                    ? 'border-brand-teal text-brand-teal'
                    : 'border-transparent text-brand-slate/60 dark:text-gray-400 hover:text-brand-teal'
                }`}
              >
                Director's Message
              </button>
              <button
                onClick={() => setActiveTab('mission')}
                className={`pb-3 border-b-2 transition-all ${
                  activeTab === 'mission'
                    ? 'border-brand-teal text-brand-teal'
                    : 'border-transparent text-brand-slate/60 dark:text-gray-400 hover:text-brand-teal'
                }`}
              >
                Mission & Vision
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`pb-3 border-b-2 transition-all ${
                  activeTab === 'history'
                    ? 'border-brand-teal text-brand-teal'
                    : 'border-transparent text-brand-slate/60 dark:text-gray-400 hover:text-brand-teal'
                }`}
              >
                Our Legacy & Milestones
              </button>
            </div>

            {/* Tab Contents */}
            <div className="pt-2">
              {activeTab === 'director' && (
                <div className="space-y-4 animate-fade-in">
                  <blockquote className="border-l-4 border-brand-teal pl-4 italic text-brand-slate/80 dark:text-gray-300">
                    "My target has never been to just complete syllabus booklets. My target is to make children think. When a student in Tekari understands the logic behind a math formula or drafts an elegant paragraph in English, they are ready to compete with candidates from Patna or Delhi. We provide mentorship, discipline, and resources to trigger that success."
                  </blockquote>
                  <div className="flex items-center gap-3 pt-2">
                    <div>
                      <p className="font-display font-bold text-base text-brand-blue dark:text-white">Mr. Ranjan Sir</p>
                      <p className="text-xs text-brand-teal font-mono">Founder & Director, Sarochit Super Classes</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'mission' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in">
                  <div className="bg-brand-gray dark:bg-slate-800/40 p-5 rounded-2xl border border-brand-border/40">
                    <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-3.5">
                      <Target className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-bold text-sm text-brand-slate dark:text-white mb-1.5">Our Mission</h4>
                    <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                      To empower students in local Bihar communities with highest quality, low-cost coaching. We provide comprehensive tools, math short-tricks, and high-tech computer skills to clear board exams and land prestigious government postings.
                    </p>
                  </div>

                  <div className="bg-brand-gray dark:bg-slate-800/40 p-5 rounded-2xl border border-brand-border/40">
                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue dark:text-brand-teal mb-3.5">
                      <Eye className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-bold text-sm text-brand-slate dark:text-white mb-1.5">Our Vision</h4>
                    <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                      To transform Tekari into a prominent academic model town, where every student regardless of their economic background has access to smart classrooms, personal guidance, and guaranteed career acceleration.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'history' && (
                <div className="space-y-4 animate-fade-in text-xs sm:text-sm text-brand-slate/70 dark:text-gray-400 leading-relaxed">
                  <div className="relative pl-6 border-l border-brand-teal/30 space-y-4">
                    <div>
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-brand-teal -translate-x-[4.5px]" />
                      <p className="font-bold text-brand-blue dark:text-brand-teal">2009: The Genesis</p>
                      <p>Started in a humble room in Tekari with just 15 Matric board students under Mr. Ranjan Sir.</p>
                    </div>
                    <div>
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-brand-teal -translate-x-[4.5px]" />
                      <p className="font-bold text-brand-blue dark:text-brand-teal">2015: Expansion to Competitive</p>
                      <p>Launched preparation batches for Bihar State exams, witnessing stellar success ratios in local police recruitments.</p>
                    </div>
                    <div>
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-brand-teal -translate-x-[4.5px]" />
                      <p className="font-bold text-brand-blue dark:text-brand-teal">2021: Going Digital & Smart</p>
                      <p>Built Tekari's premier interactive smart class layout and professional high-speed computer testing lab.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Key Academic Milestones & Image */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-premium p-8 rounded-3xl text-white space-y-6 shadow-xl">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-brand-accent" />
                <h3 className="font-display font-extrabold text-xl">Sarochit Milestones</h3>
              </div>
              
              <ul className="space-y-4 text-xs sm:text-sm font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-brand-teal bg-white rounded-full shrink-0" />
                  <span>500+ Selections in Bihar Police, Railway, BSSC, and Civil Services.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-brand-teal bg-white rounded-full shrink-0" />
                  <span>95% First Division success rate consistently in Matric BSEB board exams.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-brand-teal bg-white rounded-full shrink-0" />
                  <span>Tekari Town's only government-certified training center for Tally & ADCA.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-brand-teal bg-white rounded-full shrink-0" />
                  <span>Consistently voted 5-Star on local directories by parent networks.</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-white/20 flex items-center justify-between">
                <div>
                  <p className="text-xs opacity-80 uppercase tracking-widest font-semibold">INFRASTRUCTURE</p>
                  <p className="text-sm font-bold">Smart Class + AC Lab + Power Backup</p>
                </div>
                <Landmark className="w-10 h-10 opacity-30" />
              </div>
            </div>
          </div>

        </div>

        {/* 6. Why Choose Us Section */}
        <div id="why-choose-us" className="pt-20">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">WHY CHOOSE SAROCHIT CLASSES</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
              Engineered for Student Success and High Scoring Results
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
              We understand what it takes to guide a student from basics to competitive competence. Our learning environment is packed with modern amenities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Expert Faculty</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Direct coaching by Mr. Ranjan Sir and qualified board specialist teachers with a proven syllabus tracking.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-teal/10 dark:bg-brand-teal/20 text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Smart Digital Class</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Classes equipped with high-definition digital smart projectors and multi-sensory diagram visualizations.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Recorded Video Library</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Missed a class? Revise any time using our library of recorded offline lectures, free for regular students.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-teal/10 dark:bg-brand-teal/20 text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Landmark className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">AC Computer Lab</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Dedicated workstations for computer practicals, ADCA certificates, and speed-typing tests on exam setups.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-teal/10 dark:bg-brand-teal/20 text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Small Batch Sizes</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Strict limit of 35-40 students to ensure Mr. Ranjan Sir can monitor and help every student individually.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Weekly Mock Exams</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Bimonthly OMR-based tests for competitive exams and subjective board simulations to maximize final scoring.
              </p>
            </div>

            {/* Card 7 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-teal/10 dark:bg-brand-teal/20 text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <IndianRupee className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Affordable Fees</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Premium-grade tutoring at a fraction of standard Patna/Gaya costs. Flexible installment & EMI plans available.
              </p>
            </div>

            {/* Card 8 */}
            <div className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-teal flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <BadgeHelp className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Daily Doubt Support</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Special 1-on-1 doubt counters active from 5:00 AM to 7:00 PM for all subjects with our helper desk.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
