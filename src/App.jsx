import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ShurikenIcon from './assets/shuriken-menu-icon.png.png';
import { 
  Target, 
  PieChart, 
  Megaphone, 
  Filter, 
  Zap, 
  Calendar, 
  ChevronRight, 
  ChevronLeft,
  Video,
  Users,
  TrendingUp,
  MapPin,
  PhoneCall,
  Share2,
  CheckCircle,
  Gamepad2,
  Laptop,
  Cloud,
  Bot,
  Presentation as PresentationIcon,
  Maximize,
  Minimize
} from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [expandedAccordion, setExpandedAccordion] = useState(1);
  const containerRef = useRef(null);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      if (containerRef.current) {
        containerRef.current.requestFullscreen().catch(err => {
          console.error(`Error attempting to enable full-screen mode: ${err.message}`);
        });
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullScreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullScreenChange);
  }, []);


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.2 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.4 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const slides = [
    {
      id: 1,
      title: "কৌশলগত মার্কেটিং প্ল্যান ২০২৬",
      subtitle: "ইমপো এঞ্জেলস স্কুল এন্ড কলেজে ভর্তি বৃদ্ধির জন্য ২-ধাপ বিশিষ্ট বিশ্লেষণমূলক কার্যপ্রণালী",
      icon: <TrendingUp className="w-16 h-16 text-blue-400 mb-6" />,
      content: (
        <motion.div className="flex flex-col md:flex-row items-center gap-12 mt-8 text-left" variants={itemVariants}>
          <div className="flex-1 space-y-8">
            <div>
              <p className="text-xl text-slate-300 font-light leading-relaxed">
                আমাদের লক্ষ্য হলো ইমপো এঞ্জেলস স্কুল এন্ড কলেজের জন্য একটি সুনির্দিষ্ট এবং অত্যন্ত কার্যকর ডিজিটাল মার্কেটিং ইকোসিস্টেম তৈরি করা। যেখানে ন্যূনতম খরচে সর্বোচ্চ সংখ্যক সঠিক শিক্ষার্থী ভর্তি নিশ্চিত করা যায়।
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full">
              <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800/50 p-4 md:p-6 rounded-2xl border border-slate-700 w-full backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Target className="w-10 h-10 text-emerald-400 mb-4" />
                <h3 className="text-4xl font-bold text-white mb-2">২০০-৩০০</h3>
                <p className="text-slate-400 font-medium">ভর্তির লক্ষ্যমাত্রা (শিক্ষার্থী)</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800/50 p-4 md:p-6 rounded-2xl border border-slate-700 w-full backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <PieChart className="w-10 h-10 text-blue-400 mb-4" />
                <h3 className="text-3xl font-bold text-white mb-2">সর্বোচ্চ ROI</h3>
                <p className="text-slate-400 font-medium">নির্ধারিত মার্কেটিং বাজেট</p>
              </motion.div>
            </div>
          </div>
          <div className="flex-1">
            <img src="/images/slide1.png" alt="Marketing Strategy" className="w-full max-w-md mx-auto rounded-2xl shadow-[0_0_50px_rgba(52,211,153,0.15)] border border-slate-700/50 object-cover" />
          </div>
        </motion.div>
      )
    },
    {
      id: 2,
      title: "বাজেট বরাদ্দ বিশ্লেষণ",
      subtitle: "তহবিলের সঠিক বন্টন এবং সর্বোচ্চ আরওআই (ROI) নিশ্চিতকরণ",
      icon: <PieChart className="w-12 h-12 text-indigo-400 mb-4" />,
      content: (
        <motion.div variants={itemVariants} className="mt-8">
          <div className="mb-8 flex justify-center">
             <img src="/images/slide2.png" alt="Budget Allocation" className="w-full max-w-3xl h-48 object-cover rounded-xl shadow-lg border border-slate-700/50 opacity-90" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto">
            {/* Item 1 */}
            <motion.div 
              whileHover={{ y: -5 }} 
              onClick={() => setSelectedCard({
                title: "ভিডিও প্রোডাকশন (২৫%)",
                icon: <Video className="w-16 h-16 text-emerald-400 mb-6 mx-auto" />,
                details: (
                  <div className="text-left space-y-6">
                    <ul className="text-slate-200 space-y-4 text-base">
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0"/> ৩-৫টি প্রফেশনাল মানের ভিডিও</li>
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0"/> কলেজের আধুনিক অবকাঠামো প্রদর্শন</li>
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0"/> অভিজ্ঞ শিক্ষকদের সাথে সাক্ষাৎকার</li>
                    </ul>
                    <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-700">
                      <p className="text-sm text-slate-300 leading-relaxed">
                        <span className="text-blue-400 font-bold block mb-2 text-lg">গভীর বিশ্লেষণ:</span>
                        উন্নত মানের ভিজ্যুয়াল কনটেন্ট শিক্ষার্থীদের মনে কলেজের প্রিমিয়াম ভাবমূর্তি তৈরি করে, যা প্রাথমিক আকর্ষণের জন্য সবচেয়ে জরুরি।
                      </p>
                    </div>
                  </div>
                )
              })}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl relative overflow-hidden group cursor-pointer hover:border-emerald-500/50 transition-all flex flex-col items-center justify-center text-center min-h-[220px]"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Video className="w-32 h-32" />
              </div>
              <h3 className="text-emerald-400 font-bold text-4xl mb-3">২৫%</h3>
              <h4 className="text-white text-xl font-semibold mb-2">ভিডিও প্রোডাকশন</h4>
              <p className="text-slate-400 text-sm mt-2 opacity-70 group-hover:opacity-100 transition-opacity">বিস্তারিত দেখতে ক্লিক করুন</p>
            </motion.div>

            {/* Item 2 */}
            <motion.div 
              whileHover={{ y: -5 }} 
              onClick={() => setSelectedCard({
                title: "সচেতনতা তৈরি (ধাপ ১) - ২৫%",
                icon: <Megaphone className="w-16 h-16 text-blue-400 mb-6 mx-auto" />,
                details: (
                  <div className="text-left space-y-6">
                    <ul className="text-slate-200 space-y-4 text-base">
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 shrink-0"/> টার্গেট: গাজীপুর (১৮-২২ বছর)</li>
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 shrink-0"/> ব্র্যান্ডিং এবং প্রাথমিক পরিচিতি</li>
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 shrink-0"/> সময়কাল: ১৮ জুন, ২০২৬ পর্যন্ত</li>
                    </ul>
                    <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-700">
                      <p className="text-sm text-slate-300 leading-relaxed">
                        <span className="text-blue-400 font-bold block mb-2 text-lg">গভীর বিশ্লেষণ:</span>
                        এটি ফানেলের উপরিভাগের (TOFU) কৌশল। কম খরচে ভিডিও ভিউয়ের মাধ্যমে পরবর্তীতে রিটার্গেটিং করার জন্য বিশাল দর্শক তৈরি করা।
                      </p>
                    </div>
                  </div>
                )
              })}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl relative overflow-hidden group cursor-pointer hover:border-blue-500/50 transition-all flex flex-col items-center justify-center text-center min-h-[220px]"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Megaphone className="w-32 h-32" />
              </div>
              <h3 className="text-blue-400 font-bold text-4xl mb-3">২৫%</h3>
              <h4 className="text-white text-xl font-semibold mb-2">সচেতনতা তৈরি (ধাপ ১)</h4>
              <p className="text-slate-400 text-sm mt-2 opacity-70 group-hover:opacity-100 transition-opacity">বিস্তারিত দেখতে ক্লিক করুন</p>
            </motion.div>

            {/* Item 3 */}
            <motion.div 
              whileHover={{ y: -5 }} 
              onClick={() => setSelectedCard({
                title: "সরাসরি ভর্তি অ্যাড (ধাপ ২) - ৫০%",
                icon: <Filter className="w-16 h-16 text-amber-400 mb-6 mx-auto" />,
                details: (
                  <div className="text-left space-y-6">
                    <ul className="text-slate-200 space-y-4 text-base">
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0"/> সরাসরি ভর্তির আহ্বান ও পুশ</li>
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0"/> লিড জেনারেশন (নাম ও নম্বর সংগ্রহ)</li>
                      <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0"/> সময়কাল: ১৯ জুন - ১৫ আগস্ট</li>
                    </ul>
                    <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-700">
                      <p className="text-sm text-slate-300 leading-relaxed">
                        <span className="text-amber-400 font-bold block mb-2 text-lg">গভীর বিশ্লেষণ:</span>
                        মূল বাজেটের অর্ধেক বিনিয়োগ হবে এখানে। এটি ফানেলের নিম্নভাগ (BOFU), যেখান থেকে সরাসরি রিটার্ন (ROI) বা চূড়ান্ত ভর্তি নিশ্চিত হবে।
                      </p>
                    </div>
                  </div>
                )
              })}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl relative overflow-hidden group cursor-pointer hover:border-amber-500/50 transition-all flex flex-col items-center justify-center text-center min-h-[220px]"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Filter className="w-32 h-32" />
              </div>
              <h3 className="text-amber-400 font-bold text-4xl mb-3">৫০%</h3>
              <h4 className="text-white text-xl font-semibold mb-2">সরাসরি ভর্তি অ্যাড (ধাপ ২)</h4>
              <p className="text-slate-400 text-sm mt-2 opacity-70 group-hover:opacity-100 transition-opacity">বিস্তারিত দেখতে ক্লিক করুন</p>
            </motion.div>
          </div>
        </motion.div>
      )
    },
    {
      id: 3,
      title: "মেধা (MEDHA): কুইজ ক্যাম্পেইন",
      subtitle: "ইমপো এঞ্জেলস স্কুল এন্ড কলেজের জন্য বিশেষ গ্যামিফিকেশন কৌশল",
      icon: <Gamepad2 className="w-16 h-16 text-purple-400 mb-6" />,
      content: (
        <motion.div className="flex flex-col md:flex-row items-center gap-12 mt-8 text-left" variants={itemVariants}>
          <div className="flex-1 space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-800/40 p-5 rounded-xl border border-purple-500/30 hover:bg-slate-800 transition-colors shadow-[0_0_20px_rgba(168,85,247,0.1)]">
              <h4 className="text-white text-lg font-bold mb-2 flex items-center gap-2"><Users className="w-5 h-5 text-purple-400"/> শিক্ষার্থী প্রোফাইল ও প্রতিযোগিতা</h4>
              <p className="text-sm text-slate-400 leading-relaxed">শিক্ষার্থীরা তাদের স্টুডেন্ট আইডি ব্যবহার করে 'মেধা' প্ল্যাটফর্মে নিজস্ব প্রোফাইল তৈরি করবে। শিক্ষকরা প্রশ্ন জমা দেবেন এবং সকল ক্লাসের শিক্ষার্থীরা এই কুইজে অংশগ্রহণ করবে।</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-800/40 p-5 rounded-xl border border-blue-500/30 hover:bg-slate-800 transition-colors shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              <h4 className="text-white text-lg font-bold mb-2 flex items-center gap-2"><Share2 className="w-5 h-5 text-blue-400"/> ফলাফল শেয়ার ও সোশ্যাল প্রুফ</h4>
              <p className="text-sm text-slate-400 leading-relaxed">কুইজ শেষে শিক্ষার্থীরা তাদের ফলাফল সোশ্যাল মিডিয়ায় একটি পোস্টের মাধ্যমে শেয়ার করবে এবং ইমপো এঞ্জেলস স্কুল এন্ড কলেজ সম্পর্কে নিজেদের পজিটিভ রিভিউ যুক্ত করবে।</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-800/40 p-5 rounded-xl border border-emerald-500/30 hover:bg-slate-800 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <h4 className="text-white text-lg font-bold mb-2 flex items-center gap-2"><Users className="w-5 h-5 text-emerald-400"/> গেস্ট পার্টিসিপেশন (লিড জেনারেশন)</h4>
              <p className="text-sm text-slate-400 leading-relaxed">বাইরের অন্যান্য প্রতিষ্ঠানের শিক্ষার্থীরাও কুইজে অংশ নিতে পারবে এবং 'গেস্ট রেজাল্ট' পাবে। এটি কলেজের ব্র্যান্ড ভ্যালু বাড়াবে এবং সরাসরি নতুন ভর্তির লিড জেনারেট করবে।</p>
            </motion.div>
          </div>
          <div className="flex-1 w-full">
            <img 
              src="/images/slide3.png" 
              alt="Medha Quiz Platform" 
              className="w-full max-w-md mx-auto rounded-2xl shadow-[0_0_60px_rgba(168,85,247,0.2)] border border-slate-700/50 object-cover cursor-pointer hover:scale-105 transition-all duration-300" 
              onClick={() => setSelectedImage({ src: '/images/slide3.png', title: 'মেধা (MEDHA) কুইজ প্ল্যাটফর্ম', details: 'ইমপো এঞ্জেলস স্কুল এন্ড কলেজের জন্য বিশেষ গ্যামিফিকেশন কৌশল। শিক্ষার্থীরা তাদের স্টুডেন্ট আইডি দিয়ে অংশগ্রহণ করবে এবং ফলাফল শেয়ারের মাধ্যমে কলেজে নতুন লিড তৈরি হবে।' })}
            />
          </div>
        </motion.div>
      )
    },
    {
      id: 4,
      title: "ডিজিটাল স্কিলস ক্যাম্পেইন (এসএসসি পরবর্তী)",
      subtitle: "শিক্ষার্থীদের ভবিষ্যতের প্রস্তুতির জন্য বিশেষ সেমিনার ও ট্রেনিং প্রোগ্রাম",
      icon: <Laptop className="w-16 h-16 text-cyan-400 mb-6" />,
      content: (
        <motion.div className="flex flex-col md:flex-row items-center gap-12 mt-8 text-left" variants={itemVariants}>
          <div className="flex-1 space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-800/40 p-5 rounded-xl border border-cyan-500/30 hover:bg-slate-800 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.1)]">
              <h4 className="text-white text-lg font-bold mb-2 flex items-center gap-2"><PresentationIcon className="w-5 h-5 text-cyan-400"/> প্রোগ্রাম ফরম্যাট</h4>
              <p className="text-sm text-slate-400 leading-relaxed">শিক্ষার্থীদের জন্য দুটি বিকল্প: একটি ২ ঘণ্টার মেগা সেমিনার অথবা ২-৩ সপ্তাহের নিবিড় স্টেপ-বাই-স্টেপ ট্রেনিং কোর্স।</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-800/40 p-5 rounded-xl border border-blue-500/30 hover:bg-slate-800 transition-colors shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              <h4 className="text-white text-lg font-bold mb-2 flex items-center gap-2"><Cloud className="w-5 h-5 text-blue-400"/> ক্লাউড ও বেসিক কম্পিউটার</h4>
              <p className="text-sm text-slate-400 leading-relaxed">আধুনিক ক্লাউড টুলস (Google Docs, Sheets, Slides) এবং বেসিক পার্সোনাল পোর্টফোলিও ওয়েবসাইট তৈরি করা শেখানো হবে।</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-800/40 p-5 rounded-xl border border-emerald-500/30 hover:bg-slate-800 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.1)]">
              <h4 className="text-white text-lg font-bold mb-2 flex items-center gap-2"><Bot className="w-5 h-5 text-emerald-400"/> স্মার্ট এআই (Smart AI) ব্যবহার</h4>
              <p className="text-sm text-slate-400 leading-relaxed">পড়াশোনা, অ্যাসাইনমেন্ট এবং দৈনন্দিন জীবনে আর্টিফিশিয়াল ইন্টেলিজেন্স (AI) এর সঠিক, নিরাপদ এবং কার্যকর ব্যবহার সম্পর্কে প্রশিক্ষণ।</p>
            </motion.div>
          </div>
          <div className="flex-1 w-full">
            <img 
              src="/images/slide4_seminar.png" 
              alt="Digital Skills Seminar" 
              className="w-full max-w-md mx-auto rounded-2xl shadow-[0_0_60px_rgba(6,182,212,0.2)] border border-slate-700/50 object-cover cursor-pointer hover:scale-105 transition-all duration-300" 
              onClick={() => setSelectedImage({ src: '/images/slide4_seminar.png', title: 'ডিজিটাল স্কিলস সেমিনার', details: 'এসএসসি পরবর্তী শিক্ষার্থীদের জন্য বিশেষ আইটি ট্রেনিং এবং সেমিনার প্রোগ্রাম, যা তাদের ভবিষ্যতে প্রস্তুতির পাশাপাশি কলেজের সাথে যুক্ত হতে উৎসাহিত করবে।' })}
            />
          </div>
        </motion.div>
      )
    },
    {
      id: 5,
      title: "ধাপ ১: পরিচিতি ও ব্র্যান্ড সচেতনতা",
      subtitle: "দীর্ঘস্থায়ী বিশ্বাসের শক্ত ভিত্তি তৈরি (১৮ জুন, ২০২৬ পর্যন্ত)",
      icon: <Users className="w-12 h-12 text-pink-400 mb-4" />,
      content: (
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-10 w-full max-w-6xl mx-auto mt-8 items-center text-left">
          <div className="flex-1 space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} className="flex gap-5 items-start bg-slate-800/40 p-5 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors">
              <div className="bg-blue-500/20 p-4 rounded-xl"><Video className="w-7 h-7 text-blue-400" /></div>
              <div>
                <h4 className="text-white text-lg font-bold mb-2">আধুনিক অবকাঠামো প্রদর্শন</h4>
                <p className="text-sm text-slate-400 mb-3 leading-relaxed">অত্যাধুনিক সায়েন্স ল্যাব, প্রশস্ত শীতাতপ নিয়ন্ত্রিত ক্লাসরুম এবং সমৃদ্ধ লাইব্রেরির দৃষ্টিনন্দন ভিডিও ফুটেজ।</p>
                <div className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs text-blue-400 font-medium">কৌশল: দৃশ্যমান প্রমাণের মাধ্যমে মান যাচাই</div>
              </div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="flex gap-5 items-start bg-slate-800/40 p-5 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors">
              <div className="bg-purple-500/20 p-4 rounded-xl"><Users className="w-7 h-7 text-purple-400" /></div>
              <div>
                <h4 className="text-white text-lg font-bold mb-2">একাডেমিক দক্ষতা ও কর্তৃপক্ষ</h4>
                <p className="text-sm text-slate-400 mb-3 leading-relaxed">কলেজের সবচেয়ে জনপ্রিয় ও অভিজ্ঞ শিক্ষকদের দ্বারা বিশেষ বিষয়ের ওপর টিপস ও গাইডলাইন প্রদান।</p>
                <div className="inline-block px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-xs text-purple-400 font-medium">কৌশল: মেন্টর-শিক্ষার্থীর মাঝে মানসিক সংযোগ স্থাপন</div>
              </div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="flex gap-5 items-start bg-slate-800/40 p-5 rounded-xl border border-slate-700/50 hover:bg-slate-800 transition-colors">
              <div className="bg-orange-500/20 p-4 rounded-xl"><Zap className="w-7 h-7 text-orange-400" /></div>
              <div>
                <h4 className="text-white text-lg font-bold mb-2">প্রাণবন্ত ক্যাম্পাস জীবন</h4>
                <p className="text-sm text-slate-400 mb-3 leading-relaxed">বর্তমান ছাত্রছাত্রীদের ব্যবহারিক প্রজেক্ট, বিজ্ঞান মেলা, খেলাধুলা বা সাংস্কৃতিক অনুষ্ঠানের আনন্দঘন মুহূর্ত।</p>
                <div className="inline-block px-3 py-1 bg-orange-500/10 border border-orange-500/30 rounded-full text-xs text-orange-400 font-medium">কৌশল: সামাজিক প্রমাণ (Social Proof) ও আকর্ষণ সৃষ্টি</div>
              </div>
            </motion.div>
          </div>
          <div className="w-full md:w-[400px] shrink-0 bg-gradient-to-br from-indigo-900/40 to-slate-900 p-8 rounded-2xl border border-indigo-500/30 shadow-2xl relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none"></div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3"><Target className="w-6 h-6 text-indigo-400" /> অডিয়েন্স ম্যাট্রিক্স</h3>
            <div className="space-y-5 text-slate-300">
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                <span className="text-slate-400">প্রধান ভৌগলিক এলাকা:</span>
                <span className="font-semibold text-white">গাজীপুর জেলা</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                <span className="text-slate-400">বয়স সীমা:</span>
                <span className="font-semibold text-white">১৮ - ২২ বছর</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                <span className="text-slate-400">শিক্ষাগত যোগ্যতা:</span>
                <span className="font-semibold text-white">এসএসসি পরীক্ষার্থী</span>
              </div>
              <div className="mt-6 p-4 bg-slate-950/80 rounded-xl border border-slate-800 relative z-10">
                <span className="text-blue-400 font-bold flex items-center gap-2 mb-2"><Zap className="w-4 h-4"/> মনস্তাত্ত্বিক লক্ষ্য:</span>
                <p className="text-sm leading-relaxed text-slate-300">ভর্তির চূড়ান্ত আবেদনের সময় আসার আগেই শিক্ষার্থীদের অবচেতন মনে কলেজটিকে গাজীপুরের শীর্ষস্থানীয় প্রতিষ্ঠান হিসেবে প্রতিষ্ঠিত করা।</p>
              </div>
            </div>
          </div>
        </motion.div>
      )
    },
    {
      id: 4,
      title: "ধাপ ২: রূপান্তর ও লিড জেনারেশন (Conversion)",
      subtitle: "সঠিক সময়ে সর্বোচ্চ আগ্রহের সদ্ব্যবহার (১৯ জুন - ১৫ আগস্ট)",
      icon: <Filter className="w-12 h-12 text-amber-400 mb-4" />,
      content: (
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-12 w-full max-w-6xl mx-auto mt-8 items-center text-left">
          <div className="flex-1 relative border-l-2 border-slate-700 pl-8 space-y-12 py-4">
            {/* Step 1 */}
            <div className="relative group">
              <div 
                className={`absolute -left-[41px] top-1 bg-slate-900 border-2 w-5 h-5 rounded-full transition-all duration-300 ${expandedAccordion === 1 ? 'border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)] scale-110' : 'border-slate-600 group-hover:border-amber-400/50'}`}
              ></div>
              <div 
                className="cursor-pointer"
                onClick={() => setExpandedAccordion(expandedAccordion === 1 ? null : 1)}
              >
                <h4 className={`text-xl font-bold mb-2 transition-colors duration-300 flex items-center justify-between ${expandedAccordion === 1 ? 'text-amber-400' : 'text-slate-300 group-hover:text-amber-400/80'}`}>
                  ১. এসএসসি রেজাল্ট ট্রিগার (The Trigger)
                  <span className="text-sm font-normal">{expandedAccordion === 1 ? '−' : '+'}</span>
                </h4>
              </div>
              <AnimatePresence>
                {expandedAccordion === 1 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-400 mb-3 leading-relaxed pt-2">এসএসসি রেজাল্ট বের হওয়ার ঠিক আগের দিন ও পরের ৩ দিন বিজ্ঞাপনের বাজেট সর্বোচ্চ বাড়িয়ে দেওয়া। কারণ এই সময়ে খোঁজার তীব্রতা সবচেয়ে বেশি থাকে।</p>
                    <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80 text-sm text-slate-300 shadow-inner mb-4">
                      <span className="text-amber-400 font-bold block mb-1">মার্কেট ইনসাইট:</span> রেজাল্ট প্রকাশের ৪৮ ঘণ্টার মধ্যে শিক্ষার্থীদের মানসিক প্রস্তুতি চূড়ান্ত পর্যায়ে থাকে। সঠিক সময়ে বিজ্ঞাপন দেখালে কনভার্শন হার বহুগুণ বেড়ে যায়।
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div 
                className={`absolute -left-[41px] top-1 bg-slate-900 border-2 w-5 h-5 rounded-full transition-all duration-300 ${expandedAccordion === 2 ? 'border-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)] scale-110' : 'border-slate-600 group-hover:border-blue-400/50'}`}
              ></div>
              <div 
                className="cursor-pointer"
                onClick={() => setExpandedAccordion(expandedAccordion === 2 ? null : 2)}
              >
                <h4 className={`text-xl font-bold mb-2 transition-colors duration-300 flex items-center justify-between ${expandedAccordion === 2 ? 'text-blue-400' : 'text-slate-300 group-hover:text-blue-400/80'}`}>
                  ২. রিটার্গেটিং লুপ (The Retargeting Loop)
                  <span className="text-sm font-normal">{expandedAccordion === 2 ? '−' : '+'}</span>
                </h4>
              </div>
              <AnimatePresence>
                {expandedAccordion === 2 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-400 mb-3 leading-relaxed pt-2">যারা প্রথম ধাপে আমাদের কলেজের ভিডিওগুলো অন্তত ২৫% বা ৫০% দেখেছে, তাদের ট্র‍্যাক করে এই ধাপে শুধুমাত্র তাদেরকেই বারবার ভর্তির বিজ্ঞাপন দেখানো।</p>
                    <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80 text-sm text-slate-300 shadow-inner mb-4">
                      <span className="text-blue-400 font-bold block mb-1">মার্কেট ইনসাইট:</span> পূর্ব-পরিচিত দর্শকদের পুনরায় টার্গেট করলে কস্ট-পার-লিড (CPL) ব্যাপকভাবে হ্রাস পায়, কারণ তারা ইতিমধ্যেই কলেজটিকে চেনে এবং বিশ্বাস করে।
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div 
                className={`absolute -left-[41px] top-1 bg-slate-900 border-2 w-5 h-5 rounded-full transition-all duration-300 ${expandedAccordion === 3 ? 'border-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)] scale-110' : 'border-slate-600 group-hover:border-emerald-400/50'}`}
              ></div>
              <div 
                className="cursor-pointer"
                onClick={() => setExpandedAccordion(expandedAccordion === 3 ? null : 3)}
              >
                <h4 className={`text-xl font-bold mb-2 transition-colors duration-300 flex items-center justify-between ${expandedAccordion === 3 ? 'text-emerald-400' : 'text-slate-300 group-hover:text-emerald-400/80'}`}>
                  ৩. বাধাহীন তথ্য সংগ্রহ (Frictionless Lead Capture)
                  <span className="text-sm font-normal">{expandedAccordion === 3 ? '−' : '+'}</span>
                </h4>
              </div>
              <AnimatePresence>
                {expandedAccordion === 3 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-400 mb-3 leading-relaxed pt-2">ওয়েবসাইটে পাঠিয়ে সময় নষ্ট না করে, সরাসরি 'ফেসবুক লিড ফর্মের' মাধ্যমে অ্যাপের ভেতরেই শিক্ষার্থীদের নাম ও ফোন নম্বর সংগ্রহ করা।</p>
                    <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80 text-sm text-slate-300 shadow-inner mb-4">
                      <span className="text-emerald-400 font-bold block mb-1">মার্কেট ইনসাইট:</span> ফেসবুকের নিজস্ব লিড ফর্ম ব্যবহার করলে ওয়েবসাইট লোডিং এর জন্য কেউ ফিরে যায় না, ফলে লিড কনভার্শন ২-৩ গুণ বেশি হয়।
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="flex-1 w-full flex justify-center">
             <img src="/images/slide4.png" alt="Conversion Funnel" className="w-full max-w-md rounded-2xl shadow-[0_0_60px_rgba(251,191,36,0.15)] border border-slate-700/50 object-cover" />
          </div>
        </motion.div>
      )
    },
    {
      id: 5,
      title: "সাফল্যের মূল নিয়ামকসমূহ",
      subtitle: "ক্যাম্পেইনের শতভাগ সফলতা নিশ্চিত করার জন্য 'বিশেষ কৌশল' (Special Tactics)",
      icon: <Zap className="w-12 h-12 text-yellow-400 mb-4" />,
      content: (
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full max-w-6xl mx-auto">
          <motion.div whileHover={{ y: -10 }} className="flex flex-col h-full text-center p-8 bg-slate-800/40 rounded-3xl border border-slate-700/80 shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="bg-emerald-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <PhoneCall className="w-10 h-10 text-emerald-400" />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">দ্রুত যোগাযোগ (Speed to Lead)</h4>
            <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">অনলাইনে লিড (ফোন নম্বর) আসার সাথে সাথে ৫-১০ মিনিটের মধ্যে কলেজ অফিস থেকে শিক্ষার্থীকে কল দিয়ে কাউন্সিলিং করা এবং ক্যাম্পাসে আমন্ত্রণ জানানো।</p>
            <div className="text-sm text-left bg-slate-900/80 p-4 rounded-xl border border-slate-700/50">
              <span className="text-emerald-400 font-bold block mb-1">প্রয়োজনীয়তা:</span> ৫ মিনিটের মধ্যে কল করলে ভর্তির সম্ভাবনা ৩৯১% বৃদ্ধি পায়। দেরি করলে শিক্ষার্থী অন্য কলেজে যুক্ত হওয়ার সুযোগ থাকে।
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -10 }} className="flex flex-col h-full text-center p-8 bg-slate-800/40 rounded-3xl border border-slate-700/80 shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="bg-red-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-10 h-10 text-red-400" />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">হাইপার-লোকাল টার্গেটিং</h4>
            <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">পুরো বাংলাদেশে বিজ্ঞাপন না দেখিয়ে, শুধুমাত্র গাজীপুরের সুনির্দিষ্ট জনবহুল এলাকা, স্কুল সংলগ্ন মোড় এবং কোচিং সেন্টারের আশেপাশের এলাকাগুলোতে পিন-ড্রপ বিজ্ঞাপন চালানো।</p>
            <div className="text-sm text-left bg-slate-900/80 p-4 rounded-xl border border-slate-700/50">
              <span className="text-red-400 font-bold block mb-1">প্রয়োজনীয়তা:</span> এটি নিশ্চিত করে যে বিজ্ঞাপনের বাজেটের একটি টাকাও এমন কারো পেছনে খরচ হবে না যে দূরত্বের কারণে এই কলেজে ভর্তি হবে না।
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -10 }} className="flex flex-col h-full text-center p-8 bg-slate-800/40 rounded-3xl border border-slate-700/80 shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="bg-blue-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Share2 className="w-10 h-10 text-blue-400" />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">অর্গানিক ভাইরাল বৃদ্ধি</h4>
            <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">বর্তমান ছাত্রছাত্রীদের কলেজের সুন্দর ভিডিও এবং ইভেন্টগুলো নিজেদের সোশ্যাল মিডিয়া টাইমলাইনে শেয়ার করতে উৎসাহিত করা।</p>
            <div className="text-sm text-left bg-slate-900/80 p-4 rounded-xl border border-slate-700/50">
              <span className="text-blue-400 font-bold block mb-1">প্রয়োজনীয়তা:</span> ওয়ার্ড-অফ-মাউথ মার্কেটিং এর চেয়ে শক্তিশালী কিছু নেই। একজন বর্তমান শিক্ষার্থীর শেয়ার তার বন্ধুদের কাছে কলেজের একটি ব্যক্তিগত সুপারিশ হিসেবে কাজ করে।
            </div>
          </motion.div>
        </motion.div>
      )
    },
    {
      id: 6,
      title: "সময়রেখা ও কার্যকর বাস্তবায়ন",
      subtitle: "২০২৬ ক্যাম্পেইনের গুরুত্বপূর্ণ ধাপসমূহের সময়সূচি (Timeline)",
      icon: <Calendar className="w-12 h-12 text-teal-400 mb-4" />,
      content: (
        <motion.div variants={itemVariants} className="w-full max-w-5xl mx-auto mt-12 bg-slate-800/30 p-12 rounded-3xl border border-slate-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex justify-between relative mt-8">
            {/* Connecting Line */}
            <div className="absolute top-10 left-[10%] right-[10%] h-1.5 bg-slate-700 -translate-y-1/2 z-0 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: "100%" }} 
                  transition={{ duration: 1.5, ease: "easeInOut" }} 
                  className="h-full bg-gradient-to-r from-slate-400 via-pink-500 via-amber-400 to-emerald-500"
                ></motion.div>
            </div>
            
            {/* Points */}
            <div className="relative z-10 flex flex-col items-center w-1/4 px-2">
              <div className="h-20 flex items-center justify-center">
                <div className="w-6 h-6 bg-slate-200 border-4 border-slate-900 rounded-full shadow-[0_0_20px_rgba(226,232,240,0.4)]"></div>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-lg leading-tight">মে</p>
                <p className="text-sm text-slate-400 mt-2 font-medium leading-tight">প্ল্যানিং ও কন্টেন্ট তৈরি</p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center w-1/4 px-2">
              <div className="h-20 flex items-center justify-center">
                <div className="w-8 h-8 bg-pink-500 border-4 border-slate-900 rounded-full shadow-[0_0_25px_rgba(236,72,153,0.6)]"></div>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-lg leading-tight">১৮ জুন পর্যন্ত</p>
                <p className="text-sm text-slate-400 mt-2 font-medium leading-tight">ব্র্যান্ডিং ও সচেতনতা বৃদ্ধি</p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center w-1/4 px-2">
              <div className="h-20 flex items-center justify-center">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-10 h-10 bg-amber-400 border-4 border-slate-900 rounded-full shadow-[0_0_30px_rgba(251,191,36,0.8)]"
                ></motion.div>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-lg leading-tight">রেজাল্টের দিন</p>
                <p className="text-sm text-amber-400 mt-2 font-bold leading-tight">সর্বোচ্চ বাজেট প্রয়োগ</p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center w-1/4 px-2">
              <div className="h-20 flex items-center justify-center">
                <div className="w-7 h-7 bg-emerald-500 border-4 border-slate-900 rounded-full shadow-[0_0_25px_rgba(16,185,129,0.6)]"></div>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-lg leading-tight">১৫ আগস্ট</p>
                <p className="text-sm text-slate-400 mt-2 font-medium leading-tight">ক্যাম্পেইন সমাপ্তি ও পর্যালোচনা</p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-xl text-slate-300 italic font-medium leading-relaxed max-w-3xl mx-auto px-8 py-6 bg-slate-900/50 rounded-2xl border border-slate-700/50">
              "একটি সুপরিকল্পিত এবং সঠিক সময়ের মার্কেটিং ক্যাম্পেইন শিক্ষার্থী অধিগ্রহণ ব্যয় (CAC) ব্যাপকভাবে কমিয়ে দেয়। কারণ এটি সঠিক সময়ে সঠিক শিক্ষার্থীর কাছে আপনার বার্তা পৌঁছে দেয়, যখন তার ভর্তির আগ্রহ সবচেয়ে বেশি থাকে।"
            </p>
          </div>
        </motion.div>
      )
    },
    {
      id: 7,
      title: "",
      subtitle: "",
      icon: null,
      content: (
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 mt-12 w-full max-w-7xl mx-auto px-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            className="w-48 h-48 md:w-[400px] md:h-[400px] relative shrink-0"
          >
            <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[100px]"></div>
            <img 
              src={ShurikenIcon} 
              alt="Shuriken IT" 
              className="w-full h-full object-contain relative z-10"
            />
          </motion.div>
          
          <div className="text-center md:text-left">
            <h2 
              className="text-6xl md:text-[8rem] font-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 py-12"
              style={{ fontFamily: 'Autography', lineHeight: '1.4' }}
            >
              ShurikenIT
            </h2>
            <div className="h-px w-full md:w-3/4 bg-gradient-to-r from-slate-700 to-transparent my-6 hidden md:block"></div>
            <p className="text-slate-400 text-xl font-medium pt-4 md:pt-0">আমরা তৈরি করি আধুনিক প্রযুক্তির সঠিক সমাধান</p>
          </div>
        </motion.div>
      )
    }
  ];

  return (
    <div ref={containerRef} className="h-[100dvh] w-full bg-[#020617] text-slate-50 font-sans selection:bg-emerald-500/30 flex flex-col relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/10 blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="px-4 md:px-8 py-4 md:py-6 flex justify-between items-center relative z-10 border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center shadow-lg">
            <span className="font-extrabold text-slate-950 text-xs sm:text-base">EMPO</span>
          </div>
          <div>
            <span className="font-bold text-lg sm:text-xl tracking-wide text-slate-100 block leading-tight">ইমপো এঞ্জেলস স্কুল এন্ড কলেজ</span>
            <span className="text-xs font-medium text-slate-400 tracking-wider uppercase">ভর্তি ক্যাম্পেইন ২০২৬</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-slate-300 text-sm font-semibold bg-slate-900 px-5 py-2 rounded-full border border-slate-700 shadow-inner">
            স্লাইড <span className="text-white">{currentSlide + 1}</span> / {slides.length}
          </div>
          <button 
            onClick={toggleFullScreen}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700 shadow-lg"
            title={isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullScreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-start md:justify-center p-4 md:p-8 relative z-10 overflow-y-auto overflow-x-hidden scroll-smooth">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentSlide}
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-7xl flex flex-col items-center py-8 md:py-0"
          >
            {slides[currentSlide].icon}
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 text-center mb-4 pb-1">
              {slides[currentSlide].title}
            </h1>
            <h2 className="text-lg md:text-xl text-slate-400 font-medium text-center max-w-3xl mb-4">
              {slides[currentSlide].subtitle}
            </h2>
            
            <div className="w-full mt-4">
              {slides[currentSlide].content}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Navigation */}
      <footer className="px-4 md:px-8 py-4 md:py-6 flex justify-between items-center relative z-10 bg-slate-950/30 backdrop-blur-sm border-t border-slate-800/30 shrink-0">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`flex items-center gap-1 md:gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 ${
            currentSlide === 0 
              ? 'opacity-30 cursor-not-allowed bg-slate-800 text-slate-500' 
              : 'bg-slate-800 hover:bg-slate-700 text-white shadow-lg hover:shadow-slate-800/50 hover:-translate-x-1'
          }`}
        >
          <ChevronLeft className="w-4 md:w-5 h-4 md:h-5" /> <span className="hidden sm:inline">পূর্ববর্তী</span>
        </button>

        {/* Dots */}
        <div className="flex gap-2 md:gap-4 flex-wrap justify-center px-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`transition-all duration-300 rounded-full ${
                currentSlide === idx 
                  ? 'w-6 md:w-10 h-2 md:h-2.5 bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)]' 
                  : 'w-2 md:w-2.5 h-2 md:h-2.5 bg-slate-700 hover:bg-slate-500 hover:scale-125'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`flex items-center gap-1 md:gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-bold transition-all duration-300 ${
            currentSlide === slides.length - 1 
              ? 'opacity-30 cursor-not-allowed bg-slate-800 text-slate-500' 
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:translate-x-1'
          }`}
        >
          <span className="hidden sm:inline">পরবর্তী</span> <ChevronRight className="w-4 md:w-5 h-4 md:h-5" />
        </button>
      </footer>

      {/* Image Popup Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="bg-slate-900 border border-slate-700 p-6 md:p-8 rounded-3xl max-w-3xl w-full text-center shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)} 
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors text-xl font-bold"
              >
                ✕
              </button>
              <img src={selectedImage.src} alt={selectedImage.title} className="w-full rounded-xl mb-6 shadow-[0_0_30px_rgba(0,0,0,0.5)] object-cover max-h-[50vh] bg-slate-950" />
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{selectedImage.title}</h3>
              <p className="text-slate-300 leading-relaxed max-w-2xl mx-auto">{selectedImage.details}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card Details Popup Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setSelectedCard(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="bg-slate-900 border border-slate-700 p-8 md:p-10 rounded-3xl max-w-2xl w-full text-center shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedCard(null)} 
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors text-xl font-bold"
              >
                ✕
              </button>
              {selectedCard.icon}
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 pb-4 border-b border-slate-800">{selectedCard.title}</h3>
              {selectedCard.details}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Presentation;
