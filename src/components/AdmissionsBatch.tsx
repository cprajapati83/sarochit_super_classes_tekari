import { useState } from 'react';
import { BATCH_TIMINGS } from '../data';
import { Calendar, Clock, ChevronRight, BookOpen, AlertCircle, Sparkles, CheckCircle2, CircleDollarSign } from 'lucide-react';

interface AdmissionsBatchProps {
  onOpenDemo: () => void;
}

export default function AdmissionsBatch({ onOpenDemo }: AdmissionsBatchProps) {
  const [activeMode, setActiveMode] = useState<'All' | 'Offline' | 'Online' | 'Hybrid'>('All');

  const filteredTimings = activeMode === 'All'
    ? BATCH_TIMINGS
    : BATCH_TIMINGS.filter(b => b.mode === activeMode);

  return (
    <section id="timings" className="py-20 bg-brand-gray dark:bg-[#090d16] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 13. Admission Process Timeline */}
        <div className="pb-20 border-b border-brand-border dark:border-slate-800">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">SIMPLE 4-STEP ADMISSION PROCESS</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
              Your Roadmap to Educational Triumph
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
              Joining Sarochit Super Classes in Tekari is incredibly straightforward. Here is how you can begin your training under Ranjan Sir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-brand-border dark:border-slate-700 shadow-sm relative group hover:border-brand-teal transition-colors">
              <div className="absolute top-4 right-4 text-3xl font-display font-black text-brand-teal/20 group-hover:text-brand-teal/40 transition-colors">01</div>
              <div className="w-10 h-10 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-5 font-bold font-mono">STEP</div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Registration</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Fill the 3-day free demo class form online or call Mr. Ranjan Sir directly at 080769 85315.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-brand-border dark:border-slate-700 shadow-sm relative group hover:border-brand-teal transition-colors">
              <div className="absolute top-4 right-4 text-3xl font-display font-black text-brand-teal/20 group-hover:text-brand-teal/40 transition-colors">02</div>
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue dark:text-brand-teal flex items-center justify-center mb-5 font-bold font-mono">STEP</div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Expert Counseling</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Visit our center in Tekari. Ranjan Sir will personally counsel the student based on strength analyses.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-brand-border dark:border-slate-700 shadow-sm relative group hover:border-brand-teal transition-colors">
              <div className="absolute top-4 right-4 text-3xl font-display font-black text-brand-teal/20 group-hover:text-brand-teal/40 transition-colors">03</div>
              <div className="w-10 h-10 rounded-xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mb-5 font-bold font-mono">STEP</div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Installment Payment</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Register after trial completion. Avail easy installments, scholarship test discounts or sibling waivers.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-brand-border dark:border-slate-700 shadow-sm relative group hover:border-brand-teal transition-colors">
              <div className="absolute top-4 right-4 text-3xl font-display font-black text-brand-teal/20 group-hover:text-brand-teal/40 transition-colors">04</div>
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue dark:text-brand-teal flex items-center justify-center mb-5 font-bold font-mono">STEP</div>
              <h3 className="font-display font-bold text-base text-brand-slate dark:text-white mb-2">Join Assigned Batch</h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 leading-relaxed">
                Collect your ID badge, printed syllabus worksheets, textbook modules, and start attending regularly!
              </p>
            </div>

          </div>
        </div>

        {/* 14. Batch Timings */}
        <div id="timings-grid" className="py-20 border-b border-brand-border dark:border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold text-center md:text-left">CURRENT ACTIVE SCHEDULES</p>
              <h2 className="font-display font-black text-3xl text-brand-blue dark:text-white mt-1 text-center md:text-left">
                Flexible Batch Timings
              </h2>
            </div>

            {/* Mode Filters */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(['All', 'Offline', 'Online', 'Hybrid'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setActiveMode(m)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeMode === m
                      ? 'bg-brand-teal text-white'
                      : 'bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 text-brand-slate/70 dark:text-gray-300 hover:border-brand-teal'
                  }`}
                >
                  {m} Batches
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTimings.map((batch) => (
              <div 
                key={batch.id}
                className="bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase text-brand-teal bg-brand-teal/10 px-2 py-0.5 rounded border border-brand-teal/20">
                      {batch.mode}
                    </span>
                    <span className="text-xs text-brand-slate/50 dark:text-gray-400 flex items-center gap-1 font-medium font-sans">
                      <Calendar className="w-3.5 h-3.5" />
                      {batch.schedule}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-sm text-brand-slate dark:text-white leading-tight">
                    {batch.courseName}
                  </h3>

                  {/* Timings List */}
                  <div className="space-y-2.5 pt-2 border-t border-brand-border/40 dark:border-slate-700">
                    {batch.timings.morning && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-brand-slate/60 dark:text-gray-400 font-sans">Morning Shift:</span>
                        <span className="font-mono font-semibold text-brand-blue dark:text-white bg-brand-blue/5 dark:bg-brand-teal/5 px-2 py-1 rounded">
                          {batch.timings.morning}
                        </span>
                      </div>
                    )}
                    {batch.timings.afternoon && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-brand-slate/60 dark:text-gray-400 font-sans">Afternoon Shift:</span>
                        <span className="font-mono font-semibold text-brand-blue dark:text-white bg-brand-blue/5 dark:bg-brand-teal/5 px-2 py-1 rounded">
                          {batch.timings.afternoon}
                        </span>
                      </div>
                    )}
                    {batch.timings.evening && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-brand-slate/60 dark:text-gray-400 font-sans">Evening Shift:</span>
                        <span className="font-mono font-semibold text-brand-blue dark:text-white bg-brand-blue/5 dark:bg-brand-teal/5 px-2 py-1 rounded">
                          {batch.timings.evening}
                        </span>
                      </div>
                    )}
                    {batch.timings.weekend && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-brand-slate/60 dark:text-gray-400 font-sans">Weekend Batch:</span>
                        <span className="font-mono font-semibold text-brand-blue dark:text-white bg-brand-blue/5 dark:bg-brand-teal/5 px-2 py-1 rounded">
                          {batch.timings.weekend}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={onOpenDemo}
                  className="mt-6 w-full text-center py-2.5 bg-gray-50 dark:bg-slate-700 text-brand-slate dark:text-gray-200 border border-brand-border dark:border-slate-700 hover:border-brand-teal rounded-xl text-xs font-bold transition-all"
                >
                  Request Seat Switch
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 15. Fee Structure Pricing Table */}
        <div id="pricing" className="pt-20">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">TRANSPARENT VALUE PRICING</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
              Course Fee Packages & Installments
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
              No hidden charges. No high lump-sums. Select our cost-effective monthly models. Extra scholarship tests available.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Package 1 */}
            <div className="bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 p-8 rounded-3xl relative flex flex-col justify-between shadow-sm hover:shadow-md">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-black text-lg text-brand-slate dark:text-white">Academic Batches</h3>
                  <p className="text-xs text-brand-slate/50 dark:text-gray-400 mt-1">Class 9th, 10th (Matric) & 11th, 12th</p>
                </div>

                <div className="py-2.5 border-y border-brand-border/40 dark:border-slate-700">
                  <span className="text-xs text-brand-slate/50 dark:text-gray-400 uppercase tracking-widest font-bold block">Starting From</span>
                  <div className="text-3xl font-display font-black text-brand-blue dark:text-brand-teal mt-1">
                    ₹299/mo <span className="text-xs text-brand-slate/60 dark:text-gray-400 font-normal">equivalent</span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs text-brand-slate/80 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Full CBSE & BSEB Syllabus</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Free printed revisions sets</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Direct monthly PTM reporting</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 space-y-4">
                <p className="text-[10px] text-brand-accent font-semibold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Girls & sibling discounts applicable
                </p>
                <button onClick={onOpenDemo} className="w-full bg-brand-teal text-white font-bold py-3 rounded-xl text-xs shadow-md">
                  Inquire Academic Fees
                </button>
              </div>
            </div>

            {/* Package 2 - Highlighted */}
            <div className="bg-white dark:bg-slate-800 border-2 border-brand-teal p-8 rounded-3xl relative flex flex-col justify-between shadow-lg transform lg:-translate-y-2">
              <div className="absolute top-4 right-4 bg-brand-teal text-white font-mono text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                BEST SELLER
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-1.5 text-brand-teal">
                    <Sparkles className="w-4.5 h-4.5" />
                    <span className="text-xs font-bold uppercase font-mono tracking-widest">Job Aspirants</span>
                  </div>
                  <h3 className="font-display font-black text-lg text-brand-slate dark:text-white mt-1">Competitive Specials</h3>
                  <p className="text-xs text-brand-slate/50 dark:text-gray-400 mt-1">BSSC Special, Railway Combo, SSC Foundation</p>
                </div>

                <div className="py-2.5 border-y border-brand-border/40 dark:border-slate-700">
                  <span className="text-xs text-brand-slate/50 dark:text-gray-400 uppercase tracking-widest font-bold block">One-Time Pack Price</span>
                  <div className="text-3xl font-display font-black text-brand-teal mt-1">
                    ₹3,999 <span className="text-xs text-brand-slate/60 dark:text-gray-400 font-normal">complete syllabus</span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs text-brand-slate/85 dark:text-gray-200">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Daily shortcut classes by Ranjan Sir</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Free online speed-test portal</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Dedicated Bihar GK state module</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Recorded video revisions access</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 space-y-4">
                <p className="text-[10px] text-brand-accent font-semibold flex items-center gap-1">
                  <CircleDollarSign className="w-3.5 h-3.5 text-brand-teal" /> 3-Part Installment Available
                </p>
                <button onClick={onOpenDemo} className="w-full bg-gradient-premium text-white font-bold py-3.5 rounded-xl text-xs shadow-lg">
                  Register Competitive Special
                </button>
              </div>
            </div>

            {/* Package 3 */}
            <div className="bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 p-8 rounded-3xl relative flex flex-col justify-between shadow-sm hover:shadow-md">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-black text-lg text-brand-slate dark:text-white">Computer Certifications</h3>
                  <p className="text-xs text-brand-slate/50 dark:text-gray-400 mt-1">DCA, ADCA + Bilingual High-Speed Typing</p>
                </div>

                <div className="py-2.5 border-y border-brand-border/40 dark:border-slate-700">
                  <span className="text-xs text-brand-slate/50 dark:text-gray-400 uppercase tracking-widest font-bold block">Annual Course Pack</span>
                  <div className="text-3xl font-display font-black text-brand-blue dark:text-brand-teal mt-1">
                    ₹3,499 <span className="text-xs text-brand-slate/60 dark:text-gray-400 font-normal">with certificate</span>
                  </div>
                </div>

                <ul className="space-y-3.5 text-xs text-brand-slate/80 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>1:1 AC Computer Lab access daily</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>State-recognized ADCA Certificate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                    <span>Hindi & English Typing setups</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 space-y-4">
                <p className="text-[10px] text-brand-accent font-semibold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Practical lab charges included
                </p>
                <button onClick={onOpenDemo} className="w-full bg-brand-teal text-white font-bold py-3 rounded-xl text-xs shadow-md">
                  Inquire ADCA / Tally Fees
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
