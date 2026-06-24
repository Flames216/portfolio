import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Lenis from 'lenis';

const translations = {
  TR: {
    navHome: "Ana Sayfa",
    navAbout: "Hakkımda",
    navProjects: "Projeler",
    navContact: "İletişim",
    heroTitle: "Merhaba, Ben Bilal Ergen",
    heroSubtitle: "Bilgisayar Mühendisliği Öğrencisi & Yazılım Geliştirici",
    scrollText: "Aşağı Kaydır",
    aboutTitle: "Hakkımda & Deneyimler",
    aboutSubtitle: "Geçmişim, yeteneklerim ve yolculuğum hakkında daha fazlası.",
    whoAmI: "Ben Kimim?",
    whoAmIDesc: "Yazılım mühendisliği ve otomasyon süreçlerinde güçlü adımlarla ilerleyen, tutkulu bir bilgisayar mühendisliği öğrencisiyim. Karmaşık problemleri çözmekten, temiz kod yazmaktan ve fikirleri çalışan dijital ürünlere dönüştürmekten keyif alıyorum.",
    resumeBtn: "📄 Özgeçmişim",
    eduExpTitle: "Eğitim & Deneyim",
    uniName: "OSTİM Teknik Üniversitesi",
    uniMajor: "Bilgisayar Mühendisliği",
    uniDate: "2024 - Devam Ediyor • GANO: 3.05",
    internName: "SAS Software",
    internRole: "Test Mühendisi (Stajyer)",
    internDate: "2026 - 2027",
    skillsTitle: "Yetenekler & Teknolojiler",
    proTitle: "Projeler",
    pro1Title: "Envanter Takip Otomasyon Sistemi",
    pro1Desc: "Fiziksel bir mağazanın tüm stok verilerini tamamen bilgisayar ortamına entegre eden, Python tabanlı özel donanım uyumlu otomasyon sistemi.",
    pro2Title: "Türkçe Ses Klonlama Veritabanı",
    pro2Desc: "Yapay zeka modellerini eğitmek amacıyla, sıfırdan kaydedilen ham ses dosyalarıyla oluşturulmuş Türkçe diline özel ses klonlama veri mimarisi.",
    contactTitle: "İletişim",
    contactSubtitle: "Bir projeniz mi var ya da sadece merhaba mı demek istiyorsunuz? Mail atabilirsiniz.",
    footer: "© 2026 Bilal Buğra Ergen Tüm Haklar Saklıdır."
  },
  EN: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",
    heroTitle: "Hi, I'm Bilal Ergen",
    heroSubtitle: "Computer Engineering Student and Developer...",
    scrollText: "Scroll",
    aboutTitle: "About Me & Experiences",
    aboutSubtitle: "Learn about my background, skills and journey.",
    whoAmI: "Who Am I?",
    whoAmIDesc: "I'm a passionate student and developer with a growing foundation in both software engineering and automation. I enjoy solving complex problems, writing clean code, and turning ideas into functional digital products.",
    resumeBtn: "📄 My Resume",
    eduExpTitle: "Education & Experiences",
    uniName: "OSTIM Technical University",
    uniMajor: "Computer Engineering",
    uniDate: "2024 - Present • GPA: 3.05",
    internName: "SAS Software",
    internRole: "Test Engineer (Intern)",
    internDate: "2026 - 2027",
    skillsTitle: "Skills & Technologies",
    proTitle: "Projects",
    pro1Title: "Inventory Automation System",
    pro1Desc: "A Python-based automation system designed to fully integrate physical store inventory into a digital database environment.",
    pro2Title: "Turkish Voice Cloning DB",
    pro2Desc: "Collaborative AI project focused on build a from-scratch database to train models for Turkish language voice cloning.",
    contactTitle: "Contact",
    contactSubtitle: "Have a project in mind or just want to say hi? Feel free to reach out via email.",
    footer: "© 2026 Bilal Buğra Ergen. All rights reserved."
  }
};

