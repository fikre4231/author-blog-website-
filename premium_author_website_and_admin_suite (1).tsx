import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  FileText, 
  Video, 
  Mail, 
  MapPin, 
  User, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Eye, 
  BarChart3, 
  Layers, 
  Users, 
  MessageSquare, 
  Heart, 
  Share2, 
  ExternalLink, 
  Upload, 
  LogOut, 
  LogIn, 
  Check, 
  Send,
  Home,
  CheckCircle,
  HelpCircle,
  Menu,
  X,
  Lock,
  Calendar,
  Tag,
  Search,
  Download,
  Globe,
  Share
} from 'lucide-react';

const TRANSLATIONS = {
  en: {
    home: "Home",
    about: "About",
    books: "Books",
    blog: "Blog",
    videos: "Videos",
    contact: "Contact",
    exploreBooks: "Explore Books",
    watchTrailers: "Watch Trailers",
    bestsellingNovelist: "Bestselling Novelist",
    authorPortrait: "The Author Portrait",
    achievements: "Achievements",
    copiesSold: "Copies Sold",
    bestsellers: "Bestsellers",
    languages: "Languages",
    movieAdaptations: "Movie Adaptations",
    honorsAwards: "Honors & Awards",
    follow: "Follow",
    exploreMyWorks: "Explore My Works",
    featuredNovels: "Featured Bestselling Novels",
    buyBook: "Buy Book",
    readMore: "Read More",
    videoGallery: "Video & Media Gallery",
    trailersInterviews: "Trailers & Media Interviews",
    latestUploads: "Latest Media Uploads",
    interactiveVideo: "Interactive Video",
    fromDeskOf: "From the Desk of",
    journalBlog: "The Literary Journal & Blog",
    readPost: "Read Post →",
    joinInnerCircle: "Join the Inner Circle",
    stayInLoop: "Stay in the Literary Loop",
    newsletterDesc: "Sign up for my exclusive mailing list to receive release notifications, early draft excerpts, private Q&A invites, and personal updates.",
    subscribe: "Subscribe",
    reviewsAcclaim: "Reviews & Acclaim",
    praiseGuild: "Praise from the Literary Guild",
    getInTouch: "Get in Touch",
    inquiriesReaderNotes: "Inquiries & Reader Notes",
    contactDesc: "For speaking engagements, media invitations, rights translation inquiries, or simple notes of appreciation from dear readers, please use the contact portal.",
    agencyContacts: "Agency Contacts",
    headquarters: "Headquarters",
    yourFullName: "Your Full Name *",
    emailAddress: "Email Address *",
    subjectInquiry: "Subject / Inquiry Type",
    yourMessage: "Your Message *",
    sendSecureMessage: "Send Secure Message",
    adminSuite: "Admin Suite",
    backToWebsite: "Return to Live Website",
    closeDetails: "Close Details"
  },
  am: {
    home: "መነሻ",
    about: "ስለ እኔ",
    books: "መጽሐፍት",
    blog: "ብሎግ",
    videos: "ቪዲዮዎች",
    contact: "ያግኙን",
    exploreBooks: "መጽሐፍት ያስሱ",
    watchTrailers: "ቪዲዮዎችን ይመልከቱ",
    bestsellingNovelist: "ታዋቂና በብዛት የተሸጡ መጽሐፍት ደራሲ",
    authorPortrait: "የደራሲዋ ገጽታ",
    achievements: "ስኬቶች",
    copiesSold: "የተሸጡ ኮፒዎች",
    bestsellers: "ምርጥ ሽያጮች",
    languages: "ቋንቋዎች",
    movieAdaptations: "ፊልም የተሰሩባቸው",
    honorsAwards: "ክብርና ሽልማቶች",
    follow: "ይከተሉን",
    exploreMyWorks: "ስራዎቼን ያስሱ",
    featuredNovels: "ልዩ የሆኑ በብዛት የተሸጡ መጽሐፍት",
    buyBook: "መጽሐፉን ይግዙ",
    readMore: "በዝርዝር ይመልከቱ",
    videoGallery: "የቪዲዮ እና የሚዲያ ማዕከል",
    trailersInterviews: "የፊልም ማስታወቂያዎችና ቃለ-መጠይቆች",
    latestUploads: "በቅርቡ የተጫኑ ቪዲዮዎች",
    interactiveVideo: "ተጫዋች ቪዲዮ",
    fromDeskOf: "ከደራሲዋ ጠረጴዛ",
    journalBlog: "ስነ-ጽሁፋዊ መጽሔት እና ብሎግ",
    readPost: "ሙሉውን ያንብቡ →",
    joinInnerCircle: "የቅርብ ክበብ አባል ይሁኑ",
    stayInLoop: "አዳዲስ መረጃዎችን ያግኙ",
    newsletterDesc: "ለልዩ ደንበኞች የሚላኩ መግለጫዎችን፣ ቀደምት ረቂቆችን እና የግል ዝመናዎችን በቀጥታ ለማግኘት ይመዝገቡ።",
    subscribe: "ይመዝገቡ",
    reviewsAcclaim: "አስተያየቶችና ምስክርነቶች",
    praiseGuild: "የስነ-ጽሁፍ ማህበሩ ምስክርነት",
    getInTouch: "ያግኙን",
    inquiriesReaderNotes: "ጥያቄዎች እና የደራሲያን ማስታወሻዎች",
    contactDesc: "ለንግግር ግብዣዎች፣ ለሚዲያ ጥያቄዎች ወይም ለቀላል የአድናቆት ደብዳቤዎች እባክዎን የመገናኛ ቅጹን ይጠቀሙ።",
    agencyContacts: "የወኪል አድራሻዎች",
    headquarters: "ዋና መስሪያ ቤት",
    yourFullName: "ሙሉ ስምዎ *",
    emailAddress: "የኢሜይል አድራሻ *",
    subjectInquiry: "ርዕስ / የጥያቄ ዓይነት",
    yourMessage: "መልእክትዎ *",
    sendSecureMessage: "መልእክቱን በደህንነት ይላኩ",
    adminSuite: "የአስተዳደር ክፍል",
    backToWebsite: "ወደ ቀጥታ ድረገጽ ይመለሱ",
    closeDetails: "ዝርዝሩን ዝጋ"
  }
};

