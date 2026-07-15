import { Star, Award, Users, CheckCircle, ShieldCheck, Play, ArrowRight, MessageCircle, Phone } from 'lucide-react';

interface HeroTrustProps {
  onOpenDemo: () => void;
}

export default function HeroTrust({ onOpenDemo }: HeroTrustProps) {
  return (
    <section className="relative overflow-hidden bg-brand-gray dark:bg-[#0b1120] pt-12 pb-20 md:pb-28">
      {/* Dynamic Floating Decorative Elements */}
      <div className="absolute top-1/4 -left-16 w-64 h-64 bg-brand-teal/5 dark:bg-brand-teal/3 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 -right-16 w-80 h-80 bg-brand-blue/5 dark:bg-brand-blue/3 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Core Copy & Badges */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            {/* Active Admission Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-teal/10 dark:bg-brand-teal/20 border border-brand-teal/30 px-3.5 py-1.5 rounded-full text-brand-teal font-semibold text-xs md:text-sm tracking-wide shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-teal" />
              </span>
              <span>ADMISSION OPEN FOR BATCHES 2026 - 2027</span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-[72px] text-brand-slate dark:text-white tracking-tighter leading-[0.95] mb-6">
              Empowering <br className="hidden lg:inline" />
              <span className="text-brand-blue">Excellence.</span><br />
              Securing <span className="text-brand-teal">Ranks.</span>
            </h1>

            {/* Subheadline */}
            <p className="font-sans text-base sm:text-lg md:text-xl text-brand-slate/75 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Join Mr. Ranjan Sir's premium classroom programs in Tekari, Bihar. Expert faculty, digital smart boards, and an exceptional history of top state board and government selections since 2009.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto px-8 py-4 bg-brand-teal hover:bg-brand-teal/90 text-white font-bold rounded-xl shadow-lg shadow-brand-teal/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <span>Enroll in Free Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/918076985315?text=Hi%20Ranjan%20Sir,%20I%20want%20to%20know%20more%20about%20your%20upcoming%20coaching%20batches."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-4 bg-[#25D366] hover:bg-[#22c35e] text-white font-bold rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Chat with Ranjan Sir</span>
              </a>

              <a
                href="tel:08076985315"
                className="w-full sm:w-auto px-5 py-4 bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 text-brand-slate dark:text-gray-200 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-brand-teal" />
                <span>Call Admissions</span>
              </a>
            </div>

            {/* Quick Metrics Overlay */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 pt-6 border-t border-brand-border dark:border-slate-800">
              <div className="text-center lg:text-left">
                <p className="font-display font-black text-2xl sm:text-3xl text-brand-blue dark:text-brand-teal">17+ Yrs</p>
                <p className="text-xs text-brand-slate/60 dark:text-gray-400 uppercase tracking-widest font-bold">Of Legacy (Est. 2009)</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-display font-black text-2xl sm:text-3xl text-brand-blue dark:text-brand-teal">5000+</p>
                <p className="text-xs text-brand-slate/60 dark:text-gray-400 uppercase tracking-widest font-bold">Students Trained</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-display font-black text-2xl sm:text-3xl text-brand-blue dark:text-brand-teal">92%+</p>
                <p className="text-xs text-brand-slate/60 dark:text-gray-400 uppercase tracking-widest font-bold">Selection Rate</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-display font-black text-2xl sm:text-3xl text-brand-blue dark:text-brand-teal">10+</p>
                <p className="text-xs text-brand-slate/60 dark:text-gray-400 uppercase tracking-widest font-bold">Industry Programs</p>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Professional Illustration Mockup with Floating Overlays */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              {/* Main Decorative Frame Card */}
              <div className="aspect-[4/5] rounded-3xl bg-gradient-premium overflow-hidden shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80"
                  alt="Sarochit Super Classes Tekari Classroom"
                  className="w-full h-full object-cover opacity-90 mix-blend-luminosity group-hover:scale-105 group-hover:mix-blend-normal transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-transparent opacity-80" />
                
                {/* Floating Bottom Card */}
                <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/95 dark:bg-brand-slate/95 backdrop-blur rounded-2xl border border-white/20 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-brand-teal/10 text-brand-teal">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-brand-teal font-mono tracking-wider font-bold">TEKARI TOWN TOPPERS</p>
                      <p className="text-sm font-display font-bold text-brand-slate dark:text-white leading-tight">Sarochit Super Classes 2025</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge Left */}
              <div className="absolute top-8 -left-4 sm:-left-8 bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 p-3.5 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="w-9 h-9 rounded-lg bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                  <Star className="w-5 h-5 fill-brand-accent" />
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-slate dark:text-white">5.0 Star Rated</p>
                  <p className="text-[10px] text-brand-slate/50 dark:text-gray-400">19+ Genuine Reviews</p>
                </div>
              </div>

              {/* Floating Info Box Right */}
              <div className="absolute bottom-28 -right-4 bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 p-3.5 rounded-2xl shadow-lg flex items-center gap-3 animate-pulse">
                <div className="w-9 h-9 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue dark:text-brand-teal">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-slate dark:text-white">ISO 9001:2015</p>
                  <p className="text-[10px] text-brand-slate/50 dark:text-gray-400">Certified Academy</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4. Trust Section (Inline Badges & Certifications) */}
        <div className="mt-16 pt-10 border-t border-brand-border dark:border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold text-center md:text-left">OUR ACCREDITATIONS & CREDENTIALS</p>
              <h2 className="text-base font-display font-bold text-brand-slate dark:text-white mt-1 text-center md:text-left">Recognized Quality Education in Gaya</h2>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
              <div className="flex items-center gap-2 text-brand-slate/60 dark:text-gray-300">
                <CheckCircle className="w-4 h-4 text-brand-teal" />
                <span className="text-sm font-medium">BSEB Curriculum Aligned</span>
              </div>
              <div className="flex items-center gap-2 text-brand-slate/60 dark:text-gray-300">
                <CheckCircle className="w-4 h-4 text-brand-teal" />
                <span className="text-sm font-medium">Govt. Certified ADCA</span>
              </div>
              <div className="flex items-center gap-2 text-brand-slate/60 dark:text-gray-300">
                <CheckCircle className="w-4 h-4 text-brand-teal" />
                <span className="text-sm font-medium">100% Secure Facilities</span>
              </div>
              <div className="flex items-center gap-2 text-brand-slate/60 dark:text-gray-300">
                <CheckCircle className="w-4 h-4 text-brand-teal" />
                <span className="text-sm font-medium">Digital Smart Board Study</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