function Interactive3DCard({ title, desc, tags }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    const rX = (mouseY / height) * 16; 
    const rY = -(mouseX / width) * 16;  

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ 
        rotateX, 
        rotateY,
        y: isHovered ? -12 : 0,    
        scale: isHovered ? 1.04 : 1 
      }}
      whileTap={{ scale: 0.95 }}   
      transition={{ type: "spring", stiffness: 220, damping: 11, mass: 0.4 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className="bg-[#111113] border border-gray-900 rounded-2xl p-6 hover:border-zinc-800/80 cursor-pointer shadow-md flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_35px_65px_rgba(0,0,0,0.7)] h-full relative group overflow-hidden"
    >
      <div style={{ transform: "translateZ(25px)", transformStyle: "preserve-3d" }} className="flex flex-col justify-between h-full w-full">
        <div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-bold text-base text-gray-200 group-hover:text-blue-400 transition-colors duration-300">{title}</h3>
            <span className="text-gray-600 text-sm transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">↗</span>
          </div>
          <p className="text-gray-400 text-xs leading-relaxed mb-6">
            {desc}
          </p>
        </div>
        <div className="flex gap-2 mt-auto">
          {tags.map((tag, i) => (
            <span key={i} className="bg-gray-950 text-gray-400 text-[10px] font-mono px-2.5 py-1 rounded-md border border-gray-900 group-hover:border-zinc-800 transition-colors duration-500">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function App() {
  const [lang, setLang] = useState('EN');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const t = translations[lang];

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  
  const rotateX = useTransform(dragY, [-150, 150], [25, -25]);
  const rotateY = useTransform(dragX, [-150, 150], [-25, 25]);

  const glareX = useTransform(dragX, [-150, 150], ["-30%", "130%"]);
  const glareY = useTransform(dragY, [-150, 150], ["-30%", "130%"]);

  const leftPathD = useTransform([dragX, dragY], ([latestX, latestY]) => {
    const leftAnchorX = 130;
    const targetX = 200 + Number(latestX); 
    const targetY = 160 + Number(latestY);
    const cp1x = leftAnchorX + (targetX - leftAnchorX) * 0.15;
    const cp1y = 0 + (targetY - 0) * 0.65;
    return `M ${leftAnchorX} 0 Q ${cp1x} ${cp1y} ${targetX} ${targetY}`;
  });

  const rightPathD = useTransform([dragX, dragY], ([latestX, latestY]) => {
    const rightAnchorX = 270;
    const targetX = 200 + Number(latestX); 
    const targetY = 160 + Number(latestY);
    const cp2x = rightAnchorX + (targetX - rightAnchorX) * 0.15;
    const cp2y = 0 + (targetY - 0) * 0.65;
    return `M ${targetX} ${targetY} Q ${cp2x} ${cp2y} ${rightAnchorX} 0`;
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div id="home" className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-blue-500/30 relative overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-[#09090b]/80 backdrop-blur-md z-50 border-b border-gray-950">
        <div className="flex justify-between items-center p-6 max-w-5xl mx-auto">
          <h1 className="text-blue-500 font-bold text-2xl tracking-tighter">BE.</h1>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#home" className="hover:text-white transition-colors">{t.navHome}</a>
            <a href="#about" className="hover:text-white transition-colors">{t.navAbout}</a>
            <a href="#projects" className="hover:text-white transition-colors">{t.navProjects}</a>
            <a href="#contact" className="hover:text-white transition-colors">{t.navContact}</a>
            
            <button 
              onClick={() => setLang(lang === 'TR' ? 'EN' : 'TR')}
              className="bg-gray-900 border border-gray-800 text-gray-200 px-3 py-1 rounded-full text-xs hover:border-gray-600 transition-all flex items-center gap-1 font-medium"
            >
              🌐 {lang}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="min-h-screen max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-12 pt-28 pb-12 relative overflow-visible">
        
        <div className="flex items-center justify-center h-[480px] w-full relative overflow-visible order-2 md:order-1">
          <div className="relative w-[400px] h-[480px] overflow-visible">
            
            <svg viewBox="0 0 400 480" className="absolute inset-0 w-full h-full overflow-visible pointer-events-none z-10">
              <motion.path d={leftPathD} fill="none" stroke="#040405" strokeWidth="28" strokeLinecap="round" />
              <motion.path d={rightPathD} fill="none" stroke="#040405" strokeWidth="28" strokeLinecap="round" />
              
              <motion.path id="left-strand" d={leftPathD} fill="none" stroke="#0d0d0f" strokeWidth="24" strokeLinecap="round" />
              <motion.path id="right-strand" d={rightPathD} fill="none" stroke="#0d0d0f" strokeWidth="24" strokeLinecap="round" />
              
              <text className="fill-blue-500 font-mono text-[14px] font-black tracking-[0.45em] select-none pointer-events-none uppercase">
                <textPath href="#left-strand" startOffset="35%" textAnchor="middle">
                  BE. &nbsp;&nbsp;&nbsp;&nbsp; BE. &nbsp;&nbsp;&nbsp;&nbsp; BE.
                </textPath>
              </text>

              <text className="fill-blue-500 font-mono text-[14px] font-black tracking-[0.45em] select-none pointer-events-none uppercase">
                <textPath href="#right-strand" startOffset="65%" textAnchor="middle">
                  BE. &nbsp;&nbsp;&nbsp;&nbsp; BE. &nbsp;&nbsp;&nbsp;&nbsp; BE.
                </textPath>
              </text>
            </svg>

            {/* Fırlatılabilir Sapan Motorlu Kartvizit Gövdesi */}
            <motion.div 
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.95}
              initial={{ x: 140, y: -240, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 50, damping: 1.8, mass: 1.3, delay: 0.1 }}
              dragTransition={{ bounceStiffness: 50, bounceDamping: 1.8 }}
              style={{ x: dragX, y: dragY, rotateX, rotateY, transformPerspective: 1000 }}
              className="absolute top-[180px] left-[104px] w-48 h-64 bg-[#131315] rounded-3xl border border-zinc-800/80 flex flex-col justify-between p-4 shadow-[0_35px_70px_-15px_rgba(0,0,0,0.95)] cursor-grab active:cursor-grabbing select-none z-30 overflow-hidden"
            >
              <motion.div 
                style={{ left: glareX, top: glareY }}
                className="absolute w-[160%] h-[160%] bg-gradient-to-br from-transparent via-white/[0.06] to-transparent pointer-events-none mix-blend-overlay z-40 rotate-[35deg] transform -translate-x-1/3 -translate-y-1/3"
              />

              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-7 h-7 border-4 border-zinc-700 bg-zinc-800 rounded-full flex items-center justify-center shadow-md z-20">
                <div className="w-2 h-5 bg-gradient-to-b from-zinc-500 to-zinc-700 rounded-sm mt-3 border border-zinc-900"></div>
              </div>

              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-t-3xl"></div>

              {/* YENİLİK: Üst kısımdaki MEMBER ve 2026 tamamen kaldırıldı, temiz alan bırakıldı */}
              <div className="w-full h-2 z-10"></div>

              {/* YENİLİK: Devasa boyutta ortalanmış avatar alanı */}
              <div className="w-full flex items-center justify-center flex-1 py-1 z-10 pointer-events-none">
                <img 
                  src="/logo.png" 
                  alt="Bilal Ergen" 
                  className="w-36 h-36 object-contain filter drop-shadow-[0_16px_32px_rgba(0,0,0,0.7)] transform scale-125" 
                />
              </div>

              {/* YENİLİK: Kartı kaplayan büyük kalın yazı formatı */}
              <div className="text-center z-10 mb-1">
                <p className="text-base font-black tracking-wide text-zinc-200 uppercase">BILAL ERGEN</p>
                <p className="text-[10px] text-blue-400 font-mono mt-0.5 tracking-wide">COMP. ENGINEER</p>
              </div>

              <div className="w-full h-3 bg-zinc-950 rounded-md opacity-40 flex items-center justify-center border border-zinc-900 z-10">
                <div className="w-2/3 h-[1px] bg-zinc-800"></div>
              </div>
            </motion.div>

          </div>
        </div>

        <div className="text-left flex flex-col justify-center order-1 md:order-2 h-full pl-0 md:pl-6 overflow-visible">
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="overflow-visible">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.15] pb-3">
              {t.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-lg mb-8 font-medium leading-relaxed pb-2">
              {t.heroSubtitle}
            </p>

            <div className="flex items-center gap-3 select-none text-zinc-600 border-t border-zinc-900/60 pt-6 w-fit">
              <div className="w-5 h-8 border-2 border-zinc-800 rounded-full flex justify-center p-0.5">
                <div className="w-1 h-2 bg-blue-500 rounded-full animate-wheel"></div>
              </div>
              <span className="text-[10px] tracking-widest font-bold uppercase">{t.scrollText}</span>
            </div>
          </motion.div>
        </div>

      </main>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-24 scroll-mt-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-3">{t.aboutTitle}</h2>
          <p className="text-gray-400 text-sm">{t.aboutSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#111113] border border-gray-900 rounded-2xl p-8 hover:border-gray-800 transition-all duration-300 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold mb-4 text-gray-100">{t.whoAmI}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {t.whoAmIDesc}
              </p>
            </div>
            <a 
              href="/Bilal_Ergen_CV.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-fit border border-blue-950 hover:bg-blue-900/10 text-blue-400 px-4 py-2 rounded-xl text-sm transition-all flex items-center gap-2 font-medium cursor-pointer"
            >
              {t.resumeBtn}
            </a>
          </div>

          <div className="bg-[#111113] border border-gray-900 rounded-2xl p-8 hover:border-gray-800 transition-all duration-300 shadow-sm">
            <h3 className="text-lg font-bold mb-6 text-gray-100">{t.eduExpTitle}</h3>
            
            <div className="border-l-2 border-blue-500 pl-4 mb-6">
              <h4 className="font-bold text-gray-200 text-sm">{t.uniName}</h4>
              <p className="text-blue-400 text-xs mt-0.5">{t.uniMajor}</p>
              <p style={{ contentVisibility: 'auto' }} className="text-gray-500 text-[11px] mt-1">{t.uniDate}</p>
            </div>

            <div className="border-l-2 border-blue-500 pl-4">
              <h4 className="font-bold text-gray-200 text-sm">{t.internName}</h4>
              <p className="text-blue-400 text-xs mt-0.5">{t.internRole}</p>
              <p className="text-gray-500 text-[11px] mt-1">{t.internDate}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-[#111113] border border-gray-900 rounded-2xl p-8 shadow-sm">
          <h3 className="text-lg font-bold mb-8 text-gray-100">{t.skillsTitle}</h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider mb-4 text-gray-400">Backend & DB</h4>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>Python</li>
                <li>C</li>
                <li>SQL (1NF / 2NF)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider mb-4 text-gray-400">Frontend</h4>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>React</li>
                <li>Tailwind CSS</li>
                <li>JavaScript</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider mb-4 text-gray-400">Tools & Core</h4>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>Data Automation</li>
                <li>AI / Voice Cloning</li>
                <li>Git & GitHub</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-24 scroll-mt-20">
        <h2 className="text-3xl font-bold text-center mb-16 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
          {t.proTitle}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          
          <Interactive3DCard 
            title={t.pro1Title}
            desc={t.pro1Desc}
            tags={["Python", "Automation"]}
          />

          <Interactive3DCard 
            title={t.pro2Title}
            desc={t.pro2Desc}
            tags={["AI / ML", "Data Architecture"]}
          />

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-24 scroll-mt-20 border-t border-gray-950">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">{t.contactTitle}</h2>
          <p className="text-gray-400 text-sm mb-8">{t.contactSubtitle}</p>
          
          <a 
            href="mailto:240206469@ostimteknik.edu.tr" 
            className="inline-block bg-[#111113] border border-gray-800 hover:border-blue-500 hover:text-blue-400 text-gray-200 font-mono text-sm md:text-base px-6 py-4 rounded-2xl transition-all duration-300 shadow-md group"
          >
            240206469@ostimteknik.edu.tr
            <span className="inline-block ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-12 text-xs text-gray-600 border-t border-gray-950/40">
        <p>{t.footer}</p>
      </footer>

      {/* Sağ Alttaki Canlı Mavi Yukarı Ok Butonu */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

    </div>
  );
}

export default App;