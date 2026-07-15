import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroTrust from './components/HeroTrust';
import AboutWhy from './components/AboutWhy';
import CoursesFaculty from './components/CoursesFaculty';
import SuccessGallery from './components/SuccessGallery';
import AdmissionsBatch from './components/AdmissionsBatch';
import InteractiveNoticeDemo from './components/InteractiveNoticeDemo';
import FaqContactFooter from './components/FaqContactFooter';
import { Course } from './types';

// Lucide Icons for Premium Features
import { Phone, MessageCircle, ArrowUp, X, Sparkles, ShieldCheck, Gift, Award, Info } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // Popups & Consents State
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [cookieConsent, setCookieConsent] = useState(true); // Default to showing until accepted
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // 1. Manage Dark Mode Root Class Toggling
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // 2. Manage Back To Top Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 3. High-Conversion Exit-Intent Mockup Trigger (appears after 12 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      const alreadyClosed = localStorage.getItem('exit_intent_dismissed');
      if (!alreadyClosed) {
        setShowExitIntent(true);
      }
    }, 12000);
    return () => clearTimeout(timer);
  }, []);

  // Global Traffic/Page Tracker Integration
  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    
    const cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid') || 'WMIT000002';
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid') || '');
    }
    
    if (!cid) return;

    const visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);

    const sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = () => {
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, "").split("/").pop();
      return segment ? segment.split('?')[0] : 'Home';
    };

    const sendInitPayload = () => {
      const payload = {
        cid: cid,
        visitor_id: visitorId,
        session_id: sessionId,
        page_name: getPageName(),
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent,
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    };

    const sendExitPayload = () => {
      const payload = {
        cid: cid,
        session_id: sessionId,
        page_name: getPageName(),
        action: 'page_change'
      };
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      }
    };

    sendInitPayload();

    const handleLocationChange = () => {
      sendExitPayload();
      setTimeout(sendInitPayload, 100);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('pagehide', sendExitPayload);
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendExitPayload();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('pagehide', sendExitPayload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // 4. Handle Cookie Consent Accept
  const acceptCookies = () => {
    setCookieConsent(false);
  };

  const handleCourseEnrollTrigger = (course: Course) => {
    setSelectedCourse(course);
    setDemoModalOpen(true);
  };

  const handleLeadSuccess = () => {
    setDemoModalOpen(false);
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 5000);
  };

  const closeExitIntent = () => {
    setShowExitIntent(false);
    localStorage.setItem('exit_intent_dismissed', 'true');
  };

  return (
    <div className="min-h-screen bg-brand-gray dark:bg-brand-slate text-brand-slate dark:text-gray-100 transition-colors duration-300 relative selection:bg-brand-teal selection:text-white">
      
      {/* Dynamic SEO Title & Meta Setup */}
      {/* Stitched Header */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenDemo={() => setDemoModalOpen(true)} 
      />

      {/* Main Core Content Structure */}
      <main className="w-full">
        {/* Sections 3 & 4: Hero and Trust */}
        <HeroTrust onOpenDemo={() => setDemoModalOpen(true)} />

        {/* Sections 5 & 6: About & Why Choose Us */}
        <AboutWhy />

        {/* Sections 7, 8, 9: Courses (with Enroll triggers) & Faculty */}
        <CoursesFaculty onSelectCourse={handleCourseEnrollTrigger} />

        {/* Sections 10, 11, 12: Testimonials, Success Ranks & Gallery */}
        <SuccessGallery />

        {/* Sections 13, 14, 15: Admission Timeline, Batch Timings & Fee Tables */}
        <AdmissionsBatch onOpenDemo={() => setDemoModalOpen(true)} />

        {/* Sections 16, 17, 18: Premium Free Trial Form, Scholarship Tool, Noticeboard & Blogs */}
        <div className="bg-brand-gray dark:bg-[#0b1120] transition-all">
          <InteractiveNoticeDemo 
            preSelectedCourseId={selectedCourse?.id} 
            onSuccess={handleLeadSuccess} 
          />
        </div>

        {/* Sections 19, 20, 21: Searchable 20 FAQs, Contacts Map, Newsletter and Footer */}
        <FaqContactFooter />
      </main>

      {/* --- PREMIUM PORTAL INTERACTION CAPABILITIES --- */}

      {/* A. Success Feedback Toast */}
      {showSuccessToast && (
        <div className="fixed bottom-24 right-6 z-50 bg-gradient-premium text-white border border-brand-teal px-5 py-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
          <div className="p-1 rounded bg-white text-brand-teal">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-brand-accent">Lead Recorded!</p>
            <p className="text-xs font-sans">Ranjan Sir will dial you within 2 hrs to confirm.</p>
          </div>
          <button onClick={() => setShowSuccessToast(false)} className="text-white hover:text-brand-accent font-bold text-sm ml-2">✕</button>
        </div>
      )}

      {/* B. Sibling Waiver / Scholarship Exit Intent Popup */}
      {showExitIntent && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full overflow-hidden border border-brand-border dark:border-slate-700 shadow-2xl relative p-8 text-center space-y-6">
            <button 
              onClick={closeExitIntent}
              className="absolute top-4 right-4 text-brand-slate/50 dark:text-gray-400 hover:text-brand-teal p-1.5"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 rounded-full bg-brand-accent/15 flex items-center justify-center text-brand-accent mx-auto animate-pulse">
              <Gift className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase text-brand-teal bg-brand-teal/10 px-2.5 py-0.5 rounded">
                SPECIAL LOCAL WAIVER
              </span>
              <h3 className="font-display font-black text-xl text-brand-blue dark:text-white">
                Sibling & Girl-Child Surcharge Exemptions!
              </h3>
              <p className="text-xs text-brand-slate/60 dark:text-gray-300 leading-relaxed font-sans">
                At Sarochit, we strongly promote girls’ local education. Avail flat <strong className="text-brand-teal">25% fee exemptions</strong> for girl candidates and real sibling registrations this term.
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button 
                onClick={() => {
                  closeExitIntent();
                  setDemoModalOpen(true);
                }}
                className="w-full bg-brand-teal text-white font-bold py-3.5 rounded-xl text-xs shadow-md"
              >
                Claim Waiver Discount Now
              </button>
              <button 
                onClick={closeExitIntent}
                className="w-full text-brand-slate/40 dark:text-gray-400 text-[10px] hover:underline"
              >
                Maybe Later, I will pay full price
              </button>
            </div>
          </div>
        </div>
      )}

      {/* C. Direct Course Trial Booking Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-xl w-full overflow-hidden border border-brand-border dark:border-slate-700 shadow-2xl relative">
            <div className="bg-gradient-premium text-white p-6 relative">
              <button 
                onClick={() => setDemoModalOpen(false)}
                className="absolute top-5 right-5 text-white/80 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded text-xs text-brand-accent font-semibold w-max">
                  <Award className="w-3.5 h-3.5" />
                  <span>Tekari, Gaya Board Selections</span>
                </div>
                <h3 className="font-display font-extrabold text-lg sm:text-xl">
                  {selectedCourse ? `Book Trial: ${selectedCourse.name}` : 'Book Your Free Coaching Demo Slot'}
                </h3>
                <p className="text-[11px] text-white/80">
                  Attend Mr. Ranjan Sir’s trial with zero monetary risk. Confirmed timings sent in 2 hrs.
                </p>
              </div>
            </div>

            <div className="p-6">
              <InteractiveNoticeDemo 
                preSelectedCourseId={selectedCourse?.id} 
                onSuccess={handleLeadSuccess} 
              />
            </div>
          </div>
        </div>
      )}

      {/* D. GDPR Cookie Consent Bar */}
      {cookieConsent && (
        <div className="fixed bottom-6 left-6 z-50 max-w-sm bg-white dark:bg-slate-800 border border-brand-border dark:border-slate-700 p-5 rounded-2xl shadow-xl flex items-start gap-3.5 animate-fade-in font-sans">
          <div className="p-2 bg-brand-blue/10 dark:bg-brand-teal/10 rounded-lg text-brand-blue dark:text-brand-teal shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div className="space-y-2.5">
            <p className="text-[11px] text-brand-slate/75 dark:text-gray-300 leading-normal">
              We use standard local persistence to store your calculated scholarship and demo trial requests safely in Tekari, Bihar.
            </p>
            <div className="flex items-center gap-3">
              <button 
                onClick={acceptCookies}
                className="bg-brand-teal text-white text-[10px] font-bold px-3 py-1.5 rounded-lg"
              >
                Acknowledge
              </button>
              <button 
                onClick={() => setCookieConsent(false)}
                className="text-brand-slate/40 dark:text-gray-400 text-[10px] hover:underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* E. Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-6 z-40 bg-brand-blue dark:bg-brand-teal text-white p-3.5 rounded-full shadow-lg hover:scale-105 transition-all cursor-pointer"
          aria-label="Back To Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* F. Floating WhatsApp Fast Contact Desk */}
      <a
        href="https://wa.me/918076985315?text=Hi%20Sarochit%20Super%20Classes,%20I%20want%20to%20know%20more%20about%20admissions%20with%20Ranjan%20Sir."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
        aria-label="WhatsApp Ranjan Sir"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
      </a>

      {/* G. Sticky Bottom Mobile CTA (Excellent for immediate clicks on touch devices!) */}
      <div className="fixed bottom-0 left-0 right-0 z-35 bg-white dark:bg-brand-slate border-t border-brand-border dark:border-slate-800 py-3.5 px-4 grid grid-cols-2 gap-3.5 shadow-2xl lg:hidden">
        <a
          href="tel:08076985315"
          className="flex items-center justify-center gap-2 bg-brand-blue text-white py-3 rounded-xl text-xs font-extrabold tracking-wide uppercase shadow"
        >
          <Phone className="w-4 h-4 text-brand-teal" />
          <span>Call Ranjan Sir</span>
        </a>

        <button
          onClick={() => setDemoModalOpen(true)}
          className="bg-brand-teal text-white py-3 rounded-xl text-xs font-extrabold tracking-wide uppercase shadow"
        >
          <span>Book Free Demo</span>
        </button>
      </div>

    </div>
  );
}