const convertToEmbedUrl = (url) => {
  if (!url) return "https://www.youtube.com/embed/dQw4w9WgXcQ";
  if (url.includes('embed/')) return url;
  
  let videoId = "";
  try {
    if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1]?.split(/[?#]/)[0];
    } else if (url.includes('v=')) {
      videoId = url.split('v=')[1]?.split('&')[0]?.split(/[?#]/)[0];
    } else if (url.includes('youtube.com/shorts/')) {
      videoId = url.split('youtube.com/shorts/')[1]?.split(/[?#]/)[0];
    }
  } catch (e) {
    console.error("Error parsing YouTube URL", e);
  }
  
  return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
};

const injectFonts = () => {
  if (typeof window !== 'undefined' && !document.getElementById('luxury-author-fonts')) {
    const link = document.createElement('link');
    link.id = 'luxury-author-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Alex+Brush&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);
  }
};

const DEFAULT_HERO = {
  name: "E L James",
  tagline: "Provocative Romance & Intricate Suspense",
  welcomeTitle: "Welcome, dear reader",
  welcomeText: "I'm E L James, the author of the Fifty Shades Trilogy and its companion novels, Grey and Darker, and I'm one of the producers on the movie adaptations. Right now I'm working on a brand new story, one that I hope you will enjoy as much as Fifty Shades. In the meantime, feel free to look around.",
  buttons: {
    primary: "Explore Books",
    secondary: "Watch Trailers"
  },
  images: [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=1000"
  ]
};

const DEFAULT_BOOKS = [
  {
    id: "b1",
    title: "Fifty Shades of Grey",
    category: "Romantic Suspense",
    rating: 5,
    description: "When literature student Anastasia Steele goes to interview young entrepreneur Christian Grey, she encounters a man who is beautiful, brilliant, and intimidating.",
    coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
    purchaseUrl: "https://amazon.com",
    detailedDescription: "When literature student Anastasia Steele goes to interview young entrepreneur Christian Grey, she encounters a man who is beautiful, brilliant, and intimidating. The unworldly, innocent Ana is startled to realize she wants this man and, despite his enigmatic reserve, finds she is desperate to get close to him. Unable to resist Ana’s quiet beauty, wit, and independent spirit, Grey admits he wants her, too—but on his own terms.",
    pages: 514,
    publishDate: "May 10, 2011"
  },
  {
    id: "b2",
    title: "Fifty Shades Darker",
    category: "Psychological Romance",
    rating: 5,
    description: "Daunted by the singular tastes and dark secrets of the beautiful, tormented young entrepreneur Christian Grey, Anastasia Steele has broken off their relationship.",
    coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
    purchaseUrl: "https://amazon.com",
    detailedDescription: "Daunted by the singular tastes and dark secrets of the beautiful, tormented young entrepreneur Christian Grey, Anastasia Steele has broken off their relationship to start a new career with a Seattle publishing house. But desire for Christian still dominates her every waking thought, and when he proposes a new arrangement, Anastasia cannot resist.",
    pages: 532,
    publishDate: "April 17, 2012"
  },
  {
    id: "b3",
    title: "Fifty Shades Freed",
    category: "Romantic Suspense",
    rating: 5,
    description: "When Anastasia Steele first encountered the driven and damaged Christian Grey, it sparked a sensual affair that changed both of their lives irrevocably.",
    coverUrl: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600",
    purchaseUrl: "https://amazon.com",
    detailedDescription: "When Anastasia Steele first encountered the driven and damaged Christian Grey, it sparked a sensual affair that changed both of their lives irrevocably. Shocked, intrigued, and, ultimately, repelled by Christian’s singular erotic tastes, Ana demanded a deeper commitment. Determined to keep her, Christian agreed.",
    pages: 579,
    publishDate: "April 17, 2012"
  },
  {
    id: "b4",
    title: "Grey",
    category: "Psychological Romance",
    rating: 5,
    description: "See the world of Fifty Shades of Grey anew through the eyes of Christian Grey, and share his thoughts, reflections, and dreams.",
    coverUrl: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=600",
    purchaseUrl: "https://amazon.com",
    detailedDescription: "In Christian's own words, and through his thoughts, reflections, and dreams, E L James offers a fresh perspective on the love story that has enthralled millions of readers around the world.",
    pages: 576,
    publishDate: "June 18, 2015"
  }
];

const DEFAULT_VIDEOS = [
  {
    id: "v1",
    title: "Fifty Shades Freed - Official Trailer (HD)",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=600",
    description: "The final chapter of the global phenomenon. Love will take them to their darkest places.",
    isFeatured: true
  },
  {
    id: "v2",
    title: "E L James Live Q&A: Talking Characters & Adaptations",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600",
    description: "Watch the full panel from the London Book Fair where I detail the journey of transitioning novels to the big screen.",
    isFeatured: false
  },
  {
    id: "v3",
    title: "Writing Masterclass: Balancing Suspense and Romance",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600",
    description: "An exclusive look at how to build intense emotional narrative arcs while maintaining high stakes suspense.",
    isFeatured: false
  }
];

const DEFAULT_BLOG = [
  {
    id: "p1",
    title: "Writing, inspiration & life updates",
    category: "Life & Updates",
    excerpt: "Often, the loudest ideas grow from the deepest silence. Join me in discussing my quiet desk routine and the upcoming novel drafts.",
    content: "When I sit down to draft a new novel, the first element I search for is not a plot outline or a character sheet. It is space. Silence is the canvas on which passion and danger find their colors. This year, I spent three weeks at a secluded lighthouse cottage in Nova Scotia. The wild, unyielding sea was the perfect incubator for Alistair's complicated nature in Whisper of Midnight.\n\nEvery morning, with coffee in hand and the fog rolling across the glass, I'd write without a clock. I find that when we disconnect from the rapid-fire alerts of modern life, our subconscious begins to weave much deeper, more authentic emotional arcs. Let's explore how you too can carve out pockets of artistic silence...",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600",
    date: "May 10, 2025",
    isPublished: true
  }
];

const DEFAULT_SOCIALS = {
  facebook: "https://facebook.com",
  twitter: "https://twitter.com",
  instagram: "https://instagram.com",
  goodreads: "https://goodreads.com",
  youtube: "https://youtube.com"
};

const DEFAULT_TESTIMONIALS = [
  {
    id: "t1",
    name: "Genevieve Thorne",
    role: "The New York Gazette",
    rating: 5,
    text: "E L James writes with a pen dipped in passion and gold. Her romantic suspense books are incredibly tense, highly seductive, and beautifully written. She is a master of her craft.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t2",
    name: "Marcus Sterling",
    role: "Bestselling Romance Review",
    rating: 5,
    text: "The sheer emotional tension in her books left me gasping for air. James structures romance and obsession like a veteran chess player. Every romantic detail is absolute perfection.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState('website'); // 'website' or 'admin'
  const [activeSection, setActiveSection] = useState('home'); // section selection
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en'); // Translation support: en / am
  const [selectedBook, setSelectedBook] = useState(null); // Detail Modal View Trigger

  useEffect(() => {
    injectFonts();
  }, []);

  // Safe recovery parse to protect against "Objects are not valid as a React child" from legacy schema caches
  const [hero, setHero] = useState(() => {
    const saved = localStorage.getItem('eleanor_hero');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            ...DEFAULT_HERO,
            ...parsed,
            buttons: {
              ...DEFAULT_HERO.buttons,
              ...(parsed.buttons || {})
            }
          };
        }
      } catch (e) {
        console.error("Local storage repair required for Hero buttons object:", e);
      }
    }
    return DEFAULT_HERO;
  });

  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('eleanor_books');
    return saved ? JSON.parse(saved) : DEFAULT_BOOKS;
  });

  const [videos, setVideos] = useState(() => {
    const saved = localStorage.getItem('eleanor_videos');
    return saved ? JSON.parse(saved) : DEFAULT_VIDEOS;
  });

  const [blog, setBlog] = useState(() => {
    const saved = localStorage.getItem('eleanor_blog');
    return saved ? JSON.parse(saved) : DEFAULT_BLOG;
  });

  const [socialLinks, setSocialLinks] = useState(() => {
    const saved = localStorage.getItem('eleanor_socials');
    return saved ? JSON.parse(saved) : DEFAULT_SOCIALS;
  });

  const [subscribers, setSubscribers] = useState(() => {
    const saved = localStorage.getItem('eleanor_subscribers');
    return saved ? JSON.parse(saved) : [];
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('eleanor_messages');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('eleanor_hero', JSON.stringify(hero));
  }, [hero]);

  useEffect(() => {
    localStorage.setItem('eleanor_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('eleanor_videos', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('eleanor_blog', JSON.stringify(blog));
  }, [blog]);

  useEffect(() => {
    localStorage.setItem('eleanor_socials', JSON.stringify(socialLinks));
  }, [socialLinks]);

  useEffect(() => {
    localStorage.setItem('eleanor_subscribers', JSON.stringify(subscribers));
  }, [subscribers]);

  useEffect(() => {
    localStorage.setItem('eleanor_messages', JSON.stringify(messages));
  }, [messages]);

  const [toast, setToast] = useState({ show: false, message: "", type: "success" });
  const triggerToast = (msg, type = "success") => {
    setToast({ show: true, message: msg, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 4000);
  };

  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = TRANSLATIONS[language];

  const renderWebsiteView = () => {
    return (
      <div className="font-sans text-slate-800 bg-slate-50 min-h-screen selection:bg-amber-100 selection:text-slate-900 overflow-x-hidden">
        
        {/* Toast Notification Banner */}
        {toast.show && (
          <div className="fixed bottom-6 right-6 z-[60] flex items-center gap-3 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl border border-amber-500/30 animate-bounce">
            <CheckCircle className="w-5 h-5 text-amber-400" />
            <span className="font-medium text-sm">{toast.message}</span>
          </div>
        )}

        {/* Global Book Details focus modal */}
        {selectedBook && (
          <BookDetailsModal book={selectedBook} onClose={() => setSelectedBook(null)} closeLabel={t.closeDetails} buyLabel={t.buyBook} />
        )}

        {/* Sticky Header */}
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
            
            <a href="#home" onClick={() => setActiveSection('home')} className="flex flex-col items-center shrink-0">
              <span className="text-xl md:text-2xl font-serif tracking-[0.25em] text-slate-900 uppercase font-bold transition-all hover:text-amber-700">
                {hero.name}
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-6 h-[1px] bg-slate-400"></span>
                <span className="font-serif italic text-[11px] tracking-widest text-amber-700 font-medium text-center">Provocative Romance</span>
                <span className="w-6 h-[1px] bg-slate-400"></span>
              </div>
            </a>

            {/* Desktop Navigation Link Menu */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
            {['Home', 'About', 'Books', 'Blog', 'Videos', 'Contact'].map((item) => {
              const key = item.toLowerCase();
              return (
                <a
                  key={item}
                  href={`#${key}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection(key);
                    document.getElementById(key)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`font-medium text-xs uppercase tracking-[0.15em] transition-all hover:text-amber-600 relative py-1 ${
                    activeSection === key ? 'text-amber-700' : 'text-slate-600'
                  }`}
                >
                  {t[key] || item}
                  {activeSection === key && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-amber-600 rounded-full"></span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Side header controls */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {/* Language Switcher */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
              title="Switch Language / ቋንቋ ይቀይሩ"
            >
              <Globe className="w-3.5 h-3.5 text-amber-600" />
              <span>{language === 'en' ? 'አማርኛ' : 'English'}</span>
            </button>

            <button 
              onClick={() => setCurrentView('admin')}
              className="flex items-center gap-1.5 px-4 py-2 border border-slate-300 rounded-full text-xs uppercase tracking-wider font-semibold text-slate-750 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 whitespace-nowrap"
            >
              <Lock className="w-3 h-3" />
              {t.adminSuite}
            </button>
          </div>

          {/* Mobile Hamburger & Language Controls */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className="px-2. py-1 text-[11px] border border-slate-300 rounded-full bg-white text-slate-700 font-bold hover:bg-slate-50 transition"
              title="Switch Language / ቋንቋ ይቀይሩ"
            >
              {language === 'en' ? 'አማ' : 'EN'}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-900 hover:text-amber-700 transition flex items-center justify-center p-1"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Overlay Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl py-6 px-6 flex flex-col gap-4 animate-fadeIn">
              {['Home', 'About', 'Books', 'Blog', 'Videos', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    setActiveSection(item.toLowerCase());
                    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="font-medium text-sm uppercase tracking-widest text-slate-800 hover:text-amber-700 py-2 border-b border-slate-50 transition"
                >
                  {t[item.toLowerCase()] || item}
                </a>
              ))}
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setCurrentView('admin');
                }}
                className="flex items-center justify-center gap-2 mt-4 px-4 py-3 bg-slate-900 text-white rounded-lg text-xs uppercase tracking-widest font-bold"
              >
                <Lock className="w-4 h-4" />
                {t.adminSuite}
              </button>
            </div>
          )}
        </header>

        {/* Hero Section */}
        <section id="home" className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col justify-center text-white overflow-hidden pt-20">
          <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/marble-rough.png')]"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px]"></div>

          <div className="max-w-7xl mx-auto px-6 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-center text-left">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-3 inline-block">
                {t.bestsellingNovelist}
              </span>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-white tracking-wide leading-tight mb-4">
                {hero.name}
              </h1>

              <div className="h-[2px] w-24 bg-gradient-to-r from-amber-400 to-amber-600 mb-6"></div>

              <p className="font-serif italic text-lg sm:text-xl text-amber-200 mb-6 tracking-wide">
                "{hero.tagline}"
              </p>

              <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 mb-8 shadow-xl">
                <span className="font-serif italic text-amber-400 text-3xl block mb-2 font-light">
                  {hero.welcomeTitle}
                </span>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light font-sans">
                  {hero.welcomeText}
                </p>
              </div>

              {/* Call-to-Action buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#books"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('books')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 rounded-lg text-sm uppercase tracking-[0.15em] font-extrabold hover:brightness-110 shadow-lg shadow-amber-500/20 transform hover:-translate-y-0.5 transition duration-300"
                >
                  {t.exploreBooks}
                </a>
                <a
                  href="#videos"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm uppercase tracking-[0.15em] font-bold border border-white/15 hover:border-white/30 transform hover:-translate-y-0.5 transition duration-300"
                >
                  {t.watchTrailers}
                </a>
              </div>
            </div>

            {/* Right Image Slider Column */}
            <div className="lg:col-span-6 flex justify-center items-center relative">
              <HeroCarousel images={hero.images} name={hero.name} />
            </div>
          </div>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60">
            <div className="w-[1px] h-8 bg-gradient-to-b from-amber-400 to-transparent animate-pulse"></div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-amber-100 to-sky-100 rounded-3xl blur-2xl opacity-70 group-hover:opacity-95 transition-opacity duration-500"></div>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white aspect-[3/4]">
                  <img 
                    src={hero.images[0]} 
                    alt={hero.name} 
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-950/80 to-transparent p-6 text-white">
                    <span className="font-serif italic text-lg tracking-wide">"Words are windows to our deepest desires."</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-[1px] bg-amber-500"></span>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-700">{t.authorPortrait}</span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-slate-900 mb-6 leading-tight">
                  {language === 'en' ? 'About' : 'ስለ'} <span className="font-serif italic text-amber-800">{hero.name}</span>
                </h2>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light mb-6">
                  {hero.name} is an international publishing phenomenon, widely recognized for her captivating characters and the record-breaking global appeal of her intense, dramatic romance novels.
                </p>

                {/* Achievements Showcase Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8 border-t border-b border-slate-100 py-6">
                  <div>
                    <span className="block text-3xl font-serif font-bold text-slate-900">150M+</span>
                    <span className="text-xs text-slate-500 uppercase tracking-widest mt-1 block">{t.copiesSold}</span>
                  </div>
                  <div>
                    <span className="block text-3xl font-serif font-bold text-slate-900">6+</span>
                    <span className="text-xs text-slate-500 uppercase tracking-widest mt-1 block">{t.bestsellers}</span>
                  </div>
                  <div>
                    <span className="block text-3xl font-serif font-bold text-slate-900">50+</span>
                    <span className="text-xs text-slate-500 uppercase tracking-widest mt-1 block">{t.languages}</span>
                  </div>
                  <div>
                    <span className="block text-3xl font-serif font-bold text-slate-900">3</span>
                    <span className="text-xs text-slate-500 uppercase tracking-widest mt-1 block">{t.movieAdaptations}</span>
                  </div>
                </div>

                {/* Awards List */}
                <div className="mb-8">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-800 mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {t.honorsAwards}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600 font-light">
                    <li className="flex items-center gap-2">🏆 Publisher Weekly's Person of the Year</li>
                    <li className="flex items-center gap-2">🏆 National Book Award Winner</li>
                    <li className="flex items-center gap-2">🏆 #1 New York Times Permanent Icon</li>
                    <li className="flex items-center gap-2">🏆 Goodreads Choice Award - Best Romance</li>
                  </ul>
                </div>

                {/* Dynamic Social Follow Links updated by Admin Dashboard */}
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{t.follow}:</span>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(socialLinks).map((platform) => {
                      const url = socialLinks[platform];
                      if (!url) return null;
                      return (
                        <a 
                          key={platform} 
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 text-xs font-semibold rounded-full border border-slate-100 cursor-pointer transition-colors capitalize"
                        >
                          {platform}
                        </a>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Featured Books Section */}
        <section id="books" className="py-24 bg-slate-50 border-t border-b border-slate-100 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-[1px] bg-amber-500"></span>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-700">{t.exploreMyWorks}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-slate-900 leading-tight">
                  {language === 'en' ? 'Featured' : 'ልዩ የሆኑ'} <span className="font-serif italic text-amber-800">{language === 'en' ? 'Bestselling Novels' : 'ምርጥ ሽያጭ መጽሐፍት'}</span>
                </h2>
              </div>
            </div>

            {/* Book Cards Slider */}
            <BooksSlider books={books} onReadMore={(book) => setSelectedBook(book)} buyLabel={t.buyBook} readMoreLabel={t.readMore} />
          </div>
        </section>

        {/* Videos Section */}
        <section id="videos" className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16">
              <span className="text-amber-700 text-xs font-bold uppercase tracking-[0.25em] mb-3 block">{t.videoGallery}</span>
              <h2 className="text-3xl sm:text-5xl font-serif text-slate-900">
                {language === 'en' ? 'Trailers &' : 'የፊልም ማስታወቂያዎችና'} <span className="font-serif italic text-amber-800">{language === 'en' ? 'Media Interviews' : 'ቃለ-መጠይቆች'}</span>
              </h2>
              <div className="w-24 h-[2px] bg-amber-500 mt-4"></div>
            </div>

            <VideoSection videos={videos} latestUploadsLabel={t.latestUploads} interactiveVideoLabel={t.interactiveVideo} />
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-24 bg-slate-50 border-t border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16">
              <span className="text-amber-700 text-xs font-bold uppercase tracking-[0.25em] mb-3 block">{t.fromDeskOf} {hero.name}</span>
              <h2 className="text-3xl sm:text-5xl font-serif text-slate-900">
                {language === 'en' ? 'The Literary' : 'ስነ-ጽሁፋዊ'} <span className="font-serif italic text-amber-800">{language === 'en' ? 'Journal & Blog' : 'መጽሔት እና ብሎግ'}</span>
              </h2>
              <div className="w-24 h-[2px] bg-amber-500 mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blog.filter(p => p.isPublished).map((post) => (
                <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl transition-shadow duration-300 flex flex-col">
                  <div className="h-56 relative overflow-hidden bg-slate-900">
                    <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-4 left-4 bg-slate-950/80 text-amber-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-slate-900 mb-3 hover:text-amber-800 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 text-sm font-light leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                      <button 
                        onClick={() => triggerToast(`Displaying full article: "${post.title}" (Simulated Read Post Modal)`)}
                        className="text-amber-800 hover:text-slate-900 text-xs font-bold uppercase tracking-widest transition"
                      >
                        {t.readPost}
                      </button>
                      <button 
                        onClick={() => triggerToast("Post shared link copied!")}
                        className="text-slate-400 hover:text-slate-900 transition"
                        title="Share Post"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[150px]"></div>

          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <Mail className="w-4 h-4 text-amber-400" />
              <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold">{t.joinInnerCircle}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif text-white mb-4">
              {language === 'en' ? 'Stay in' : 'በቀጥታ'} <span className="font-serif italic text-amber-400">{language === 'en' ? 'the Literary Loop' : 'አዳዲስ መረጃዎችን ያግኙ'}</span>
            </h2>
            
            <p className="text-slate-300 font-light max-w-xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
              {t.newsletterDesc}
            </p>

            <NewsletterForm onSubscribe={(email) => {
              if (subscribers.some(s => s.email === email)) {
                triggerToast("You are already subscribed!", "info");
              } else {
                setSubscribers([...subscribers, { id: `s-${Date.now()}`, email, date: new Date().toLocaleDateString() }]);
                triggerToast("Congratulations! You've joined the inner circle.");
              }
            }} subscribeLabel={t.subscribe} />
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16">
              <span className="text-amber-700 text-xs font-bold uppercase tracking-[0.25em] mb-3 block">{t.reviewsAcclaim}</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-slate-900">
                {language === 'en' ? 'Praise from' : 'የምስጋና ቃላት ከ'} <span className="font-serif italic text-amber-800">{language === 'en' ? 'the Literary Guild' : 'ስነ-ጽሁፍ ማህበሩ'}</span>
              </h2>
              <div className="w-24 h-[2px] bg-amber-500 mt-4"></div>
            </div>

            <TestimonialsSlider testimonials={DEFAULT_TESTIMONIALS} />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-[1px] bg-amber-500"></span>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-700">{t.getInTouch}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 mb-6">
                  {language === 'en' ? 'Inquiries &' : 'ጥያቄዎች እና'} <span className="font-serif italic text-amber-800">{language === 'en' ? 'Reader Notes' : 'የደራሲያን ማስታወሻዎች'}</span>
                </h2>
                <p className="text-slate-600 font-light mb-8 leading-relaxed text-sm sm:text-base">
                  {t.contactDesc}
                </p>

                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="p-3 bg-amber-50 text-amber-800 rounded-lg">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{t.agencyContacts}</h4>
                      <p className="text-sm text-slate-500 mt-0.5 font-light">agency@eljamesauthor.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="p-3 bg-amber-50 text-amber-800 rounded-lg">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{t.headquarters}</h4>
                      <p className="text-sm text-slate-500 mt-0.5 font-light">Vance House Publishing, Manhattan, New York</p>
                    </div>
                  </div>
                </div>

                {/* Social icons pointing to dynamically customized links */}
                <div className="flex flex-wrap gap-3">
                  {Object.keys(socialLinks).map((social) => {
                    const url = socialLinks[social];
                    if (!url) return null;
                    return (
                      <a 
                        key={social}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-10 h-10 rounded-full bg-white hover:bg-slate-900 hover:text-white flex items-center justify-center border border-slate-200 cursor-pointer shadow-sm transition-all capitalize text-[10px] font-bold"
                        title={`Follow E L James on ${social}`}
                      >
                        {social[0]}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl shadow-md border border-slate-100">
                <ContactForm onSubmit={(data) => {
                  const newMsg = {
                    id: `m-${Date.now()}`,
                    ...data,
                    date: new Date().toLocaleDateString(),
                    read: false
                  };
                  setMessages([newMsg, ...messages]);
                  triggerToast("Message dispatched successfully!");
                }} labels={{
                  fullName: t.yourFullName,
                  email: t.emailAddress,
                  subject: t.subjectInquiry,
                  message: t.yourMessage,
                  submit: t.sendSecureMessage
                }} />
              </div>

            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-950 text-white/70 py-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <span className="text-lg font-serif tracking-[0.3em] uppercase text-white font-semibold">
              {hero.name}
            </span>
            <p className="text-xs tracking-widest italic text-amber-400 mt-1 mb-6">Provocative Romantic Suspense Bestsellers</p>
            <div className="h-[1px] w-24 bg-slate-800 mx-auto mb-6"></div>
            <p className="text-xs font-light tracking-wide max-w-md mx-auto">
              © {new Date().getFullYear()} {hero.name} Novels Inc. All Rights Reserved. Created under luxury publishing license guidelines.
            </p>
          </div>
        </footer>

      </div>
    );
  };

  const renderAdminView = () => {
    return (
      <AdminDashboard 
        hero={hero}
        setHero={setHero}
        books={books}
        setBooks={setBooks}
        videos={videos}
        setVideos={setVideos}
        blog={blog}
        setBlog={setBlog}
        subscribers={subscribers}
        setSubscribers={setSubscribers}
        messages={messages}
        setMessages={setMessages}
        socialLinks={socialLinks}
        setSocialLinks={setSocialLinks}
        onBackToWebsite={() => setCurrentView('website')}
        triggerToast={triggerToast}
      />
    );
  };

  return (
    <>
      {currentView === 'website' ? renderWebsiteView() : renderAdminView()}
    </>
  );
}

function BookDetailsModal({ book, onClose, closeLabel, buyLabel }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 overflow-y-auto max-h-[90vh] my-8">
        
        {/* Close Modal trigger button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition"
          type="button"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mt-4">
          <div className="md:col-span-5 relative">
            <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-md border bg-slate-50">
              <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-amber-400 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
              {book.category}
            </span>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between h-full space-y-4">
            <div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-1">{book.title}</h3>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-3">
                {book.publishDate} • {book.pages} Pages
              </p>
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < book.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} />
                ))}
                <span className="text-[11px] text-slate-550 font-medium ml-1">({book.rating}.0 Verified Rating)</span>
              </div>

              <div className="h-[1px] bg-slate-100 w-full mb-4"></div>

              <p className="text-slate-650 text-sm font-light leading-relaxed">
                {book.detailedDescription || book.description}
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <a 
                href={book.purchaseUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-slate-900 text-white rounded-xl py-3 px-6 text-xs font-bold uppercase tracking-wider hover:bg-amber-600 hover:text-slate-950 transition duration-300 flex-grow"
              >
                {buyLabel} <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button 
                onClick={onClose}
                className="border border-slate-200 text-slate-700 hover:bg-slate-150 rounded-xl py-3 px-6 text-xs font-bold uppercase tracking-wider transition"
              >
                {closeLabel}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function HeroCarousel({ images, name }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 group">
      {images.map((img, i) => (
        <div 
          key={i} 
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <img src={img} alt={`${name} Portrait ${i + 1}`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
        </div>
      ))}

      <button 
        onClick={() => setIndex((index - 1 + images.length) % images.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button 
        onClick={() => setIndex((index + 1) % images.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {images.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === index ? 'bg-amber-400 w-6' : 'bg-white/55'}`}
          />
        ))}
      </div>
    </div>
  );
}

function BooksSlider({ books, onReadMore, buyLabel, readMoreLabel }) {
  const [index, setIndex] = useState(0);
  const maxIdx = Math.max(0, books.length - 3);

  return (
    <div className="relative">
      <div className="flex gap-2 absolute -top-16 right-0">
        <button 
          onClick={() => setIndex(prev => Math.max(0, prev - 1))}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition ${index === 0 ? 'bg-slate-200/50 text-slate-400 cursor-not-allowed' : 'bg-white text-slate-800 hover:bg-slate-900 hover:text-white shadow-md'}`}
          disabled={index === 0}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={() => setIndex(prev => Math.min(maxIdx, prev + 1))}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition ${index >= maxIdx ? 'bg-slate-200/50 text-slate-400 cursor-not-allowed' : 'bg-white text-slate-800 hover:bg-slate-900 hover:text-white shadow-md'}`}
          disabled={index >= maxIdx}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="overflow-hidden py-4 px-2">
        <div 
          className="flex gap-8 transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 340}px)` }} 
        >
          {books.map((book) => (
            <div 
              key={book.id} 
              className="min-w-[310px] max-w-[310px] bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-slate-100 hover:border-amber-500/10 transition-all duration-300 flex flex-col group"
            >
              <div className="h-96 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                <img 
                  src={book.coverUrl} 
                  alt={book.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                />
                <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm text-amber-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {book.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow bg-white">
                <div className="flex items-center gap-1.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < book.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} />
                  ))}
                  <span className="text-[11px] text-slate-400 font-medium ml-1">({book.rating}.0)</span>
                </div>

                <h3 className="text-xl font-serif font-bold text-slate-950 mb-2 group-hover:text-amber-800 transition-colors line-clamp-1">
                  {book.title}
                </h3>
                
                <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed mb-6 line-clamp-3">
                  {book.description}
                </p>

                <div className="mt-auto grid grid-cols-2 gap-3 pt-4 border-t border-slate-50">
                  <a 
                    href={book.purchaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1 bg-slate-900 text-white rounded-lg py-2 text-xs font-bold uppercase tracking-wider hover:bg-amber-600 hover:text-slate-950 transition duration-200"
                  >
                    {buyLabel}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button 
                    onClick={() => onReadMore(book)}
                    className="border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg py-2 text-xs font-bold uppercase tracking-wider transition"
                  >
                    {readMoreLabel}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VideoSection({ videos, latestUploadsLabel, interactiveVideoLabel }) {
  const featuredVideo = videos.find(v => v.isFeatured) || videos[0];
  const [activeVideo, setActiveVideo] = useState(featuredVideo);

  // Sync active video if list changes
  useEffect(() => {
    const updatedFeat = videos.find(v => v.isFeatured) || videos[0];
    if (updatedFeat) {
      setActiveVideo(updatedFeat);
    }
  }, [videos]);

  const handleActiveSelection = (vid) => {
    setActiveVideo(vid);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      
      {/* Active Featured Video Player */}
      <div className="lg:col-span-8 bg-slate-950 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
        <div className="aspect-video w-full relative">
          <iframe 
            src={activeVideo ? convertToEmbedUrl(activeVideo.url) : "https://www.youtube.com/embed/dQw4w9WgXcQ"} 
            title={activeVideo ? activeVideo.title : "Cinematic Trailer"}
            className="w-full h-full absolute inset-0 border-0"
            allowFullScreen
          ></iframe>
        </div>
        <div className="p-6 bg-slate-900 text-white">
          <span className="text-amber-400 text-[10px] font-bold uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full inline-block mb-3">
            Spotlight Playback
          </span>
          <h3 className="text-xl sm:text-2xl font-serif text-white mb-2">
            {activeVideo ? activeVideo.title : "No Video Selected"}
          </h3>
          <p className="text-slate-400 text-sm font-light leading-relaxed">
            {activeVideo ? activeVideo.description : ""}
          </p>
        </div>
      </div>

      {/* Video Gallery Grid Sidebar */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-800 mb-2 border-b border-slate-100 pb-2">
          {latestUploadsLabel}
        </h4>
        <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 custom-scroll">
          {videos.map((vid) => (
            <div 
              key={vid.id} 
              onClick={() => handleActiveSelection(vid)}
              className={`flex gap-3 p-3 rounded-xl border cursor-pointer transition-all ${activeVideo?.id === vid.id ? 'bg-amber-50 border-amber-300' : 'bg-white hover:bg-slate-50 border-slate-100 shadow-sm'}`}
            >
              <div className="w-24 h-16 rounded-lg bg-slate-900 overflow-hidden shrink-0 relative">
                <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-6 h-6 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center text-white text-xs">▶</span>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h5 className="text-xs font-serif font-bold text-slate-900 line-clamp-2 hover:text-amber-800 transition-colors">
                  {vid.title}
                </h5>
                <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">{interactiveVideoLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

function TestimonialsSlider({ testimonials }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-inner overflow-hidden max-w-4xl mx-auto">
      <div className="absolute top-4 left-6 text-9xl font-serif text-amber-200/40 select-none">“</div>
      
      <div className="relative z-10 min-h-[160px] flex flex-col justify-center items-center text-center">
        {testimonials.map((t, i) => (
          <div 
            key={t.id}
            className={`transition-all duration-500 flex flex-col items-center ${i === index ? 'opacity-100 relative scale-100' : 'opacity-0 absolute scale-95 pointer-events-none'}`}
          >
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(t.rating)].map((_, idx) => (
                <Star key={idx} className="w-5 h-5 text-amber-500 fill-amber-500" />
              ))}
            </div>

            <p className="text-slate-800 font-serif italic text-lg sm:text-xl md:text-2xl leading-relaxed mb-8 max-w-2xl px-4">
              "{t.text}"
            </p>

            <div className="flex items-center gap-3">
              <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-amber-400 object-cover shadow-md" />
              <div className="text-left">
                <h5 className="text-sm font-bold text-slate-950 uppercase tracking-widest">{t.name}</h5>
                <span className="text-xs text-slate-500 font-medium">{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setIndex(i)}
            className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${i === index ? 'bg-amber-600 w-8' : 'bg-slate-300'}`}
          />
        ))}
      </div>
    </div>
  );
}

function ContactForm({ onSubmit, labels }) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    onSubmit(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitted ? (
        <div className="p-6 bg-amber-50 text-amber-900 border border-amber-200 rounded-xl text-center space-y-3 animate-fadeIn">
          <Check className="w-8 h-8 mx-auto text-amber-600 bg-white rounded-full p-1.5 shadow-md" />
          <h3 className="text-lg font-bold font-serif">Success!</h3>
          <p className="text-sm font-light text-slate-600">
            Your inquiry has been stored inside the server administration mailbox.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">{labels.fullName}</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all text-sm bg-slate-50 text-slate-800"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">{labels.email}</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all text-sm bg-slate-50 text-slate-800"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">{labels.subject}</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all text-sm bg-slate-50 text-slate-800"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">{labels.message}</label>
            <textarea 
              required
              rows="5"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all text-sm bg-slate-50 font-light text-slate-850"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-slate-950 text-white rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-amber-700 transition duration-300 shadow-md flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            {labels.submit}
          </button>
        </>
      )}
    </form>
  );
}

function NewsletterForm({ onSubscribe, subscribeLabel }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    onSubscribe(email);
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto relative">
      {subscribed ? (
        <div className="p-4 bg-white/10 border border-amber-400/30 text-amber-300 rounded-xl text-sm font-semibold animate-pulse">
          ✓ Added to database!
        </div>
      ) : (
        <div className="flex gap-2">
          <input 
            type="email" 
            required
            className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/15 focus:outline-none focus:ring-2 focus:ring-amber-400/40 text-sm placeholder:text-slate-400 text-white font-light focus:bg-white/10 transition-all"
            placeholder="Enter your email address..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button 
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 rounded-xl font-bold uppercase text-xs tracking-widest transition shrink-0"
          >
            {subscribeLabel}
          </button>
        </div>
      )}
    </form>
  );
}

function AdminDashboard({ 
  hero, 
  setHero, 
  books, 
  setBooks, 
  videos, 
  setVideos, 
  blog, 
  setBlog, 
  subscribers, 
  setSubscribers, 
  messages, 
  setMessages, 
  socialLinks,
  setSocialLinks,
  onBackToWebsite,
  triggerToast
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (passphrase === "admin") {
      setIsAuthenticated(true);
      triggerToast("Authorized Access Granted.");
    } else {
      setLoginError("Invalid Administrator Passphrase.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassphrase("");
    triggerToast("Logged out.", "info");
  };

  const [activeTab, setActiveTab] = useState('analytics');

  const [editingBook, setEditingBook] = useState(null); 
  const [editingPost, setEditingPost] = useState(null); 
  const [editingVideo, setEditingVideo] = useState(null); 

  // Social handles state form configuration
  const [tempSocials, setTempSocials] = useState({ ...socialLinks });

  const handleApplySocials = (e) => {
    e.preventDefault();
    setSocialLinks(tempSocials);
    triggerToast("Social profiles updated in real-time!");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white relative px-4">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')]"></div>
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10 text-center">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-amber-500" />
          </div>

          <h1 className="text-2xl font-serif tracking-[0.2em] uppercase font-bold text-white">Vance Suite</h1>
          <p className="text-xs text-amber-400 uppercase tracking-widest mt-1 mb-8">Administrator Console</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs text-left uppercase tracking-widest font-bold text-slate-400 mb-2">Admin Passphrase</label>
              <input 
                type="password" 
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 text-sm font-semibold text-center text-white placeholder:text-slate-700 tracking-widest"
                placeholder="••••••••"
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setLoginError("");
                }}
              />
              <span className="block text-[11px] text-slate-550 mt-2 text-left italic">
                Enter passphrase <strong className="text-amber-400">admin</strong> to edit website items.
              </span>
            </div>

            {loginError && <p className="text-xs text-rose-500 font-semibold">{loginError}</p>}

            <button 
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 rounded-xl font-bold uppercase text-xs tracking-widest transition duration-300 shadow-md"
            >
              Verify Administrative Access
            </button>
          </form>

          <button onClick={onBackToWebsite} className="mt-6 text-xs text-slate-400 hover:text-white underline transition">
            ← Return to Live Website
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:h-screen bg-slate-100 flex flex-col lg:flex-row font-sans text-slate-800 overflow-hidden">
      
      {/* Sidebar Workspace */}
      <aside className="w-full lg:w-64 bg-slate-900 text-slate-300 flex flex-col p-6 shrink-0 relative border-r border-slate-800 z-30 lg:overflow-y-auto">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-6 mb-8">
          <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-slate-950 font-black text-sm shadow-md">
            EV
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Vance Panel</h2>
            <span className="text-[10px] text-amber-400 uppercase tracking-widest font-semibold text-left block">Author Dashboard</span>
          </div>
        </div>

        <nav className="flex-grow space-y-1.5">
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition ${activeTab === 'analytics' ? 'bg-amber-500 text-slate-950 shadow-md' : 'hover:bg-slate-800'}`}
          >
            <BarChart3 className="w-4 h-4" />
            Suite Analytics
          </button>

          <button 
            onClick={() => setActiveTab('books')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition ${activeTab === 'books' ? 'bg-amber-500 text-slate-950 shadow-md' : 'hover:bg-slate-800'}`}
          >
            <BookOpen className="w-4 h-4" />
            Manage Books
          </button>

          <button 
            onClick={() => setActiveTab('blog')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition ${activeTab === 'blog' ? 'bg-amber-500 text-slate-950 shadow-md' : 'hover:bg-slate-800'}`}
          >
            <FileText className="w-4 h-4" />
            Manage Blog
          </button>

          <button 
            onClick={() => setActiveTab('videos')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition ${activeTab === 'videos' ? 'bg-amber-500 text-slate-950 shadow-md' : 'hover:bg-slate-800'}`}
          >
            <Video className="w-4 h-4" />
            Manage Videos
          </button>

          <button 
            onClick={() => setActiveTab('hero')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition ${activeTab === 'hero' ? 'bg-amber-500 text-slate-950 shadow-md' : 'hover:bg-slate-800'}`}
          >
            <Settings className="w-4 h-4" />
            Branding & Socials
          </button>

          <button 
            onClick={() => setActiveTab('subscribers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition ${activeTab === 'subscribers' ? 'bg-amber-500 text-slate-950 shadow-md' : 'hover:bg-slate-800'}`}
          >
            <Users className="w-4 h-4" />
            Subscribers
          </button>

          <button 
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold transition ${activeTab === 'messages' ? 'bg-amber-500 text-slate-950 shadow-md' : 'hover:bg-slate-800'}`}
          >
            <MessageSquare className="w-4 h-4" />
            Messages ({messages.filter(m => !m.read).length})
          </button>
        </nav>

        <div className="border-t border-slate-800 pt-6 mt-6 space-y-2">
          <button 
            onClick={onBackToWebsite}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-slate-700 hover:border-white rounded-xl text-xs font-bold uppercase tracking-widest text-white transition-all duration-200"
          >
            <Eye className="w-4 h-4" />
            View Live Site
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-widest text-rose-400 hover:text-rose-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Secure Log Out
          </button>
        </div>
      </aside>

      {/* Main workspace panels */}
      <main className="flex-grow p-6 sm:p-10 overflow-y-auto h-full">
        
        {/* Subtab 1: Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="text-3xl font-serif text-slate-900">Suite Analytics Dashboard</h1>
              <p className="text-sm text-slate-500 mt-1">Global stats representing literary traffic, subscribers, and catalog health.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="p-4 bg-sky-50 text-sky-600 rounded-xl">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-semibold">Total Books</span>
                  <span className="text-2xl font-serif font-bold text-slate-900">{books.length}</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-semibold">Blog Posts</span>
                  <span className="text-2xl font-serif font-bold text-slate-900">{blog.length}</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="p-4 bg-amber-50 text-amber-600 rounded-xl">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-semibold">Subscribers</span>
                  <span className="text-2xl font-serif font-bold text-slate-900">{subscribers.length}</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-xl">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-semibold">Messages</span>
                  <span className="text-2xl font-serif font-bold text-slate-900">{messages.length}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-100">
                <h3 className="text-md font-bold uppercase tracking-widest text-slate-800 mb-6 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-amber-500" /> Weekly Visitor Traffic Graph
                </h3>
                <div className="h-64 flex items-end gap-3 px-2 border-b border-l border-slate-100 pb-2">
                  {[45, 60, 52, 78, 92, 85, 110].map((val, i) => (
                    <div key={i} className="flex-grow flex flex-col items-center gap-2">
                      <span className="text-[10px] text-slate-405 font-bold">{val * 24}</span>
                      <div className="w-full bg-gradient-to-t from-slate-900 to-amber-500 rounded-t-lg" style={{ height: `${val * 1.8}px` }}></div>
                      <span className="text-xs font-semibold text-slate-500">Day {i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                <h3 className="text-md font-bold uppercase tracking-widest text-slate-800 mb-4">Quick Shortcuts</h3>
                <div className="space-y-3 flex-grow flex flex-col justify-center">
                  <button onClick={() => { setActiveTab('books'); setEditingBook('new'); }} className="w-full py-3 bg-slate-50 hover:bg-amber-50 rounded-xl text-left px-4 flex items-center justify-between transition border border-slate-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Add New Novel</span>
                    <Plus className="w-4 h-4 text-amber-600" />
                  </button>
                  <button onClick={() => { setActiveTab('blog'); setEditingPost('new'); }} className="w-full py-3 bg-slate-50 hover:bg-amber-50 rounded-xl text-left px-4 flex items-center justify-between transition border border-slate-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Draft New Article</span>
                    <Plus className="w-4 h-4 text-amber-600" />
                  </button>
                  <button onClick={() => { setActiveTab('videos'); setEditingVideo('new'); }} className="w-full py-3 bg-slate-50 hover:bg-amber-50 rounded-xl text-left px-4 flex items-center justify-between transition border border-slate-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Link Video Clip</span>
                    <Plus className="w-4 h-4 text-amber-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Subtab 2: Books */}
        {activeTab === 'books' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-serif text-slate-900">Featured Books Manager</h1>
                <p className="text-sm text-slate-500 mt-1">Configure metadata, purchase links, and cover artwork.</p>
              </div>
              <button onClick={() => setEditingBook('new')} className="px-4 py-2.5 bg-slate-900 text-white hover:bg-amber-600 hover:text-slate-950 rounded-xl text-xs uppercase font-bold tracking-wider transition shadow flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Novel
              </button>
            </div>

            {editingBook && (
              <BookFormModal 
                book={editingBook}
                onClose={() => setEditingBook(null)}
                onSave={(savedBook) => {
                  if (editingBook === 'new') {
                    setBooks([...books, { id: `b-${Date.now()}`, ...savedBook }]);
                    triggerToast("New luxury novel added successfully!");
                  } else {
                    setBooks(books.map(b => b.id === savedBook.id ? savedBook : b));
                    triggerToast(`Updated metadata for "${savedBook.title}"!`);
                  }
                  setEditingBook(null);
                }}
              />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((b) => (
                <div key={b.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 flex flex-col justify-between">
                  <div>
                    <div className="h-48 bg-slate-900 relative">
                      <img src={b.coverUrl} alt={b.title} className="w-full h-full object-cover" />
                      <span className="absolute top-4 left-4 bg-slate-950/80 text-amber-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest font-sans">
                        {b.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif font-bold text-lg text-slate-900 mb-1">{b.title}</h3>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">{b.publishDate} • {b.pages} pages</p>
                      <p className="text-xs text-slate-500 leading-relaxed font-light line-clamp-2">{b.description}</p>
                    </div>
                  </div>
                  <div className="p-6 pt-0 border-t border-slate-50">
                    <div className="flex gap-2 pt-4">
                      <button onClick={() => setEditingBook(b)} className="flex-grow flex items-center justify-center gap-1 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-bold uppercase tracking-wider transition">
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button onClick={() => { setBooks(books.filter(it => it.id !== b.id)); triggerToast("Book deleted.", "warning"); }} className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Subtab 3: Blog */}
        {activeTab === 'blog' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-serif text-slate-900">Journal & Blog Manager</h1>
                <p className="text-sm text-slate-500 mt-1">Configure articles, taglines, and category structures.</p>
              </div>
              <button onClick={() => setEditingPost('new')} className="px-4 py-2.5 bg-slate-900 text-white hover:bg-amber-600 hover:text-slate-950 rounded-xl text-xs uppercase font-bold tracking-wider transition shadow flex items-center gap-2">
                <Plus className="w-4 h-4" /> Create Post
              </button>
            </div>

            {editingPost && (
              <BlogPostModal 
                post={editingPost}
                onClose={() => setEditingPost(null)}
                onSave={(savedPost) => {
                  if (editingPost === 'new') {
                    setBlog([...blog, { id: `p-${Date.now()}`, ...savedPost, date: new Date().toLocaleDateString() }]);
                    triggerToast("New blog post created successfully!");
                  } else {
                    setBlog(blog.map(p => p.id === savedPost.id ? savedPost : p));
                    triggerToast(`Saved updates for "${savedPost.title}"!`);
                  }
                  setEditingPost(null);
                }}
              />
            )}

            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Post Detail</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Category</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500 font-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {blog.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-55 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={p.imageUrl} alt={p.title} className="w-12 h-12 rounded-lg object-cover shrink-0 bg-slate-100" />
                          <div>
                            <span className="font-bold font-serif text-slate-900 block">{p.title}</span>
                            <span className="text-xs text-slate-400 line-clamp-1">{p.excerpt}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 bg-slate-150 text-slate-700 font-semibold text-[10px] uppercase tracking-wider rounded-full">
                          {p.category}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="inline-flex gap-1">
                          <button onClick={() => setEditingPost(p)} className="p-2 bg-slate-100 hover:bg-amber-100 text-slate-600 rounded-lg transition"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => { setBlog(blog.filter(it => it.id !== p.id)); triggerToast("Journal entry deleted.", "warning"); }} className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Subtab 4: Videos */}
        {activeTab === 'videos' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-serif text-slate-900">Media & Trailers Manager</h1>
                <p className="text-sm text-slate-500 mt-1">Configure video links (supports YouTube browsers URLs) and spotlight parameters.</p>
              </div>
              <button onClick={() => setEditingVideo('new')} className="px-4 py-2.5 bg-slate-900 text-white hover:bg-amber-600 hover:text-slate-950 rounded-xl text-xs uppercase font-bold tracking-wider transition shadow flex items-center gap-2">
                <Plus className="w-4 h-4" /> Link YouTube Video
              </button>
            </div>

            {editingVideo && (
              <VideoFormModal 
                video={editingVideo}
                onClose={() => setEditingVideo(null)}
                onSave={(savedVideo) => {
                  let updatedList = [...videos];
                  savedVideo.url = convertToEmbedUrl(savedVideo.url);

                  if (savedVideo.isFeatured) {
                    updatedList = updatedList.map(v => ({ ...v, isFeatured: false }));
                  }

                  if (editingVideo === 'new') {
                    updatedList.push({ id: `v-${Date.now()}`, ...savedVideo });
                    triggerToast("New video linked successfully!");
                  } else {
                    updatedList = updatedList.map(v => v.id === savedVideo.id ? savedVideo : v);
                    triggerToast("Saved media updates.");
                  }

                  setVideos(updatedList);
                  setEditingVideo(null);
                }}
              />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((vid) => (
                <div key={vid.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 flex flex-col justify-between">
                  <div>
                    <div className="h-44 bg-slate-900 relative">
                      <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover" />
                      {vid.isFeatured && (
                        <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                          ★ Spotlight
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h4 className="font-serif font-bold text-slate-900 text-sm line-clamp-1">{vid.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-2 font-light">{vid.description}</p>
                    </div>
                  </div>
                  <div className="p-5 pt-0 border-t border-slate-50">
                    <div className="flex gap-2 pt-4">
                      <button onClick={() => setEditingVideo(vid)} className="flex-grow flex items-center justify-center gap-1.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-bold uppercase tracking-wider transition">
                        <Edit className="w-3.5 h-3.5" /> Configure
                      </button>
                      <button onClick={() => { setVideos(videos.filter(v => v.id !== vid.id)); triggerToast("Deleted clip.", "warning"); }} className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Subtab 5: Branding & Social Handles */}
        {activeTab === 'hero' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="text-3xl font-serif text-slate-900">Hero Section & Branding</h1>
              <p className="text-sm text-slate-500 mt-1">Configure your main visual identity and edit public social profile follow links.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Brand Bio Content */}
              <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 space-y-6">
                <h3 className="text-md font-bold uppercase tracking-widest text-slate-800 mb-2">Author Settings</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">Author Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-1 focus:ring-amber-500 text-sm bg-slate-50 text-slate-800"
                      value={hero.name}
                      onChange={(e) => setHero({ ...hero, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">Brand Tagline</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-1 focus:ring-amber-500 text-sm bg-slate-50 text-slate-800"
                      value={hero.tagline}
                      onChange={(e) => setHero({ ...hero, tagline: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">Welcome Section Heading</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-1 focus:ring-amber-500 text-sm bg-slate-50 text-slate-800"
                    value={hero.welcomeTitle}
                    onChange={(e) => setHero({ ...hero, welcomeTitle: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-2">Welcome Message Content</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-1 focus:ring-amber-500 text-sm bg-slate-50 font-light"
                    value={hero.welcomeText}
                    onChange={(e) => setHero({ ...hero, welcomeText: e.target.value })}
                  ></textarea>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button onClick={() => triggerToast("Author details updated successfully!")} className="px-6 py-3 bg-slate-900 text-white rounded-xl text-xs uppercase font-bold tracking-widest hover:bg-amber-600 hover:text-slate-950 transition">
                    Apply Layout Brand Changes
                  </button>
                </div>
              </div>

              {/* Right Column: Social follow link customization */}
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100">
                <div className="mb-4">
                  <h3 className="text-md font-bold uppercase tracking-widest text-slate-800">Configure Social Networks</h3>
                  <p className="text-xs text-slate-400 mt-1">These URLs map directly to the follow sections on the public about biography, footer, and contact buttons.</p>
                </div>

                <form onSubmit={handleApplySocials} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-650 uppercase tracking-wider mb-1.5">Facebook Profile</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:ring-1 focus:ring-amber-500 text-slate-800"
                      value={tempSocials.facebook}
                      onChange={(e) => setTempSocials({ ...tempSocials, facebook: e.target.value })}
                      placeholder="https://facebook.com/example"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-650 uppercase tracking-wider mb-1.5">Twitter / X Profile</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:ring-1 focus:ring-amber-500 text-slate-800"
                      value={tempSocials.twitter}
                      onChange={(e) => setTempSocials({ ...tempSocials, twitter: e.target.value })}
                      placeholder="https://twitter.com/example"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-650 uppercase tracking-wider mb-1.5">Instagram Handle</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:ring-1 focus:ring-amber-500 text-slate-800"
                      value={tempSocials.instagram}
                      onChange={(e) => setTempSocials({ ...tempSocials, instagram: e.target.value })}
                      placeholder="https://instagram.com/example"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-650 uppercase tracking-wider mb-1.5">Goodreads Page</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:ring-1 focus:ring-amber-500 text-slate-800"
                      value={tempSocials.goodreads}
                      onChange={(e) => setTempSocials({ ...tempSocials, goodreads: e.target.value })}
                      placeholder="https://goodreads.com/author/example"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-650 uppercase tracking-wider mb-1.5">YouTube Hub</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:ring-1 focus:ring-amber-500 text-slate-800"
                      value={tempSocials.youtube}
                      onChange={(e) => setTempSocials({ ...tempSocials, youtube: e.target.value })}
                      placeholder="https://youtube.com/c/example"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs uppercase font-extrabold tracking-widest hover:bg-amber-600 hover:text-slate-950 transition duration-300 shadow"
                  >
                    Save & Deploy Social Links
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

        {/* Subtab 6: Subscribers list */}
        {activeTab === 'subscribers' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-serif text-slate-900">Mailing List Subscribers</h1>
                <p className="text-sm text-slate-500 mt-1">Review active readers subscribed to your newsletters.</p>
              </div>
              <button 
                onClick={() => {
                  const email = prompt("Enter subscriber email:");
                  if (email) {
                    setSubscribers([...subscribers, { id: `s-${Date.now()}`, email, date: new Date().toLocaleDateString() }]);
                    triggerToast("Manual subscriber registered.");
                  }
                }}
                className="px-4 py-2.5 bg-slate-900 text-white hover:bg-amber-600 hover:text-slate-950 rounded-xl text-xs uppercase font-bold tracking-wider transition shadow flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Subscriber
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden max-w-3xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Date Registered</th>
                    <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 font-bold text-slate-800 text-sm">{sub.email}</td>
                      <td className="p-4 text-sm text-slate-500 font-medium">{sub.date}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => { setSubscribers(subscribers.filter(item => item.id !== sub.id)); triggerToast("Subscriber removed."); }} className="text-rose-600 hover:text-rose-800 text-xs font-semibold hover:underline">
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                  {subscribers.length === 0 && (
                    <tr>
                      <td colSpan="3" className="p-8 text-center text-sm text-slate-400">No active subscribers registered yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Subtab 7: Messages mailbox */}
        {activeTab === 'messages' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h1 className="text-3xl font-serif text-slate-900">Reader correspondence</h1>
              <p className="text-sm text-slate-500 mt-1">Review and organize incoming messages and inquiries.</p>
            </div>

            <div className="space-y-4 max-w-4xl">
              {messages.map((m) => (
                <div key={m.id} className={`p-6 rounded-2xl border transition-all ${!m.read ? 'bg-amber-50/60 border-amber-200' : 'bg-white border-slate-100'}`}>
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <div>
                      <h3 className="font-serif font-bold text-slate-900 text-lg flex items-center gap-2">
                        {m.subject || "No Subject Line"}
                        {!m.read && <span className="bg-amber-600 text-slate-950 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">New</span>}
                      </h3>
                      <p className="text-xs text-slate-505 font-medium mt-0.5">
                        Sender: <strong className="text-slate-700">{m.name}</strong> ({m.email}) • Received {m.date}
                      </p>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button onClick={() => setMessages(messages.map(item => item.id === m.id ? { ...item, read: !item.read } : item))} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold uppercase tracking-wider transition">
                        {m.read ? "Mark Unread" : "Mark Read"}
                      </button>
                      <button onClick={() => { setMessages(messages.filter(item => item.id !== m.id)); triggerToast("Archived.", "warning"); }} className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm font-light leading-relaxed border-t border-slate-100/65 pt-3">
                    {m.message}
                  </p>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="p-12 text-center bg-white rounded-3xl border border-slate-100 text-sm text-slate-400">
                  Your administrator correspondence box is currently empty.
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

function BookFormModal({ book, onClose, onSave }) {
  const isNew = book === 'new';
  const [formData, setFormData] = useState({
    id: isNew ? "" : book.id,
    title: isNew ? "" : book.title,
    category: isNew ? "Romantic Suspense" : book.category,
    rating: isNew ? 5 : book.rating,
    description: isNew ? "" : book.description,
    detailedDescription: isNew ? "" : book.detailedDescription,
    coverUrl: isNew ? "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600" : book.coverUrl,
    purchaseUrl: isNew ? "https://amazon.com" : book.purchaseUrl,
    pages: isNew ? 350 : book.pages,
    publishDate: isNew ? "June 25, 2026" : book.publishDate
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 overflow-y-auto max-h-[90vh] my-8">
        
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition" type="button">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-serif text-slate-900 mb-6">{isNew ? "Add New Bestselling Novel" : "Edit Novel Details"}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Novel Title *</label>
              <input type="text" required className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Genre / Category</label>
              <select className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                <option>Romantic Suspense</option>
                <option>Psychological Romance</option>
                <option>Historical Drama</option>
                <option>Contemporary Love Thriller</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Rating (1-5)</label>
              <input type="number" min="1" max="5" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) || 5 })} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Page Count</label>
              <input type="number" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.pages} onChange={(e) => setFormData({ ...formData, pages: parseInt(e.target.value) || 300 })} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Publish Date</label>
              <input type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.publishDate} onChange={(e) => setFormData({ ...formData, publishDate: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Book Cover Image URL</label>
            <input type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-850" value={formData.coverUrl} onChange={(e) => setFormData({ ...formData, coverUrl: e.target.value })} />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Brief Excerpt / Short Description *</label>
            <textarea required rows="2" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-700" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Full Detailed Book Overview Description (Shows in Read More modal)</label>
            <textarea rows="4" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-700 font-light" value={formData.detailedDescription} onChange={(e) => setFormData({ ...formData, detailedDescription: e.target.value })} placeholder="Provide the full summary synopsis to display when a user focuses detailed Read More view."></textarea>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Purchase Redirect Link (Amazon, etc.)</label>
            <input type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-850" value={formData.purchaseUrl} onChange={(e) => setFormData({ ...formData, purchaseUrl: e.target.value })} />
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs uppercase font-bold tracking-wider text-slate-750 transition">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-slate-900 hover:bg-amber-600 hover:text-slate-950 text-white rounded-xl text-xs uppercase font-bold tracking-wider transition">Save Novel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function BlogPostModal({ post, onClose, onSave }) {
  const isNew = post === 'new';
  const [formData, setFormData] = useState({
    id: isNew ? "" : post.id,
    title: isNew ? "" : post.title,
    category: isNew ? "Behind the Scenes" : post.category,
    excerpt: isNew ? "" : post.excerpt,
    content: isNew ? "" : post.content,
    imageUrl: isNew ? "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600" : post.imageUrl,
    isPublished: isNew ? true : post.isPublished,
    date: isNew ? "" : post.date
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 overflow-y-auto max-h-[90vh] my-8">
        
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition" type="button">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-serif text-slate-900 mb-6">{isNew ? "Create Journal Entry" : "Edit Journal Post"}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Article Title *</label>
              <input type="text" required className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Category</label>
              <input type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Featured Image URL</label>
            <input type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-850" value={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Post Excerpt * (Brief summary preview)</label>
            <input type="text" required className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.excerpt} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Full Journal Content *</label>
            <textarea required rows="6" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 font-light text-slate-705 leading-relaxed" value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })}></textarea>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="isPublished" className="rounded text-amber-500 focus:ring-amber-500" checked={formData.isPublished} onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })} />
            <label htmlFor="isPublished" className="text-xs uppercase tracking-widest font-bold text-slate-700 select-none cursor-pointer">Publish Immediately on website</label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs uppercase font-bold tracking-wider text-slate-750 transition">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-slate-900 hover:bg-amber-600 hover:text-slate-950 text-white rounded-xl text-xs uppercase font-bold tracking-wider transition">Save Post</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function VideoFormModal({ video, onClose, onSave }) {
  const isNew = video === 'new';
  const [formData, setFormData] = useState({
    id: isNew ? "" : video.id,
    title: isNew ? "" : video.title,
    url: isNew ? "" : video.url,
    thumbnail: isNew ? "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=600" : video.thumbnail,
    description: isNew ? "" : video.description,
    isFeatured: isNew ? false : video.isFeatured
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.url) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 overflow-y-auto max-h-[90vh] my-8">
        
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition" type="button">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-serif text-slate-900 mb-6">{isNew ? "Link YouTube Video" : "Configure Video Media"}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Video Title *</label>
            <input type="text" required className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-800" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">YouTube Video URL *</label>
            <input type="text" required className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-850 font-mono" placeholder="e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ" value={formData.url} onChange={(e) => setFormData({ ...formData, url: e.target.value })} />
            <span className="block text-[10px] text-slate-400 mt-1 italic">
              * Supports direct browser link paste. We automatically convert it to embeddable frame configurations.
            </span>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Thumbnail Cover Image URL</label>
            <input type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-850" value={formData.thumbnail} onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })} />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-slate-700 mb-1.5">Video Description / Context</label>
            <textarea rows="3" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-amber-500 bg-slate-50 text-slate-700 font-light" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea>
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="isFeatured" className="rounded text-amber-500 focus:ring-amber-500" checked={formData.isFeatured} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} />
            <label htmlFor="isFeatured" className="text-xs uppercase tracking-widest font-bold text-slate-700 select-none cursor-pointer">Set as featured spotlight trailer</label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs uppercase font-bold tracking-wider text-slate-750 transition">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-slate-900 hover:bg-amber-600 hover:text-slate-950 text-white rounded-xl text-xs uppercase font-bold tracking-wider transition">Upload Video</button>
          </div>
        </form>
      </div>
    </div>
  );
}