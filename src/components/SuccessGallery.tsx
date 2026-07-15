import { useState } from 'react';
import { TESTIMONIALS, GALLERY, RANKERS } from '../data';
import { Star, ShieldCheck, Quote, Camera, Image as ImageIcon, Award, GraduationCap, ChevronRight, Eye } from 'lucide-react';

export default function SuccessGallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Classroom' | 'Computer Lab' | 'Events' | 'Seminars' | 'Workshops'>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredGallery = activeCategory === 'All'
    ? GALLERY
    : GALLERY.filter(g => g.category === activeCategory);

  return (
    <section id="success" className="py-20 bg-white dark:bg-brand-slate transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 11. Results & Achievements */}
        <div className="pb-20 border-b border-brand-border dark:border-slate-800">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">MEET OUR TOP PERFORMERS</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
              Shining Stars & Government Selections
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
              Success is a habit at Sarochit classes. Our record is built on consistency, rigorous preparation, and customized attention.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {RANKERS.map((ranker) => (
              <div 
                key={ranker.id}
                className="bg-brand-gray dark:bg-slate-800/40 border border-brand-border/60 dark:border-slate-700/60 rounded-3xl p-5 text-center shadow-sm relative group hover:shadow-md hover:border-brand-teal/40 transition-all"
              >
                {/* Achievement Badge */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-premium text-white font-mono font-bold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                  {ranker.achievement.split(' ')[0] === 'Selected' ? 'Placed' : 'Topper'}
                </div>

                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mt-2 border-2 border-brand-teal group-hover:scale-105 transition-transform duration-300 shadow">
                  <img 
                    src={ranker.image} 
                    alt={ranker.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="mt-4 space-y-1">
                  <h3 className="font-display font-bold text-sm text-brand-slate dark:text-white leading-tight">
                    {ranker.name}
                  </h3>
                  <p className="text-xs text-brand-teal font-mono font-bold">{ranker.achievement}</p>
                  <p className="text-[10px] text-brand-slate/50 dark:text-gray-400">
                    {ranker.course} • Batch {ranker.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 10. Student Success Stories (Testimonials) */}
        <div className="py-20 border-b border-brand-border dark:border-slate-800">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">REVIEWS AND TESTIMONIALS</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-blue dark:text-white">
              What Students & Parents Say About Us
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm sm:text-base">
              With an outstanding Google rating of 5.0 Stars, read how we have assisted local students in achieving their milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id}
                className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700/60 p-8 rounded-3xl relative flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div className="space-y-4">
                  {/* Google Review Card Layout Headers */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="w-4.5 h-4.5 text-brand-accent fill-brand-accent" />
                      ))}
                    </div>
                    
                    <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-brand-teal uppercase bg-brand-teal/10 px-2 py-0.5 rounded">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-teal" /> Verified Review
                    </span>
                  </div>

                  <p className="text-sm text-brand-slate/85 dark:text-gray-300 leading-relaxed font-sans italic relative z-10 pl-6">
                    <Quote className="w-8 h-8 text-brand-teal/20 absolute left-0 -top-2 shrink-0 -scale-x-100" />
                    {test.content}
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-6 mt-6 border-t border-brand-border/40 dark:border-slate-700">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    <img 
                      src={test.image} 
                      alt={test.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-brand-slate dark:text-white leading-tight">
                      {test.name}
                    </h4>
                    <p className="text-[11px] text-brand-slate/60 dark:text-gray-400">
                      {test.role} • {test.course}
                    </p>
                    {test.achievement && (
                      <p className="text-[10px] text-brand-teal font-mono mt-0.5 font-bold">
                        ★ {test.achievement}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 12. Classroom Gallery Section */}
        <div id="gallery" className="pt-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold text-center md:text-left">VISUAL CAMPUS TOUR</p>
              <h2 className="font-display font-black text-3xl text-brand-blue dark:text-white mt-1 text-center md:text-left">
                Our State-of-the-Art Infrastructure
              </h2>
            </div>

            {/* Gallery Category Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(['All', 'Classroom', 'Computer Lab', 'Events', 'Seminars', 'Workshops'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-brand-blue text-white dark:bg-brand-teal'
                      : 'bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700 text-brand-slate/70 dark:text-gray-300 hover:border-brand-teal'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedImage(item.image)}
                className="bg-brand-gray dark:bg-slate-800 border border-brand-border dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm relative group cursor-pointer aspect-video"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Zoom Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <div className="p-3 bg-white/20 rounded-full backdrop-blur">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                {/* Info Text Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <span className="text-[9px] font-mono font-bold uppercase text-brand-teal bg-brand-teal/10 px-2 py-0.5 rounded border border-brand-teal/20">
                    {item.category}
                  </span>
                  <p className="text-xs font-semibold mt-2 line-clamp-1">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Zoom Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-[85vh] relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
            <img 
              src={selectedImage} 
              alt="Zoomed Class Asset" 
              className="w-full h-auto max-h-[80vh] object-contain"
              referrerPolicy="no-referrer"
            />
            <button 
              className="absolute top-4 right-4 text-white bg-slate-800/80 p-2 rounded-full hover:bg-slate-700 font-bold"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
