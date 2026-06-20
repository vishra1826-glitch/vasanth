import React, { useEffect, useState } from 'react';
import {
  GraduationCap,
  Users,
  TrendingUp,
  Building2,
  ArrowRight,
  X,
  Award,
  ShieldCheck,
  CheckCircle2,
  Leaf,
  Laptop,
  Wifi,
  Shield,
  Lightbulb,
  BookText,
  Target,
  Quote,
  ChevronRight,
  BookOpen,
  Brain,
  Handshake,
  Flag,
  Trophy,
  Compass,
  Heart,
  Briefcase
} from 'lucide-react';

// Custom Animated Counter Component for high fidelity stats
interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

function AnimatedCounter({ end, duration = 1500, suffix = "" }: AnimatedCounterProps) {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startValue = 0;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing out quadratic
      const easeProgress = progress * (2 - progress);

      setCount(Math.floor(easeProgress * (end - startValue) + startValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  // Format with commas if >= 1000
  const formattedCount = count >= 1000 ? count.toLocaleString() : count;

  return (
    <span className="font-oswald font-bold tracking-tight">
      {formattedCount}{suffix}
    </span>
  );
}

// Pillar Data type representing each college highlight
interface Pillar {
  id: string;
  title: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  detailedDesc: string;
  features: string[];
  stats: string;
}

const PILLARS: Pillar[] = [
  {
    id: "academic-excellence",
    title: "ACADEMIC EXCELLENCE",
    shortDesc: "A curriculum tailored for future-proof global leaders.",
    icon: GraduationCap,
    detailedDesc: "PSG College of Arts & Science sets the national benchmark for multidisciplinary higher education. Our courses offer deep industrial integration, flexible electives, and a robust research foundation.",
    features: [
      "Choice Based Credit System (CBCS) offering outstanding customization",
      "Collaborative research projects funded by national research councils",
      "Regular guest lectures by international scholars and field experts",
      "Advanced honors pathways to jumpstart graduate degrees"
    ],
    stats: "Top Tier National Ranking (NIRF)"
  },
  {
    id: "experienced-faculty",
    title: "EXPERIENCED FACULTY",
    shortDesc: "Mentors who inspire innovation and real-world leadership.",
    icon: Users,
    detailedDesc: "With over 85% of core faculty holding doctorate degrees, our professors are active researchers, corporate advisors, and dedicated educators who maintain an active open-door mentorship model.",
    features: [
      "Highly cited researchers with global publication profiles",
      "Active industry expert advisory panels guiding weekly lecture series",
      "Tailored intellectual mentorship for startup incubation and patents",
      "Excellent 1:15 professor-to-student personal advisory ratio"
    ],
    stats: "350+ Published Textbooks & Journals"
  },
  {
    id: "career-opportunities",
    title: "CAREER OPPORTUNITIES",
    shortDesc: "A secure track record of premium international placements.",
    icon: TrendingUp,
    detailedDesc: "Our dedicated placement cell works 365 days a year to bridge the gap with top companies. Graduates consistently receive offer packages from premier tech, consulting, financial, and scientific conglomerates.",
    features: [
      "Dedicated pre-placement training starting from third semester",
      "Annual recruiters include Google, Microsoft, Deloitte, and Goldman Sachs",
      "Specialized cell supporting international career opportunities",
      "Incubation funding up to $25k for final-year startup proposals"
    ],
    stats: "98% Annual Placement Success Rate"
  },
  {
    id: "modern-infrastructure",
    title: "MODERN INFRASTRUCTURE",
    shortDesc: "Next-generation research hubs, smart labs, and sports arenas.",
    icon: Building2,
    detailedDesc: "Sprawled across a lush, eco-friendly futuristic campus, the college matches world-class learning facilities with advanced sporting infrastructure and digitized resource hubs.",
    features: [
      "State-of-the-art biological science, IT, and media editing suites",
      "Fully digital resource library with access to 25,000+ electronic journals",
      "Outstanding campus-wide Wi-Fi 6 connectivity and interactive smart boards",
      "Dedicated Olympic-grade indoor athletics complex and fitness labs"
    ],
    stats: "40+ Advanced Research Laboratories"
  }
];

// Campus Infrastructure Feature Dataset
interface CampusFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CAMPUS_FEATURES: CampusFeature[] = [
  {
    id: "infra",
    title: "STATE-OF-THE-ART INFRASTRUCTURE",
    description: "Modern buildings, smart classrooms, and advanced facilities designed for absolute academic and research excellence.",
    icon: Building2
  },
  {
    id: "spaces",
    title: "SPACIOUS & COLLABORATIVE SPACES",
    description: "Inspired learning rooms that actively promote critical thinking, creative cross-disciplinary teamwork, and open-source innovation.",
    icon: Users
  },
  {
    id: "learning",
    title: "TECHNOLOGY ENABLED LEARNING",
    description: "A digitized knowledge matrix equipped with hybrid classroom systems, high-speed Wi-Fi, and electronic publications.",
    icon: Laptop
  },
  {
    id: "green",
    title: "GREEN & SUSTAINABLE CAMPUS",
    description: "Eco-friendly, energy-efficient spaces that advocate wellness, physical and mental stability, and an accountable, cleaner tomorrow.",
    icon: Leaf
  }
];

export default function App() {
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [isCtaModalOpen, setIsCtaModalOpen] = useState<boolean>(false);
  const [ctaTab, setCtaTab] = useState<'overview' | 'departments' | 'admissions'>('overview');
  const [userQuery, setUserQuery] = useState<string>('');
  const [faqAnswers, setFaqAnswers] = useState<{ question: string, answer: string }[]>([]);
  const [activeCommercePillar, setActiveCommercePillar] = useState<string>('curriculum');
  const [activeCommerceStat, setActiveCommerceStat] = useState<string>('alumni');

  // Simple simulated smart assistant inside the CTA panel
  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim()) return;

    let responseText = "";
    const q = userQuery.toLowerCase();
    if (q.includes("admission") || q.includes("apply") || q.includes("date")) {
      responseText = "PSG CAS admissions for the forthcoming academic term are now open online. Counseling lists and guidelines will be declared shortly in late June.";
    } else if (q.includes("fee") || q.includes("placement") || q.includes("salary") || q.includes("work")) {
      responseText = "Over 200 premier international and domestic brands recruit from campus annually. The average starting offer scale stands at 6.8 LPA, with peak packages up to 24 LPA.";
    } else if (q.includes("class") || q.includes("course") || q.includes("program") || q.includes("major")) {
      responseText = "We support over 42 UG program streams and over 28 PG specialization curricula, maintaining strict modern research protocols and autonomous flexibility.";
    } else if (q.includes("infrastructure") || q.includes("campus") || q.includes("hostel")) {
      responseText = "Our campus expands over 66 acres of high-speed Wi-Fi enabled space, complete with dynamic tech labs, separate smart hostel quarters, and an Olympic athletics sports park.";
    } else {
      responseText = "Your inquiry has been successfully registered. A regional PSG admissions officer will reach out directly to bhuvanaramesh218@gmail.com within 24 hours.";
    }

    setFaqAnswers(prev => [...prev, { question: userQuery, answer: responseText }]);
    setUserQuery('');
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden flex flex-col justify-between">

      {/* Absolute solid plain black backdrop */}
      <div className="absolute inset-0 bg-black pointer-events-none z-0" />

      {/* Global Header Bar */}
      <header className="relative w-full z-10 max-w-7xl mx-auto px-6 py-6 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="flex flex-col select-none text-left">
            <span className="text-sm md:text-base font-extrabold tracking-[0.18em] text-white leading-tight font-oswald drop-shadow-md">
              PSG COLLEGE OF
            </span>
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] text-[#dfb15b] uppercase leading-none font-sans mt-0.5">
              ARTS & SCIENCE
            </span>
          </div>
        </div>

        {/* Established Badge */}
        <div className="hidden sm:flex flex-col items-end text-right select-none">
          <span className="text-[9px] tracking-[0.2em] text-neutral-500 uppercase font-mono">ESTABLISHED</span>
          <span className="text-xs font-bold tracking-[0.25em] text-[#dfb15b] font-oswald">SINCE 1947</span>
        </div>
      </header>

      {/* ================= SECTION 1: HERO VIEW ("Why I Chose") ================= */}
      <section id="why-i-chose-hero" className="relative z-10 w-full border-b border-white/10 overflow-hidden">
        {/* Parallax Background */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.65] z-0 bg-fixed" style={{ backgroundImage: 'url("/hero section.png")' }}></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-0 pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Left Hero Column */}
            <div className="lg:col-span-7 flex flex-col text-left space-y-8 animate-fade-in">

              {/* Geometric Accent bar */}
              <div className="w-[60px] h-[2px] bg-[#dfb15b]" />

              {/* Display Headline */}
              <div className="space-y-1">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-white">
                  WHY I CHOSE
                </h1>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-[#dfb15b]">
                  PSG COLLEGE
                </h2>
                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-[#dfb15b]">
                  OF ARTS & SCIENCE
                </h3>
              </div>

              {/* Mortar board separation & Sub-caption */}
              <div className="space-y-4 max-w-2xl border-l border-white/20 pl-6">
                <h4 className="text-sm sm:text-base font-medium text-neutral-200 tracking-wider uppercase leading-relaxed font-sans">
                  A Journey Towards Academic Excellence and a Successful Future
                </h4>
                <p className="text-xs sm:text-sm text-neutral-400 font-light tracking-wide leading-relaxed font-sans text-justify">
                  PSG College of Arts & Science is more than just an institution — it's a place where learning meets opportunity, where ambitions take shape, and where every student is empowered to achieve greatness.
                </p>
              </div>

              {/* Academic Core Pillars Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-white/10 divide-x divide-white/10">
                {PILLARS.map((p) => {
                  const IconComponent = p.icon;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActivePillar(p.id)}
                      className="flex flex-col items-start text-left space-y-4 p-4 hover:bg-white/[0.02] transition-all duration-200 group relative overflow-hidden text-neutral-400 hover:text-white"
                    >
                      <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#dfb15b]/20 group-hover:border-[#dfb15b]/60 transition-colors" />
                      <div className="text-white group-hover:text-[#dfb15b] transition-colors">
                        <IconComponent className="w-5 h-5 stroke-[1.5]" />
                      </div>
                      <span className="text-[10px] font-bold tracking-[0.14em] leading-snug uppercase font-sans">
                        {p.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-2">
                <button
                  onClick={() => setIsCtaModalOpen(true)}
                  className="px-8 py-4 bg-white text-black hover:bg-[#dfb15b] hover:text-black font-semibold uppercase tracking-[0.15em] text-xs transition-all duration-300 flex items-center justify-center space-x-3 group cursor-pointer border border-white hover:border-[#dfb15b]"
                >
                  <span>EXPLORE MY EXPERIENCE</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 stroke-[1.8]" />
                </button>
                <div className="flex flex-col items-start">
                  <span className="text-[9px] text-[#dfb15b] uppercase tracking-[0.2em] font-mono font-medium">
                    COUNSELING REGISTER
                  </span>
                  <span className="text-[11px] text-neutral-400 uppercase tracking-widest font-sans font-light mt-0.5">
                    Term Year 2026 / 2027
                  </span>
                </div>
              </div>

            </div>

            {/* Right Hero Stats Grid */}
            <div className="lg:col-span-5 flex flex-col justify-end lg:h-full lg:pb-4 space-y-6 select-none">

              {/* Context helper banner */}
              <div className="hidden lg:block border border-white/10 p-6 space-y-3 bg-white/[0.01]">
                <div className="flex items-center space-x-2 text-xs text-[#dfb15b] font-bold uppercase tracking-[0.15em]">
                  <Award className="w-4 h-4 stroke-[1.5]" />
                  <span>Legitimacy &amp; Legacy</span>
                </div>
                <p className="text-xs text-neutral-400 font-light leading-relaxed font-sans tracking-wide">
                  Integrity in educational design. Touch any core milestone button to launch details or connect with the digital admission desk immediately.
                </p>
              </div>

              {/* Main statistical display layout */}
              <div className="border border-white/10 bg-black text-left">
                <div className="grid grid-cols-2 divide-x divide-y divide-white/10">

                  {/* Stat 1 */}
                  <div className="flex flex-col items-start p-6 space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-mono">
                      Established Legacy
                    </span>
                    <div className="text-3xl md:text-4xl font-bold text-white font-oswald">
                      <AnimatedCounter end={75} suffix="+" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#dfb15b] font-sans">
                      Years of Excellence
                    </span>
                  </div>

                  {/* Stat 2 */}
                  <div className="flex flex-col items-start p-6 space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-mono">
                      Academic Offering
                    </span>
                    <div className="text-3xl md:text-4xl font-bold text-white font-oswald">
                      <AnimatedCounter end={40} suffix="+" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#dfb15b] font-sans">
                      UG & PG Programs
                    </span>
                  </div>

                  {/* Stat 3 */}
                  <div className="flex flex-col items-start p-6 space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-mono">
                      Career Success
                    </span>
                    <div className="text-3xl md:text-4xl font-bold text-white font-oswald">
                      <AnimatedCounter end={100} suffix="%" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#dfb15b] font-sans">
                      Placement rate
                    </span>
                  </div>

                  {/* Stat 4 */}
                  <div className="flex flex-col items-start p-6 space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-mono">
                      Global Network
                    </span>
                    <div className="text-3xl md:text-4xl font-bold text-white font-oswald">
                      <AnimatedCounter end={5000} suffix="+" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#dfb15b] font-sans">
                      Successful Alumni
                    </span>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 2: CAMPUS & INFRASTRUCTURE VIEW ("Modern Campus") ================= */}
      <section id="modern-campus-section" className="relative z-10 w-full border-b border-white/10 overflow-hidden">
        {/* Parallax Background */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.6] z-0 bg-fixed" style={{ backgroundImage: 'url("/section2.png")' }}></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20 z-0 pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">

          {/* Top split header: places alignment of titles on left and paragraph context on right */}
          <div className="border-b border-white/10 pb-10 mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="flex flex-col text-left space-y-4">
              {/* Geometric Accent Indicator line (Matched styling) */}
              <div className="w-[60px] h-[2px] bg-[#dfb15b]" />

              {/* Display Headings (Oswald display font, color division) */}
              <div className="space-y-1">
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-white">
                  MODERN CAMPUS.
                </h2>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-[#dfb15b]">
                  LIMITLESS POSSIBILITIES.
                </h2>
              </div>
            </div>

            {/* Sub-caption on the right to balance density and space */}
            <div className="max-w-md border-l border-[#dfb15b] pl-6 text-left shrink-0">
              <p className="text-xs sm:text-sm text-neutral-300 font-light tracking-wide leading-relaxed font-sans text-justify">
                At PSG College of Arts &amp; Science, our state-of-the-art infrastructure creates the perfect environment for learning, innovation, and growth. We design with modular intent to spur advanced capabilities.
              </p>
            </div>
          </div>

          {/* Full-width Horizontal Showcase Row of campus stats highlights */}
          <div className="border border-white/10 bg-neutral-950/40 mb-12 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">

              {/* Highlight 1: Acres */}
              <div className="p-6 flex flex-col items-start text-left space-y-4 group hover:bg-white/[0.01] transition-all duration-300">
                <div className="text-[#dfb15b] p-2.5 bg-black border border-white/10 group-hover:border-[#dfb15b]/40 transition-colors duration-300">
                  <Building2 className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">ACRES OF LUSH GREEN</h5>
                  <p className="text-[11px] leading-relaxed text-neutral-400 font-sans font-light">66+ pristine eco-sensitive acres of learning landscape</p>
                </div>
              </div>

              {/* Highlight 2: Smart Classrooms */}
              <div className="p-6 flex flex-col items-start text-left space-y-4 group hover:bg-white/[0.01] transition-all duration-300">
                <div className="text-[#dfb15b] p-2.5 bg-black border border-white/10 group-hover:border-[#dfb15b]/40 transition-colors duration-300">
                  <Laptop className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">MODERN CLASSROOMS &amp; LABS</h5>
                  <p className="text-[11px] leading-relaxed text-neutral-400 font-sans font-light">Equipped with projection frameworks and hardware workspaces</p>
                </div>
              </div>

              {/* Highlight 3: Wi-Fi Coverage */}
              <div className="p-6 flex flex-col items-start text-left space-y-4 group hover:bg-white/[0.01] transition-all duration-300">
                <div className="text-[#dfb15b] p-2.5 bg-black border border-white/10 group-hover:border-[#dfb15b]/40 transition-colors duration-300">
                  <Wifi className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">WI-FI ENABLED CAMPUS</h5>
                  <p className="text-[11px] leading-relaxed text-neutral-400 font-sans font-light">Gigabit pipeline with seamless continuous campus coverage</p>
                </div>
              </div>

              {/* Highlight 4: Safe Secure */}
              <div className="p-6 flex flex-col items-start text-left space-y-4 group hover:bg-white/[0.01] transition-all duration-300">
                <div className="text-[#dfb15b] p-2.5 bg-black border border-white/10 group-hover:border-[#dfb15b]/40 transition-colors duration-300">
                  <Shield className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">SAFE &amp; SECURE CAMPUS</h5>
                  <p className="text-[11px] leading-relaxed text-neutral-400 font-sans font-light">24/7 dedicated support desk and comprehensive network protocols</p>
                </div>
              </div>

            </div>
          </div>

          {/* Swapped Bottom Columns layout: Left contains static design/teaser cards, Right contains Interactive Accordions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* Left Column: Styled Graphic Quote Card & Launcher */}
            <div className="lg:col-span-5 flex flex-col space-y-6">

              {/* Sophisticated design-focused Info Card */}
              <div className="border border-white/15 bg-neutral-950 p-6 md:p-8 space-y-6 text-left">
                <div className="flex items-center space-x-3 pb-4 border-b border-white/10">
                  <div className="text-[#dfb15b] p-1.5 bg-black border border-white/10">
                    <Award className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="text-[10px] text-[#dfb15b] font-bold tracking-[0.2em] font-mono block uppercase animate-pulse">
                    EXPERIENTIAL AMBIENCE
                  </span>
                </div>

                <div className="relative pt-2">
                  <div className="absolute -top-3 -left-2 opacity-5 text-[#dfb15b]">
                    <Quote className="w-16 h-16" />
                  </div>
                  <p className="text-xs sm:text-sm font-serif italic text-neutral-250 leading-relaxed relative z-10 text-justify">
                    “ At PSG College of Arts &amp; Science, infrastructure is not merely buildings—it serves as the physical substrate for collaborative, experiential breakthroughs that prepare students for global leadership. ”
                  </p>
                </div>

                {/* Incremental bullet items with high UI-density */}
                <div className="space-y-4 pt-4 border-t border-white/10 text-left">
                  <div className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#dfb15b] mt-1.5 shrink-0" />
                    <span className="text-xs text-neutral-450 font-sans leading-relaxed">Integrated audio-visual recording setups inside common halls</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#dfb15b] mt-1.5 shrink-0" />
                    <span className="text-xs text-neutral-450 font-sans leading-relaxed">Dedicated high-speed coding bays available 24 hours a day</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#dfb15b] mt-1.5 shrink-0" />
                    <span className="text-xs text-neutral-450 font-sans leading-relaxed">Olympic-standard track and field for premium sports development</span>
                  </div>
                </div>
              </div>

              {/* Quick Admissions Assistant Launcher Card */}
              <div
                className="border border-white/10 p-5 bg-white/[0.01] flex items-center justify-between group cursor-pointer transition-all duration-300 hover:border-white/30"
                onClick={() => { setIsCtaModalOpen(true); setCtaTab('admissions'); }}
              >
                <div className="flex items-center space-x-3 text-left">
                  <CheckCircle2 className="w-4 h-4 text-[#dfb15b]" />
                  <span className="text-[11px] font-semibold text-neutral-300 font-mono tracking-widest uppercase group-hover:text-white transition-colors">
                    Need Admission Advice? Ask AI
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#dfb15b] group-hover:translate-x-1.5 transition-transform" />
              </div>

            </div>

            {/* Right Column: Interactive Campus Features list (was on left, swapped to right for rich rhythm) */}
            <div className="lg:col-span-7 flex flex-col space-y-4 animate-fade-in text-left">
              <span className="text-[10px] text-neutral-500 font-bold tracking-[0.2em] font-mono uppercase pl-1 block">
                SELECT A FOCUS ELEMENT TO EXPLORE
              </span>

              <div className="space-y-4">
                {CAMPUS_FEATURES.map((feat) => {
                  const IconComp = feat.icon;
                  const isSelected = selectedFeature === feat.id;
                  return (
                    <div
                      key={feat.id}
                      onClick={() => setSelectedFeature(isSelected ? null : feat.id)}
                      className={`p-5 border cursor-pointer transition-all duration-300 flex items-start space-x-5 group ${isSelected
                        ? 'border-[#dfb15b] bg-white/[0.02]'
                        : 'border-white/10 bg-transparent hover:border-white/30 hover:bg-white/[0.01]'
                        }`}
                    >
                      <div className={`p-3 border transition-colors ${isSelected ? 'border-[#dfb15b] text-[#dfb15b] bg-black/40' : 'border-white/15 text-neutral-400 group-hover:text-white'
                        }`}>
                        <IconComp className="w-6 h-6 stroke-[1.5]" />
                      </div>
                      <div className="flex-grow space-y-1.5 text-left">
                        <h4 className={`text-xs sm:text-sm font-bold tracking-[0.12em] font-oswald ${isSelected ? 'text-[#dfb15b]' : 'text-neutral-200 group-hover:text-white'
                          }`}>
                          {feat.title}
                        </h4>
                        <p className={`text-xs font-sans font-light leading-relaxed transition-all ${isSelected ? 'text-neutral-300 animate-fade-in' : 'text-neutral-500 group-hover:text-neutral-400'
                          }`}>
                          {feat.description}
                        </p>
                      </div>
                      <div className="pt-1 text-neutral-600 group-hover:text-[#dfb15b]">
                        <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isSelected ? 'rotate-90 text-[#dfb15b]' : ''}`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= SECTION 2B: LEARNING & CHARACTER VIEW ("Learning Today") ================= */}
      <section id="learning-today-section" className="relative z-10 w-full border-b border-white/10 overflow-hidden">
        {/* Parallax Background */}
        <div className="absolute inset-0 bg-cover bg-[center_top_-20px] bg-no-repeat opacity-[0.6] z-0 bg-fixed" style={{ backgroundImage: 'url("/section4.png")' }}></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/50 to-black/95 z-0 pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">

          {/* Full-width elegant Header & Sub-caption to break repetition */}
          <div className="border-b border-white/10 pb-10 mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="flex flex-col text-left space-y-4">
              {/* Geometric Accent Indicator line (Matched styling) */}
              <div className="w-[60px] h-[2px] bg-[#dfb15b]" />

              {/* Display Headings (Oswald display font, color division) */}
              <div className="space-y-1">
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-white">
                  LEARNING TODAY.
                </h2>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-[#dfb15b]">
                  LEADING TOMORROW.
                </h2>
              </div>
            </div>

            {/* Sub-caption next to titles in desktop layout */}
            <div className="max-w-md border-l border-[#dfb15b] pl-6 text-left shrink-0">
              <p className="text-xs sm:text-sm text-neutral-300 font-light tracking-wide leading-relaxed font-sans text-justify">
                At PSG College of Arts &amp; Science, learning goes beyond the classroom. We nurture curious minds, encourage collaboration, and empower students to achieve their highest academic potential.
              </p>
            </div>
          </div>

          {/* Dynamic inverted asymmetric columns to present features differently */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* Left Column (lg:col-span-5): Key Academic Foundations Box first */}
            <div className="lg:col-span-5 flex flex-col space-y-6">

              {/* The Mentorship & holistic box matching the design perfectly */}
              <div className="border border-white/15 bg-neutral-950 p-6 md:p-8 space-y-6">

                <div className="flex items-center space-x-3 pb-4 border-b border-white/10">
                  <div className="text-[#dfb15b] p-1.5 bg-black border border-white/10">
                    <Award className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="text-[10px] text-[#dfb15b] font-bold tracking-[0.2em] font-mono block uppercase">
                    ACADEMIC FOUNDATIONS
                  </span>
                </div>

                <div className="space-y-6">

                  {/* 1. MENTORSHIP */}
                  <div className="flex items-start space-x-4">
                    <div className="text-[#dfb15b] mt-1 shrink-0">
                      <Users className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div className="text-left">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">MENTORSHIP</h5>
                      <p className="text-[11px] text-neutral-400 font-sans font-light mt-0.5 leading-relaxed">
                        Personalized guidance and mentorship to help you grow academically and personally.
                      </p>
                    </div>
                  </div>

                  {/* 2. PRACTICAL APPROACH */}
                  <div className="flex items-start space-x-4">
                    <div className="text-[#dfb15b] mt-1 shrink-0">
                      <BookOpen className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div className="text-left">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">PRACTICAL APPROACH</h5>
                      <p className="text-[11px] text-neutral-400 font-sans font-light mt-0.5 leading-relaxed">
                        Real-world projects and case studies that enhance learning and problem-solving skills.
                      </p>
                    </div>
                  </div>

                  {/* 3. HOLISTIC GROWTH */}
                  <div className="flex items-start space-x-4">
                    <div className="text-[#dfb15b] mt-1 shrink-0">
                      <Brain className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div className="text-left">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">HOLISTIC GROWTH</h5>
                      <p className="text-[11px] text-neutral-400 font-sans font-light mt-0.5 leading-relaxed">
                        Balancing academics, co-curricular activities, and life skills for overall development.
                      </p>
                    </div>
                  </div>

                  {/* 4. SUPPORTIVE COMMUNITY */}
                  <div className="flex items-start space-x-4">
                    <div className="text-[#dfb15b] mt-1 shrink-0">
                      <Handshake className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <div className="text-left">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white font-oswald">SUPPORTIVE COMMUNITY</h5>
                      <p className="text-[11px] text-neutral-400 font-sans font-light mt-0.5 leading-relaxed">
                        A friendly and inclusive environment where students feel valued, motivated, and supported.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Quick action launcher card */}
              <div className="border border-white/10 p-5 bg-white/[0.01] flex items-center justify-between group cursor-pointer" onClick={() => { setIsCtaModalOpen(true); setCtaTab('admissions'); }}>
                <div className="flex items-center space-x-3 text-left">
                  <CheckCircle2 className="w-4 h-4 text-[#dfb15b]" />
                  <span className="text-[11px] font-semibold text-neutral-300 font-mono tracking-widest uppercase group-hover:text-white transition-colors">
                    Explore Learning Paradigms
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#dfb15b] group-hover:translate-x-1.5 transition-transform" />
              </div>

            </div>

            {/* Right Column (lg:col-span-7): High-fidelity 2x2 Bento grid layout of key highlights */}
            <div className="lg:col-span-7 flex flex-col space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    id: "faculty",
                    title: "EXPERIENCED FACULTY",
                    description: "Learn from highly qualified and experienced educators dedicated to your success.",
                    icon: GraduationCap,
                  },
                  {
                    id: "interactive",
                    title: "INTERACTIVE LEARNING",
                    description: "Engaging classrooms, discussions, and practical sessions for deeper understanding.",
                    icon: Laptop,
                  },
                  {
                    id: "engagement",
                    title: "STUDENT ENGAGEMENT",
                    description: "Active participation, group activities, and knowledge sharing to build confidence and skills.",
                    icon: Users,
                  },
                  {
                    id: "skills",
                    title: "SKILL DEVELOPMENT",
                    description: "Industry-relevant training, workshops, and programs that shape future-ready professionals.",
                    icon: Target,
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.id} className="p-6 border border-white/10 bg-neutral-950/40 hover:border-[#dfb15b]/60 hover:bg-white/[0.01] transition-all duration-300 flex flex-col items-start space-y-4 text-left group">
                      <div className="p-3 border border-white/15 text-[#dfb15b] bg-black group-hover:border-[#dfb15b]/80 transition-all duration-300">
                        <Icon className="w-6 h-6 stroke-[1.5]" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs sm:text-sm font-bold tracking-[0.12em] font-oswald text-white uppercase">
                          {item.title}
                        </h4>
                        <p className="text-xs font-sans font-light leading-relaxed text-neutral-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* High-fidelity Quote & Dynamic Value footer strip specifically for LEARNING today section */}
          <div className="mt-14 border border-white/10 grid grid-cols-1 lg:grid-cols-12 items-stretch select-none">

            {/* Quote part in Gold */}
            <div className="lg:col-span-5 bg-[#dfb15b] text-black p-6 flex flex-col justify-center text-left relative overflow-hidden">
              <div className="absolute top-2 right-2 opacity-10">
                <Quote className="w-16 h-16" />
              </div>
              <p className="text-xs md:text-sm font-serif italic font-medium leading-relaxed tracking-wide text-neutral-950">
                “ Education is not just about gaining knowledge, it's about building character, confidence, and a better future. ”
              </p>
            </div>

            {/* 4 horizontal tags in clean white / light-gray background with dark icons to match the design style perfectly */}
            <div className="lg:col-span-7 bg-[#f8f9fa] text-black grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-neutral-200">

              {/* Tag 1 */}
              <div className="p-4 flex flex-col justify-center items-center text-center space-y-2">
                <Users className="w-5 h-5 text-neutral-800" />
                <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-wider">ACTIVE PARTICIPATION</span>
              </div>

              {/* Tag 2 */}
              <div className="p-4 flex flex-col justify-center items-center text-center space-y-2">
                <Brain className="w-5 h-5 text-neutral-800" />
                <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-wider">CRITICAL THINKING</span>
              </div>

              {/* Tag 3 */}
              <div className="p-4 flex flex-col justify-center items-center text-center space-y-2">
                <Users className="w-5 h-5 text-neutral-800" />
                <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-wider">TEAMWORK &amp; COLLAB</span>
              </div>

              {/* Tag 4 */}
              <div className="p-4 flex flex-col justify-center items-center text-center space-y-2">
                <Flag className="w-5 h-5 text-neutral-800" />
                <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-wider">LEADERSHIP FOCUS</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= SECTION 3: CORE VALUES HORIZONTAL BAR & QUOTE ================= */}
      <section id="values-bar-section" className="relative z-10 w-full border-t border-b border-white/10 bg-black py-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-stretch border-l border-r border-white/10">

          {/* Value 1: Innovation */}
          <div className="md:col-span-1 lg:col-span-2 p-6 md:p-8 flex items-start space-x-4 text-left border-b md:border-b lg:border-b-0 border-r-0 md:border-r lg:border-r border-white/10">
            <div className="text-[#dfb15b] mt-1 shrink-0">
              <Lightbulb className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1">
              <h5 className="text-[11px] font-bold tracking-[0.15em] font-oswald text-white uppercase">INNOVATION</h5>
              <p className="text-[11px] text-neutral-400 font-light font-sans leading-relaxed">Driving research concepts into sustainable industrial applications.</p>
            </div>
          </div>

          {/* Value 2: Collaboration */}
          <div className="md:col-span-1 lg:col-span-2 p-6 md:p-8 flex items-start space-x-4 text-left border-b md:border-b lg:border-b-0 border-r-0 md:border-r-0 lg:border-r border-white/10">
            <div className="text-[#dfb15b] mt-1 shrink-0">
              <Users className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1">
              <h5 className="text-[11px] font-bold tracking-[0.15em] font-oswald text-white uppercase">COLLABORATION</h5>
              <p className="text-[11px] text-neutral-400 font-light font-sans leading-relaxed">Cultivating an supportive, unified network of scholars.</p>
            </div>
          </div>

          {/* Value 3: Excellence */}
          <div className="md:col-span-1 lg:col-span-2 p-6 md:p-8 flex items-start space-x-4 text-left border-b md:border-b lg:border-b-0 border-r-0 md:border-r lg:border-r border-white/10">
            <div className="text-[#dfb15b] mt-1 shrink-0">
              <BookText className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1">
              <h5 className="text-[11px] font-bold tracking-[0.15em] font-oswald text-white uppercase">EXCELLENCE</h5>
              <p className="text-[11px] text-neutral-400 font-light font-sans leading-relaxed">Unflinching standards of professional, academic achievement.</p>
            </div>
          </div>

          {/* Value 4: Opportunity */}
          <div className="md:col-span-1 lg:col-span-2 p-6 md:p-8 flex items-start space-x-4 text-left border-b md:border-b lg:border-b-0 border-r-0 md:border-r-0 lg:border-r border-white/10">
            <div className="text-[#dfb15b] mt-1 shrink-0">
              <Target className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1">
              <h5 className="text-[11px] font-bold tracking-[0.15em] font-oswald text-white uppercase">OPPORTUNITY</h5>
              <p className="text-[11px] text-neutral-400 font-light font-sans leading-relaxed">Expanding student paths with premium international links.</p>
            </div>
          </div>

          {/* Value 5: Quote Card (Highlighted gold container styled with black text) */}
          <div className="md:col-span-2 lg:col-span-4 bg-[#dfb15b] text-black p-6 md:p-8 flex flex-col justify-center text-left relative overflow-hidden select-none">
            <div className="absolute top-2 right-2 opacity-10">
              <Quote className="w-16 h-16" />
            </div>
            <p className="text-xs md:text-[11px] font-serif italic font-medium leading-relaxed tracking-wide text-neutral-950">
              “ A place where infrastructure inspires, learning thrives, and futures are built. ”
            </p>
          </div>

        </div>
      </section>

      {/* ================= SECTION 4: SCHOOL OF COMMERCE & CAREER SUCCESS ================= */}
      <section id="commerce-excellence-section" className="relative z-10 w-full overflow-hidden border-t border-b border-white/10">
        {/* Parallax Background */}
        <div className="absolute inset-0 bg-cover bg-[center_top_-50px] bg-no-repeat opacity-[0.65] z-0 bg-fixed" style={{ backgroundImage: 'url("/section3.png")' }}></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30 z-0 pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-12 text-left">

          {/* Top branding bar directly recreated from the screenshot */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end pb-8 border-b border-white/10 gap-6">

            {/* Right side badge: Golden outline badge matching screenshot badge */}
            <div className="flex items-center space-x-3 bg-neutral-950 border border-white/15 px-4 py-2.5 max-w-fit select-none">
              <Trophy className="w-4 h-4 text-[#dfb15b] animate-pulse shrink-0" />
              <div className="text-left font-mono text-[9px] tracking-[0.16em]">
                <span className="text-[#dfb15b] font-bold block">EXCELLENCE IN</span>
                <span className="text-neutral-300">COMMERCE EDUCATION SINCE 1947</span>
              </div>
            </div>

          </div>

          {/* Hero text headers - Oswald bold caps layout (plane black background, no visual canvas clutter, same font and colour) */}
          <div className="space-y-1">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-white">
              ACADEMIC EXCELLENCE.
            </h2>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-tight uppercase leading-[0.9] select-none font-oswald text-[#dfb15b]">
              CAREER SUCCESS.
            </h2>
          </div>

          {/* Golden Divider with graduation cap in middle */}
          <div className="relative flex items-center justify-start w-full py-1">
            <div className="w-[60px] h-[2px] bg-[#dfb15b]" />
            <div className="mx-3 text-[#dfb15b] p-1.5 bg-neutral-950 border border-white/10">
              <GraduationCap className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="w-1/2 h-[1px] bg-white/10" />
          </div>

          {/* Main Description */}
          <div className="max-w-2xl border-l border-[#dfb15b] pl-6 text-left">
            <p className="text-xs sm:text-sm text-neutral-300 font-light tracking-wide leading-relaxed font-sans text-justify">
              At PSG School of Commerce, we deliver industry-relevant education that empowers students to excel in a dynamic global economy. Our commitment is rooted in practical rigour, research-centered thinking, and global pathways.
            </p>
          </div>

          {/* The Distinctly Structured Interactive Grid (Asymmetric Dashboard Layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start pt-4">

            {/* LEFT AREA (lg:col-span-5): Vertical list of 5 pillars matching the screenshot */}
            <div className="lg:col-span-5 space-y-3.5">
              <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-neutral-500 font-bold block mb-2 pl-1 select-none">
                Commerce School Pillars (Select to Explore Curriculum)
              </span>

              <div className="space-y-3">
                {[
                  {
                    id: "curriculum",
                    title: "INDUSTRY-ORIENTED CURRICULUM",
                    desc: "Programs designed to meet industry needs and future challenges.",
                    details: "Includes real-time corporate-led specialized syllabus modules, financial accounting standards, fintech courses, and audit systems aligned directly with global Chartered Accountant (CA) foundations.",
                    icon: BookOpen
                  },
                  {
                    id: "faculty",
                    title: "QUALIFIED & EXPERIENCED FACULTY",
                    desc: "Learn from expert faculty committed to academic excellence and mentoring.",
                    details: "Taught by senior PhD advisors and active corporate consultants who focus heavily on case analysis methods and specialized financial market models.",
                    icon: Users
                  },
                  {
                    id: "programs",
                    title: "COMMERCE PROGRAMS",
                    desc: "Diverse undergraduate and postgraduate programs that build strong foundations.",
                    details: "Comprehensive majors spanning B.Com, B.Com PA, Banking & Insurance, Fintech Systems, and advanced doctoral finance curricula.",
                    icon: TrendingUp
                  },
                  {
                    id: "development",
                    title: "CAREER & PROFESSIONAL DEVELOPMENT",
                    desc: "Training, workshops, and guidance for placements and higher studies.",
                    details: "Pre-placement resume workshops, strategic presentation masterclasses, Mock Trading Floor scenarios, and continuous pre-screening benchmarks.",
                    icon: Briefcase
                  },
                  {
                    id: "innovation",
                    title: "RESEARCH & INNOVATION",
                    desc: "Encouraging analytical thinking, research aptitude, and innovative solutions.",
                    details: "Active Student Trade Labs, specialized venture capital incubation cells, and periodic commerce research publications overseen by academic faculties.",
                    icon: Lightbulb
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeCommercePillar === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveCommercePillar(item.id)}
                      className={`w-full text-left p-4 border transition-all duration-300 flex items-start space-x-4 cursor-pointer outline-none group ${isActive
                        ? 'bg-neutral-950 border-[#dfb15b] shadow-xl'
                        : 'bg-[#0a0a0a] border-white/5 hover:border-white/20 hover:bg-neutral-950/40'
                        }`}
                    >
                      <div className={`p-2 border transition-colors ${isActive ? 'border-[#dfb15b] text-[#dfb15b] bg-black' : 'border-white/10 text-neutral-400 group-hover:text-white'
                        }`}>
                        <Icon className="w-5 h-5 stroke-[1.5]" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <h4 className="text-[11px] sm:text-xs font-bold tracking-[0.12em] font-oswald text-white uppercase flex items-center justify-between">
                          <span>{item.title}</span>
                          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'rotate-90 text-[#dfb15b]' : 'text-neutral-600'}`} />
                        </h4>
                        <p className="text-[11px] font-sans font-light leading-relaxed text-neutral-450">
                          {item.desc}
                        </p>

                        {isActive && (
                          <div className="pt-3 border-t border-white/10 mt-3 animate-fade-in text-[11px] text-neutral-400 font-sans tracking-wide leading-relaxed text-justify">
                            <span className="text-[9px] text-[#dfb15b] font-bold block mb-1 uppercase font-mono tracking-wider">Academic Focus:</span>
                            {item.details}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT AREA (lg:col-span-7): The Interactive Placement Stats Showcase */}
            <div className="lg:col-span-7 flex flex-col space-y-6">

              <div className="border border-white/15 bg-neutral-950 p-6 md:p-8 space-y-6 text-left">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="text-[#dfb15b] p-1.5 bg-black border border-white/10">
                      <Award className="w-4 h-4 stroke-[1.5]" />
                    </div>
                    <span className="text-[10px] text-[#dfb15b] font-bold tracking-[0.2em] font-mono block uppercase">
                      CAREER STATS &amp; ALUMNI SUCCESS
                    </span>
                  </div>
                  <span className="hidden sm:inline-block text-[9px] font-mono text-neutral-500">CLICK CARD TO DETECT INSIGHTS</span>
                </div>

                {/* 2x2 Interactive Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      id: "alumni",
                      metric: "5000+",
                      label: "SUCCESSFUL ALUMNI",
                      desc: "Elite commerce directory of global professionals",
                      detailContent: {
                        metricTag: "Global Network",
                        info: "Our commerce alumni hold executive and senior financial directorship roles inside Fortune 500 corporations across the UK, USA, Singapore, and Europe. Regular mentorship boards connect students directly with industry stalwarts.",
                        bullets: [
                          "Annual Alumni Mentorship summits in major capitals",
                          "Pre-placement referral program with major firms",
                          "Endowed scholar funding supported entirely by commerce alumni"
                        ]
                      }
                    },
                    {
                      id: "placements",
                      metric: "100%",
                      label: "PLACEMENT ASSISTANCE",
                      desc: "Consistently securing direct recruitment pipelines",
                      detailContent: {
                        metricTag: "Secured Careers",
                        info: "A rigorous track record of direct corporate recruitment pipelines. From technical analysts to corporate bankers, students are vetted and readied for instantaneous workspace productivity.",
                        bullets: [
                          "Top Recruiters: Goldman Sachs, Deloitte, EY, PwC",
                          "Comprehensive mock interview pre-screening loops",
                          "Dedicated placement cell support for 365 days a year"
                        ]
                      }
                    },
                    {
                      id: "connections",
                      metric: "STRONG",
                      label: "INDUSTRY CONNECTIONS",
                      desc: "Collaborative residency with top tier financial firms",
                      detailContent: {
                        metricTag: "Corporate Linkages",
                        info: "We maintain deep institutional linkages with major chambers of commerce, industrial research units, and certification boards (like ICAI) to offer dynamic certified training paths.",
                        bullets: [
                          "Integrated corporate residencies for professional exposure",
                          "Guest lecture masterclasses by active CFOs",
                          "Specialized mock trading labs supported by financial firms"
                        ]
                      }
                    },
                    {
                      id: "development",
                      metric: "HOLISTIC",
                      label: "STUDENT DEVELOPMENT",
                      desc: "Complete, balanced educational enrichment",
                      detailContent: {
                        metricTag: "Beyond Academics",
                        info: "We emphasize balancing absolute study rigour with co-curricular business festival organization, nationwide case competitions, and continuous leadership training modules.",
                        bullets: [
                          "Organizers of the Annual PSG Business Leadership Guild",
                          "Elite corporate social responsibility programs of PSG Charities",
                          "Peer-led global research councils and finance communities"
                        ]
                      }
                    }
                  ].map((stat) => {
                    const isSelected = activeCommerceStat === stat.id;
                    return (
                      <button
                        key={stat.id}
                        onClick={() => setActiveCommerceStat(stat.id)}
                        className={`p-5 border transition-all duration-300 text-left cursor-pointer outline-none flex flex-col justify-between h-[130px] ${isSelected
                          ? 'bg-black border-[#dfb15b] shadow-lg ring-1 ring-[#dfb15b]/20'
                          : 'bg-neutral-900/30 border-white/5 hover:border-white/15'
                          }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className={`text-xl font-oswald font-extrabold tracking-tight ${isSelected ? 'text-[#dfb15b]' : 'text-white'}`}>
                            {stat.metric}
                          </span>
                          <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#dfb15b] animate-ping' : 'bg-transparent'}`} />
                        </div>
                        <div className="space-y-1">
                          <h5 className="text-[10px] sm:text-[11px] font-bold font-oswald text-white tracking-widest uppercase">
                            {stat.label}
                          </h5>
                          <p className="text-[9px] text-neutral-500 font-sans tracking-wide leading-tight">
                            {stat.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Stats detail card display beneath the grid */}
                {(() => {
                  const currentStat = [
                    {
                      id: "alumni",
                      metric: "5000+",
                      label: "SUCCESSFUL ALUMNI",
                      detailContent: {
                        metricTag: "Global Network",
                        info: "Our commerce alumni hold executive and senior financial directorship roles inside Fortune 500 corporations across the UK, USA, Singapore, and Europe. Regular mentorship boards connect students directly with industry stalwarts.",
                        bullets: [
                          "Annual Alumni Mentorship summits in major capitals",
                          "Pre-placement referral program with major firms",
                          "Endowed scholar funding supported entirely by commerce alumni"
                        ]
                      }
                    },
                    {
                      id: "placements",
                      metric: "100%",
                      label: "PLACEMENT ASSISTANCE",
                      detailContent: {
                        metricTag: "Secured Careers",
                        info: "A rigorous track record of direct corporate recruitment pipelines. From technical analysts to corporate bankers, students are vetted and readied for instantaneous workspace productivity.",
                        bullets: [
                          "Top Recruiters: Goldman Sachs, Deloitte, EY, PwC",
                          "Comprehensive mock interview pre-screening loops",
                          "Dedicated placement cell support for 365 days a year"
                        ]
                      }
                    },
                    {
                      id: "connections",
                      metric: "STRONG",
                      label: "INDUSTRY CONNECTIONS",
                      detailContent: {
                        metricTag: "Corporate Linkages",
                        info: "We maintain deep institutional linkages with major chambers of commerce, industrial research units, and certification boards (like ICAI) to offer dynamic certified training paths.",
                        bullets: [
                          "Integrated corporate residencies for professional exposure",
                          "Guest lecture masterclasses by active CFOs",
                          "Specialized mock trading labs supported by financial firms"
                        ]
                      }
                    },
                    {
                      id: "development",
                      metric: "HOLISTIC",
                      label: "STUDENT DEVELOPMENT",
                      detailContent: {
                        metricTag: "Beyond Academics",
                        info: "Our curriculum emphasizes balancing absolute study rigour with co-curricular business festival organization, nationwide case competitions, and continuous leadership training modules.",
                        bullets: [
                          "Organizers of the Annual PSG Business Leadership Guild",
                          "Elite corporate social responsibility programs of PSG Charities",
                          "Peer-led global research councils and finance communities"
                        ]
                      }
                    }
                  ].find(s => s.id === activeCommerceStat);

                  if (!currentStat) return null;

                  return (
                    <div className="p-5 bg-black/80 border border-white/10 space-y-4 animate-fade-in text-left">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] bg-[#dfb15b] text-black px-2 py-0.5 font-bold font-mono uppercase tracking-widest leading-none">
                          {currentStat.detailContent.metricTag}
                        </span>
                        <h4 className="text-xs font-bold text-white tracking-widest font-oswald uppercase">
                          {currentStat.label} METRIC OVERVIEW
                        </h4>
                      </div>

                      <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light text-justify">
                        {currentStat.detailContent.info}
                      </p>

                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <span className="text-[10px] text-neutral-450 uppercase font-mono tracking-wider font-bold block">Key Milestones:</span>
                        <div className="grid grid-cols-1 gap-2">
                          {currentStat.detailContent.bullets.map((bullet, idx) => (
                            <div key={idx} className="flex items-start space-x-2.5 text-xs text-neutral-400">
                              <CheckCircle2 className="w-4 h-4 text-[#dfb15b] shrink-0 mt-0.5 stroke-[1.5]" />
                              <span className="leading-relaxed text-[11px] font-sans font-light">{bullet}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}

              </div>

            </div>

          </div>

          {/* Majestic Full-width horizontal quote block directly on the background */}
          <div className="mt-10 border border-white/15 bg-neutral-950 p-6 flex flex-col justify-center text-center relative overflow-hidden select-none">
            <div className="absolute top-2 right-2 opacity-10">
              <Quote className="w-16 h-16 text-[#dfb15b]" />
            </div>
            <p className="text-sm md:text-base font-serif italic font-medium leading-relaxed tracking-wide text-[#dfb15b]">
              “ Empowering minds. Enriching futures. Building tomorrow’s business leaders. ”
            </p>
          </div>

          {/* High-fidelity 4 horizontal tags in clean pure white/light-gray background with dark icons to match the design style perfectly */}
          <div className="bg-[#f8f9fa] text-black grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-neutral-200 mt-6 select-none shadow-xl border border-neutral-300">

            {/* Tag 1 */}
            <div className="p-5 flex flex-col justify-center items-center text-center space-y-2 hover:bg-neutral-100 transition-colors duration-300">
              <BookOpen className="w-5 h-5 text-neutral-800" />
              <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-[0.16em]">QUALITY EDUCATION</span>
            </div>

            {/* Tag 2 */}
            <div className="p-5 flex flex-col justify-center items-center text-center space-y-2 hover:bg-neutral-100 transition-colors duration-300">
              <Compass className="w-5 h-5 text-neutral-800" />
              <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-[0.16em]">FOCUS ON EXCELLENCE</span>
            </div>

            {/* Tag 3 */}
            <div className="p-5 flex flex-col justify-center items-center text-center space-y-2 hover:bg-neutral-100 transition-colors duration-300">
              <Trophy className="w-5 h-5 text-neutral-800" />
              <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-[0.16em]">STUDENT SUCCESS</span>
            </div>

            {/* Tag 4 */}
            <div className="p-5 flex flex-col justify-center items-center text-center space-y-2 hover:bg-neutral-100 transition-colors duration-300">
              <Heart className="w-5 h-5 text-neutral-800" />
              <span className="text-[10px] font-bold font-oswald text-neutral-900 tracking-[0.16em]">VALUES FOR LIFE</span>
            </div>

          </div>

        </div>
      </section>

      {/* Global Slogan Footer Bar (White Strip) */}
      <footer className="relative z-10 w-full bg-white text-black py-5 select-none border-t border-neutral-300">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-12 gap-y-1 text-center font-oswald font-semibold tracking-[0.25em] text-xs sm:text-sm md:text-base text-black uppercase">
            <span>QUALITY EDUCATION</span>
            <span className="text-[#dfb15b] text-base font-bold">•</span>
            <span>STRONG VALUES</span>
            <span className="text-[#dfb15b] text-base font-bold">•</span>
            <span>BRIGHT FUTURES</span>
          </div>
        </div>
      </footer>

      {/* ================= MODAL: Pillar Highlight Details (Sharp Geometry) ================= */}
      {activePillar && (() => {
        const pillar = PILLARS.find(p => p.id === activePillar);
        if (!pillar) return null;
        const IconComponent = pillar.icon;

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in">
            <div className="relative w-full max-w-lg bg-black border border-white/15 overflow-hidden shadow-2xl">

              {/* Modal Top Accent line */}
              <div className="h-1 w-full bg-[#dfb15b]" />

              {/* Close Button */}
              <button
                onClick={() => setActivePillar(null)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 md:p-8 space-y-6">

                {/* Header detail */}
                <div className="flex items-center space-x-3">
                  <div className="text-[#dfb15b] p-2 bg-neutral-950 border border-white/10">
                    <IconComponent className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-[0.15em] font-mono block">Pillar of Achievement</span>
                    <h3 className="text-base md:text-lg font-bold font-oswald tracking-widest text-white uppercase">{pillar.title}</h3>
                  </div>
                </div>

                {/* Subtext and stats summary */}
                <div className="bg-white/[0.02] p-3 border border-white/10 text-left">
                  <span className="text-[9px] text-[#dfb15b] font-bold uppercase tracking-[0.2em] block mb-1">Key Indicator</span>
                  <span className="text-xs font-semibold tracking-wider text-neutral-200 uppercase">{pillar.stats}</span>
                </div>

                {/* Detailed Narrative */}
                <div className="space-y-4">
                  <p className="text-xs text-neutral-300 leading-relaxed font-light text-justify tracking-wide font-sans">
                    {pillar.detailedDesc}
                  </p>

                  <div className="space-y-2.5 pt-2 text-left">
                    <span className="text-[10px] font-bold text-neutral-400 font-sans tracking-[0.1em] uppercase block">Core Milestones:</span>
                    <ul className="space-y-2">
                      {pillar.features.map((feature, i) => (
                        <li key={i} className="flex items-start space-x-3.5 text-xs text-neutral-400">
                          <CheckCircle2 className="w-4 h-4 text-[#dfb15b] shrink-0 mt-0.5 stroke-[1.5]" />
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Close action */}
                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setActivePillar(null)}
                    className="px-6 py-2.5 bg-neutral-950 hover:bg-neutral-900 text-neutral-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors border border-white/15"
                  >
                    Close Pillar Panel
                  </button>
                </div>

              </div>
            </div>
          </div>
        );
      })()}

      {/* ================= MODAL: General Exploration & Smart Admissions Setup (Sharp Geometry) ================= */}
      {isCtaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-black border border-white/15 overflow-hidden shadow-2xl">

            {/* Gold Accent Line */}
            <div className="h-1 w-full bg-[#dfb15b]" />

            {/* Close Button */}
            <button
              onClick={() => setIsCtaModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Body */}
            <div className="p-6 md:p-8 flex flex-col h-[85vh] max-h-[600px] justify-between text-left">
              <div>

                {/* Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <ShieldCheck className="w-6 h-6 text-[#dfb15b] stroke-[1.5]" />
                  <div>
                    <h3 className="text-lg font-bold font-oswald tracking-widest text-white uppercase">PSG CAMPUS COMPANION</h3>
                    <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase">Interactive Admissions Guidance Desk</p>
                  </div>
                </div>

                {/* Tabs selection */}
                <div className="flex border-b border-white/10 pb-px mb-6">
                  <button
                    onClick={() => setCtaTab('overview')}
                    className={`pb-3 pr-4 text-xs font-semibold tracking-[0.15em] uppercase transition-colors relative ${ctaTab === 'overview' ? 'text-[#dfb15b]' : 'text-neutral-500 hover:text-neutral-300'}`}
                  >
                    <span>Overview</span>
                    {ctaTab === 'overview' && <div className="absolute bottom-0 left-0 right-4 h-0.5 bg-[#dfb15b]" />}
                  </button>
                  <button
                    onClick={() => setCtaTab('departments')}
                    className={`pb-3 px-4 text-xs font-semibold tracking-[0.15em] uppercase transition-colors relative ${ctaTab === 'departments' ? 'text-[#dfb15b]' : 'text-neutral-500 hover:text-neutral-300'}`}
                  >
                    <span>Departments</span>
                    {ctaTab === 'departments' && <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#dfb15b]" />}
                  </button>
                  <button
                    onClick={() => setCtaTab('admissions')}
                    className={`pb-3 px-4 text-xs font-semibold tracking-[0.15em] uppercase transition-colors relative ${ctaTab === 'admissions' ? 'text-[#dfb15b]' : 'text-neutral-500 hover:text-neutral-300'}`}
                  >
                    <span>Ask Registrar (AI)</span>
                    {ctaTab === 'admissions' && <div className="absolute bottom-0 left-4 right-0 h-0.5 bg-[#dfb15b]" />}
                  </button>
                </div>

                {/* Tab content wrapper */}
                <div className="overflow-y-auto max-h-[300px] pr-2 space-y-4">
                  {ctaTab === 'overview' && (
                    <div className="space-y-4 text-xs leading-relaxed text-neutral-300 font-sans tracking-wide">
                      <p>
                        Since its foundation in 1947, <strong>PSG College of Arts & Science</strong> has provided elite education in diverse fields. It was established under the PSG & Sons Charities Trust to build professional knowledge resources.
                      </p>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="p-3 bg-white/[0.01] border border-white/10">
                          <span className="font-bold text-[#dfb15b] block mb-1 uppercase tracking-[0.2em] text-[9px] font-mono">Affiliation</span>
                          Bharathiar University (Autonomous Grade A++)
                        </div>
                        <div className="p-3 bg-white/[0.01] border border-white/10">
                          <span className="font-bold text-[#dfb15b] block mb-1 uppercase tracking-[0.2em] text-[9px] font-mono">Campus Area</span>
                          66+ Lush Green Tech-Enabled Acres
                        </div>
                      </div>
                    </div>
                  )}

                  {ctaTab === 'departments' && (
                    <div className="space-y-3">
                      <p className="text-xs text-neutral-400 font-sans tracking-wide">Our college features 3 major research divisions:</p>
                      <div className="space-y-2">
                        <div className="p-2.5 bg-white/[0.02] border border-white/10 flex justify-between items-center text-xs">
                          <span className="font-medium text-white">School of Sciences</span>
                          <span className="text-[10px] px-2 py-0.5 bg-neutral-900 border border-white/10 text-neutral-300 rounded-none font-mono">18 Majors</span>
                        </div>
                        <div className="p-2.5 bg-white/[0.02] border border-white/10 flex justify-between items-center text-xs">
                          <span className="font-medium text-white">School of Humanities & Social Sciences</span>
                          <span className="text-[10px] px-2 py-0.5 bg-neutral-900 border border-white/10 text-neutral-300 rounded-none font-mono">12 Majors</span>
                        </div>
                        <div className="p-2.5 bg-white/[0.02] border border-white/10 flex justify-between items-center text-xs">
                          <span className="font-medium text-white">School of Commerce & Business Studies</span>
                          <span className="text-[10px] px-2 py-0.5 bg-neutral-900 border border-white/10 text-neutral-300 rounded-none font-mono">14 Majors</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {ctaTab === 'admissions' && (
                    <div className="space-y-4">
                      <p className="text-xs text-neutral-400 font-light font-sans tracking-wide">
                        Type in questions about <strong>fees</strong>, <strong>admissions process</strong>, or <strong>placements</strong>. Get direct counseling metrics below:
                      </p>

                      {/* Chat log */}
                      <div className="space-y-3 max-h-[160px] overflow-y-auto pr-2">
                        {faqAnswers.length === 0 ? (
                          <div className="p-3 bg-white/[0.01] border border-white/10 text-center text-neutral-500 text-xs font-mono">
                            Ask a question below to start chatting with admissions...
                          </div>
                        ) : (
                          faqAnswers.map((item, idx) => (
                            <div key={idx} className="space-y-1">
                              <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider font-mono">You asked:</p>
                              <p className="text-xs text-white bg-white/[0.02] border border-white/10 p-2.5">{item.question}</p>
                              <p className="text-[9px] font-bold text-[#dfb15b] uppercase tracking-wider font-mono pt-1">Admissions Assistant:</p>
                              <p className="text-xs text-neutral-300 pl-3.5 border-l border-[#dfb15b] py-0.5">{item.answer}</p>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Input form */}
                      <form onSubmit={handleQuerySubmit} className="flex space-x-2 pt-2">
                        <input
                          type="text"
                          value={userQuery}
                          onChange={(e) => setUserQuery(e.target.value)}
                          placeholder="e.g., How do I apply?"
                          className="flex-grow px-3.5 py-2.5 bg-neutral-950 border border-white/15 text-xs focus:outline-none focus:border-[#dfb15b] transition-colors text-white"
                        />
                        <button
                          type="submit"
                          className="px-5 py-2.5 bg-[#dfb15b] hover:bg-[#ecc371] text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Submit
                        </button>
                      </form>

                    </div>
                  )}
                </div>

              </div>

              {/* Close landmark */}
              <div className="pt-4 mt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setIsCtaModalOpen(false)}
                  className="px-6 py-2.5 bg-[#dfb15b] text-black text-xs font-semibold uppercase tracking-widest hover:bg-[#ecc371] transition-colors cursor-pointer"
                >
                  Exit Explorer
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
