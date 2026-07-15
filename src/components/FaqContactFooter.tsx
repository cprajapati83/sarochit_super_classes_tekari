import React, { useState, FormEvent } from 'react';
import { FAQS } from '../data';
import { Mail, Phone, MessageCircle, MapPin, Clock, Facebook, Linkedin, Instagram, Search, Plus, Minus, Send, ChevronRight, Download, FileText, Globe, CheckCircle2 } from 'lucide-react';

export default function FaqContactFooter() {
  // FAQ state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaqCat, setActiveFaqCat] = useState<'All' | 'General' | 'Admission' | 'Classes' | 'Fees'>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Contact Form state
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Filter FAQs based on Search & Category
  const filteredFaqs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeFaqCat === 'All' || faq.category === activeFaqCat;
    return matchesSearch && matchesCategory;
  });

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone) return;
    
    // Save contact query
    const existingContacts = JSON.parse(localStorage.getItem('sarochit_contacts') || '[]');
    existingContacts.push({ ...contactForm, id: Date.now().toString(), date: new Date().toISOString() });
    localStorage.setItem('sarochit_contacts', JSON.stringify(existingContacts));

    setContactSubmitted(true);
    setContactForm({ name: '', phone: '', message: '' });
    setTimeout(() => setContactSubmitted(false), 5000);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <div className="w-full">
      {/* 19. FAQ Section */}
      <section id="faqs" className="py-20 bg-brand-gray dark:bg-[#090d16] transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 mb-12">
            <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">SEO OPTIMIZED ANSWER BOARD</p>
            <h2 className="font-display font-black text-3xl text-brand-blue dark:text-white">
              Frequently Asked Questions (FAQs)
            </h2>
            <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-sm">
              Quickly filter among 20 optimized academic & administrative inquiries to resolve your doubts instantly.
            </p>

            {/* Live FAQ Search Input */}
            <div className="relative max-w-lg mx-auto pt-4">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search FAQs (e.g., Ranjan Sir, ADCA fees, timing, location...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 rounded-xl text-xs sm:text-sm text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal shadow-sm"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {(['All', 'General', 'Admission', 'Classes', 'Fees'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFaqCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeFaqCat === cat
                      ? 'bg-brand-teal text-white'
                      : 'bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 text-brand-slate/75 dark:text-gray-300'
                  }`}
                >
                  {cat} {cat === 'All' ? 'Inquiries' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-3.5">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div 
                    key={faq.id}
                    className="bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700/80 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 font-sans font-semibold text-xs sm:text-sm text-brand-slate dark:text-white focus:outline-none hover:text-brand-teal transition-colors"
                    >
                      <span>{faq.question}</span>
                      <span className="p-1 rounded-md bg-gray-50 dark:bg-slate-700/80 shrink-0">
                        {isOpen ? <Minus className="w-3.5 h-3.5 text-brand-teal" /> : <Plus className="w-3.5 h-3.5 text-brand-teal" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-brand-slate/70 dark:text-gray-300 leading-relaxed border-t border-brand-border/40 dark:border-slate-700/60 font-sans">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border border-brand-border dark:border-slate-700">
                <p className="text-xs text-brand-slate/50 dark:text-gray-400">No matching questions found. Try typing another word.</p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 20. Contact Section */}
      <section id="contact" className="py-20 bg-white dark:bg-brand-slate transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Contact Cards & Business Hours */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-mono text-brand-teal uppercase tracking-widest font-bold">REACH OUR CENTER</p>
                <h2 className="font-display font-black text-3xl text-brand-blue dark:text-white mt-1 leading-tight">
                  Get in Touch Instantly
                </h2>
                <p className="font-sans text-brand-slate/60 dark:text-gray-400 text-xs sm:text-sm mt-1">
                  Have quick queries regarding admission tests, typing lab keys, or intermediate syllabus timelines? Reach Ranjan Sir via call, email, or chat.
                </p>
              </div>

              {/* Contact Information Channel */}
              <div className="space-y-4">
                {/* Channel 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-brand-slate/50 dark:text-gray-400 uppercase tracking-widest">Office Address</h4>
                    <p className="text-xs sm:text-sm text-brand-slate dark:text-white font-medium mt-0.5">
                      In Front Road of NagarPalika School, Tekari, Gaya, Bihar 824236
                    </p>
                  </div>
                </div>

                {/* Channel 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue dark:text-brand-teal shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-brand-slate/50 dark:text-gray-400 uppercase tracking-widest">Admissions Phone</h4>
                    <a href="tel:08076985315" className="text-xs sm:text-sm text-brand-teal font-black hover:underline mt-0.5 block">
                      080769 85315
                    </a>
                  </div>
                </div>

                {/* Channel 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs text-brand-slate/50 dark:text-gray-400 uppercase tracking-widest">Operating Business Hours</h4>
                    <p className="text-xs sm:text-sm text-brand-slate dark:text-white font-medium mt-0.5">
                      Daily 5:00 AM to 7:00 PM (Monday - Saturday)
                    </p>
                  </div>
                </div>
              </div>

              {/* Vector Location / Map Card */}
              <div className="bg-brand-gray dark:bg-slate-800 p-5 rounded-2xl border border-brand-border dark:border-slate-700/80 space-y-3.5">
                <div className="flex items-center gap-2 text-brand-teal text-xs font-bold font-mono">
                  <Globe className="w-4 h-4" />
                  <span>TEKARI BIHAR GEOGRAPHY</span>
                </div>
                
                {/* Styled Map Block Frame */}
                <div className="aspect-video rounded-xl overflow-hidden relative border border-brand-border dark:border-slate-700 bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                  <iframe 
                    title="Sarochit Super Classes Tekari Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3611.8795551325776!2d84.83610000000001!3d24.9392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU2JzIxLjEiTiA4NMKwNTAnMDkuNiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    className="w-full h-full border-0 absolute inset-0 opacity-80 filter dark:invert"
                    allowFullScreen={true}
                    loading="lazy" 
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 dark:bg-slate-900/95 p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow">
                    <p className="text-[10px] font-bold text-brand-slate dark:text-white">Opposite NagarPalika High School</p>
                    <p className="text-[9px] text-brand-slate/50 dark:text-gray-400">Road connecting to Tekari main bus stand</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Direct Fast Contact Form */}
            <div className="lg:col-span-7 bg-brand-gray dark:bg-slate-800 p-8 rounded-3xl border border-brand-border dark:border-slate-700/80">
              <h3 className="font-display font-black text-xl text-brand-slate dark:text-white mb-2 leading-tight">
                Send Direct Message
              </h3>
              
              <p className="text-xs text-brand-slate/60 dark:text-gray-400 mb-6 font-sans">
                Our support team typically resolves admissions, hostel partnerships, and certificate verification requests within 12 business hours.
              </p>

              {contactSubmitted ? (
                <div className="bg-brand-teal/10 dark:bg-brand-teal/20 border border-brand-teal/30 p-6 rounded-2xl text-center space-y-2 animate-fade-in">
                  <CheckCircle2 className="w-10 h-10 text-brand-teal mx-auto" />
                  <p className="text-sm font-bold text-brand-slate dark:text-white">Message Dispatched Successfully</p>
                  <p className="text-xs text-brand-slate/60 dark:text-gray-400">Ranjan Sir is notified. We will call you back very soon.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Priyanshu Ranjan"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-white dark:bg-slate-900 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">Your Contact Number *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. 080769 85315"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-white dark:bg-slate-900 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-slate/70 dark:text-gray-300 mb-1">Your Query Details</label>
                    <textarea 
                      rows={3}
                      placeholder="Write your brief inquiries regarding hostel assistance, ADCA batch, or sibling fees waivers..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full p-3 rounded-xl border border-brand-border dark:border-slate-700 bg-white dark:bg-slate-900 text-brand-slate dark:text-white focus:outline-none focus:border-brand-teal"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-brand-blue dark:bg-brand-teal text-white font-bold rounded-xl text-xs sm:text-sm shadow flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Office</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* 21. Footer Section */}
      <footer className="bg-brand-slate text-white pt-20 pb-12 border-t border-brand-border/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            
            {/* Column 1: Info and brand */}
            <div className="md:col-span-4 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-brand-teal flex items-center justify-center text-white font-black">
                  S
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-bold text-lg leading-tight">Sarochit Super Classes</span>
                  <span className="text-[10px] text-brand-teal font-mono uppercase tracking-widest font-semibold">Tekari, Bihar</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Gaya district's high-tier coaching destination. Bridging resources, simplifying math calculations with short-cuts, and ensuring 100% certified computer ADCA diplomas.
              </p>

              {/* Social Channels */}
              <div className="flex items-center gap-3">
                <a href="#" className="p-2.5 rounded-lg bg-white/5 hover:bg-brand-teal text-white transition-colors">
                  <Facebook className="w-4.5 h-4.5" />
                </a>
                <a href="#" className="p-2.5 rounded-lg bg-white/5 hover:bg-brand-teal text-white transition-colors">
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
                <a href="#" className="p-2.5 rounded-lg bg-white/5 hover:bg-brand-teal text-white transition-colors">
                  <Instagram className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase text-brand-teal tracking-widest">Navigation</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home Portal</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">Director’s Bio</a></li>
                <li><a href="#why-choose-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
                <li><a href="#courses" className="hover:text-white transition-colors">Course Programs</a></li>
                <li><a href="#timings" className="hover:text-white transition-colors">Batch Schedules</a></li>
              </ul>
            </div>

            {/* Column 3: Downloads & Resource Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase text-brand-teal tracking-widest">Syllabus Downloads</h4>
              
              <ul className="space-y-3.5">
                <li>
                  <a 
                    href="#courses"
                    className="flex items-center gap-2 text-xs text-gray-300 hover:text-white transition-colors group"
                  >
                    <Download className="w-4 h-4 text-brand-teal" />
                    <span>Download ADCA Syllabus PDF</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="#courses"
                    className="flex items-center gap-2 text-xs text-gray-300 hover:text-white transition-colors group"
                  >
                    <Download className="w-4 h-4 text-brand-teal" />
                    <span>Download BSSC Test Calendar</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="#courses"
                    className="flex items-center gap-2 text-xs text-gray-300 hover:text-white transition-colors group"
                  >
                    <Download className="w-4 h-4 text-brand-teal" />
                    <span>Download Board Science Blueprint</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase text-brand-teal tracking-widest">Weekly Study Tips</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Subscribe to receive important exam calendar notifications and short math tricks direct from Ranjan Sir.
              </p>

              {subscribed ? (
                <div className="bg-brand-teal/20 border border-brand-teal/30 p-3.5 rounded-xl text-center text-xs text-brand-teal font-semibold">
                  ✓ Successfully Subscribed!
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input 
                    type="email" 
                    required
                    placeholder="Enter email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-brand-teal"
                  />
                  <button type="submit" className="px-3 bg-brand-teal text-white rounded-xl hover:bg-brand-teal/90">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Bottom Copyright and Disclaimers */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-sans">
            <p>© {new Date().getFullYear()} Sarochit Super Classes. All rights reserved. Created for educational excellence in Tekari, Gaya, Bihar.</p>
            
            <div className="flex items-center gap-4">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:underline">Terms & Conditions</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
