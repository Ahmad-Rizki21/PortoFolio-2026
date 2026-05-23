import React, { useEffect, useRef } from 'react';
import { Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';

const projectsData = [
  {
    id: 1,
    title: "HRMS Narwasthu HRIS",
    image: "/assets/Project/Picture1.jpg",
    tags: ["INFRASTRUCTURE", "DOCKER, PHP, REACT.js"],
    shortDesc: "Building a scalable containerized architecture for high-traffic enterprise applications.",
    content: `
      Sistem HR untuk melakukan Presensi, Managemant Pegawai, Lembur, Cuti, Izin dan masih banyak lagi, system ini di bangaun
      karena kebutuhan di berbagai perusahaan yang mengutamanakan Flexibility, Scalability dan Keamanan data.
      Narwasthu Ontime adalah satau satunya Platform yang di bangun untuk tujuan tersebut.
    `
  },
  {
    id: 2,
    title: "Website and Blog AJN",
    image: "/assets/Project/Screenshot 2026-02-26 011950.png",
    tags: ["FULLSTACK", "REACT"],
    shortDesc: "A high-performance management system focused on speed and intuitive user experience.",
    content: `
      Website ajnusa yang memberikan informasi tentang PT. Artacomindo Jejaring Nusa, yang bergerak di bidang IT Communucation. 
      Website ini dibangun dengan menggunakan React.js dan Tailwind CSS.
      Website ini bertujuan untuk memberikan informasi tentang PT. Artacomindo Jejaring Nusa kepada masyarakat dan juga sebagai portofolio saya.
    `
  },
  {
    id: 3,
    title: "Portal Billing",
    image: "/assets/Project/Screenshot 2026-04-16 220741.png",
    tags: ["DEVOPS", "PYTHON, VUEJS, MYSQL, XENDIT"],
    shortDesc: "Apps billing Invoiceing Automation",
    content: `
      Aplikasi Portal Billing untuk melakukan managemant pelanggan FTTH (Fiber To The Home) yang terintegrasi langsung dengan payment gateway Xendit.
      Memudahkan pelanggan untuk melakukan pembayaran tagihan dan juga memudahkan admin untuk melakukan managemant pelanggan dan invoice secara otomatis,
      dengan menggunakan docker, saya dapat dengan mudah meneploy aplikasi ini ke server dan juga dapat dengan mudah melakukan rollback jika terjadi kesalahan.
    `
  },
  {
    id: 4,
    title: "Data Analytics",
    image: "/assets/Project/Screenshot 2026-05-23 180223.png",
    tags: ["DATA", "LARAVEL"],
    shortDesc: "Managemant Customer Data",
    content: `
      Platform yang bertujuan mencatat data SDWAN customer Artacom yang terstruktur, dan memudahkan admin untuk melakukan managemant pelanggan dan data mereka.
      dengan menggunakan Laravel, saya dapat dengan mudah mengelola data pelanggan dan juga data mereka.
    `
  },
  {
    id: 5,
    title: "Web Jelantik",
    image: "/assets/Project/Screenshot 2026-05-23 184806.png",
    tags: ["WEB"],
    shortDesc: "Website jelantik information communication",
    content: `
      Website jelantik bertujuan untuk menginformasikan tentang layanan dari Artacomindo Jejaring Nusa, yang bertujuan memberitahu pelanggan FTTH
      tentang layanan yang tersedia dengan menggunakan ReactJS, saya dapat dengan mudah mengelola data pelanggan dan juga data mereka.
    `
  }
];

const certificatesData = [
  {
    id: 1,
    title: "AWS Generative AI Learning Plan",
    issuer: "Amazon Web Services",
    year: "2026",
    image: "/assets/Sertifikat/AWS.jpg"
  },
  {
    id: 2,
    title: "Microsoft Azure Developer Associate",
    issuer: "Microsoft",
    year: "2023",
    image: "/assets/Sertifikat/Microsoft.jpg"
  },
  {
    id: 3,
    title: "Mikrotik Certified Network Associate (MTCNA)",
    issuer: "Mikrotik Academy",
    year: "2022",
    image: "/assets/Sertifikat/MTCNA - Mikrotik.jpg"
  },
  {
    id: 4,
    title: "Google Developer Certificate",
    issuer: "Google",
    year: "2026",
    image: "/assets/Sertifikat/googleDev.jpg"
  },
  {
    id: 5,
    title: "Linux Administrator",
    issuer: "IDN",
    year: "2023",
    image: "/assets/Sertifikat/LINUX -IDN.jpg"
  },
  {
    id: 6,
    title: "Programming Languages",
    issuer: "CodeCamp",
    year: "2022",
    image: "/assets/Sertifikat/CodeCamp - Programming Lan.jpg"
  },
  {
    id: 7,
    title: "Advanced Professional Certificate",
    issuer: "Tech Academy",
    year: "2024",
    image: "/assets/Sertifikat/1777866148722.jpg"
  }
];

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-md border-b border-primary">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-desktop py-6">
        <Link to="/" className="font-display-lg text-body-lg font-extrabold tracking-tighter text-primary">AHMAD.DEV</Link>
        <div className="hidden md:flex gap-10 items-center">
          <Link className="font-body-md text-body-md uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-200" to="/#work">Work</Link>
          <Link className="font-body-md text-body-md uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-200" to="/#expertise">Expertise</Link>
          <Link className="font-body-md text-body-md uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-200" to="/#devops">DevOps</Link>
          <Link className="font-body-md text-body-md uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-200" to="/#certificates">Awards</Link>
          <Link className="font-body-md text-body-md uppercase tracking-widest text-secondary hover:text-primary transition-colors duration-200" to="/#contact">Contact</Link>
          <div className="flex gap-4 items-center mr-4">
            <a href="https://www.instagram.com/amad.dyk/?hl=af" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors duration-200 flex items-center justify-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
            </a>
            <a href="https://www.facebook.com/share/1CRowUfVMo/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors duration-200 flex items-center justify-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
            </a>
            <a href="https://github.com/Ahmad-Rizki21" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors duration-200 flex items-center justify-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg>
            </a>
            <a href="https://wa.me/628986937819" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary transition-colors duration-200 flex items-center justify-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.371-.025-.52-.075-.148-.669-1.611-.916-2.205-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"></path></svg>
            </a>
          </div>
          <button className="border border-primary px-6 py-2 uppercase tracking-widest font-label-caps text-label-caps hover:bg-primary hover:text-on-primary transition-all duration-200">Resume</button>
        </div>
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}

function Home() {
  const rootRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Hash scrolling logic
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    const moveX = (clientX - centerX) / 20;
    const moveY = (clientY - centerY) / 20;
    
    const imgX = (clientX - centerX) / 40;
    const imgY = (clientY - centerY) / 40;

    if (rootRef.current) {
        rootRef.current.style.setProperty('--hero-mouse-x', `${moveX}px`);
        rootRef.current.style.setProperty('--hero-mouse-y', `${moveY}px`);
        rootRef.current.style.setProperty('--hero-img-x', `${-imgX}px`);
        rootRef.current.style.setProperty('--hero-img-y', `${-imgY}px`);
    }
  };

  const handleScroll = () => {
    const scrollPos = window.pageYOffset;
    const parallaxBg = document.getElementById('parallax-bg-text');
    if (parallaxBg) {
        const baseShift = scrollPos * 0.2;
        parallaxBg.style.transform = `translateX(${baseShift}px) translate(var(--hero-mouse-x), var(--hero-mouse-y))`;
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={rootRef} className="root-wrapper" onMouseMove={handleMouseMove}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden" id="hero">
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <div className="mouse-parallax-text text-[18vw] font-black text-surface-container-highest/20 whitespace-nowrap absolute left-0 top-1/2 -translate-y-1/2 uppercase" id="parallax-bg-text">
            AHMAD RIZKI DEVOPS ENGINEER
          </div>
        </div>
        <div className="container mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
          <div className="md:col-span-7 flex flex-col justify-center">
            <h1 className="reveal font-display-lg text-headline-lg-mobile md:text-display-lg mb-6">
              Ahmad Rizki<span className="block text-primary/40">—Software Dev & DevOps</span>
            </h1>
            <p className="reveal font-body-lg text-body-lg text-secondary max-w-xl mb-10">
              Building scalable infrastructures and seamless digital experiences with architectural precision and high-performance code.
            </p>
            <div className="reveal flex gap-stack-md">
              <Link className="btn-slide-hover bg-primary text-on-primary px-10 py-5 font-label-caps text-label-caps uppercase tracking-widest border border-primary block w-fit" to="/#work">View Projects</Link>
            </div>
          </div>
          <div className="md:col-span-5 relative mt-10 md:mt-0">
            <div className="reveal-scale aspect-[3/4] border-2 border-primary relative overflow-hidden group">
              <img alt="Ahmad Rizki Portrait" className="mouse-parallax-img w-full h-full object-cover transition-all duration-700" src="/assets/images/AHMAD2026.jpeg" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Slider */}
      <section className="py-20 border-y border-primary bg-surface overflow-hidden">
        <div className="infinite-scroll gap-20 items-center">
          {[...Array(2)].map((_, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-10">
                <img alt="VueJS" className="h-10 w-auto opacity-10" src="/assets/icons/Vue.png" />
                <span className="font-display-lg text-headline-lg opacity-10">VUEJS</span>
              </div>
              <div className="flex items-center gap-10">
                <img alt="ReactJS" className="h-10 w-auto filter grayscale" src="/assets/icons/React.jpg" />
                <span className="font-display-lg text-headline-lg">REACTJS</span>
              </div>
              <div className="flex items-center gap-10">
                <img alt="NodeJS" className="h-10 w-auto opacity-10" src="/assets/icons/NodeJS.png" />
                <span className="font-display-lg text-headline-lg opacity-10">NODEJS</span>
              </div>
              <div className="flex items-center gap-10">
                <span className="font-display-lg text-headline-lg">MYSQL</span>
              </div>
              <div className="flex items-center gap-10">
                <img alt="Docker" className="h-10 w-auto opacity-10 filter grayscale" src="/assets/icons/docker.jpg" />
                <span className="font-display-lg text-headline-lg opacity-10">DOCKER</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto section-reveal" id="expertise">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-4 reveal-left">
            <p className="font-label-caps text-label-caps text-primary mb-4">01 // ORIGIN</p>
            <h2 className="font-headline-lg text-headline-md mb-8">Architectural Roots.</h2>
          </div>
          <div className="md:col-span-8 reveal">
            <p className="font-body-lg text-body-lg text-secondary mb-10 leading-relaxed">
              Ahmad Rizki, alumni TKJ SMK Negeri 1 Kota Bekasi, memulai kariernya di bidang jaringan, hardware dan software. Perjalanan ini secara alami berkembang ke dunia infrastructure-as-code dan pengembangan perangkat lunak tingkat tinggi.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-8 border border-primary bg-surface-container-low group hover:bg-primary transition-all duration-500 transform hover:-translate-y-4">
                <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-on-primary transition-colors">Current Role</h3>
                <p className="font-body-md text-body-md text-secondary group-hover:text-on-primary/80 transition-colors">
                  Saat ini bekerja untuk PT. Artacomindo Jejaring Nusa, sebagai Software Engineer dan DevOps Engineer.
                </p>
              </div>
              <div className="p-8 border border-primary bg-surface-container-low group hover:bg-primary transition-all duration-500 transform hover:-translate-y-4">
                <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-on-primary transition-colors">Education</h3>
                <p className="font-body-md text-body-md text-secondary group-hover:text-on-primary/80 transition-colors">
                  Tempat pendidikan saya adalah SMK Negeri 1 Kota Bekasi, jurusan Teknik Komputer dan Jaringan. Jurusan ini membekali saya dengan pengetahuan dan keterampilan dalam bidang jaringan komputer, perangkat keras, perangkat lunak, dan teknologi informasi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DevOps Mastery Section */}
      <section className="bg-primary text-on-primary py-section-gap section-reveal" id="devops">
        <div className="px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="reveal-left">
              <p className="font-label-caps text-label-caps text-on-primary/60 mb-4">02 // DEVOPS</p>
              <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg uppercase">System Mastery</h2>
            </div>
            <p className="reveal max-w-md text-on-primary/70 font-body-md mt-6 md:mt-0">
              Mastering the bridge between development and operations to ensure rapid, reliable, and automated delivery pipelines.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-on-primary/20">
            <div className="reveal-scale p-10 border-b md:border-b-0 md:border-r border-on-primary/20 hover:bg-on-primary/10 transition-colors group">
              <h3 className="font-headline-md text-headline-md mb-4 mt-8">Infrastructure</h3>
              <p className="font-body-md text-on-primary/60">Keahlian dalam kontainerisasi Docker dan orkestrasi cloud, menyederhanakan arsitektur yang kompleks menjadi lingkungan yang portabel dan terukur.</p>
            </div>
            <div className="reveal-scale p-10 border-b md:border-b-0 md:border-r border-on-primary/20 hover:bg-on-primary/10 transition-colors group">
              <h3 className="font-headline-md text-headline-md mb-4 mt-8">CI/CD Pipelines</h3>
              <p className="font-body-md text-on-primary/60">Otomatisasi siklus hidup aplikasi dari penulisan kode hingga tahap produksi, memastikan pembaruan sistem berjalan mulus tanpa henti (zero-downtime).</p>
            </div>
            <div className="reveal-scale p-10 hover:bg-on-primary/10 transition-colors group">
              <h3 className="font-headline-md text-headline-md mb-4 mt-8">Version Control</h3>
              <p className="font-body-md text-on-primary/60">Implementasi alur kerja dan strategi branching Git tingkat lanjut untuk menjaga integritas kode dan efisiensi kolaborasi di dalam tim.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates & Awards Section */}
      <section className="py-section-gap bg-surface section-reveal" id="certificates">
        <div className="px-margin-desktop max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-16 reveal">
            <div>
              <p className="font-label-caps text-label-caps text-primary mb-4">03 // ACHIEVEMENTS</p>
              <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg uppercase">Certificates</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certificatesData.map((cert) => (
              <div key={cert.id} className="bg-white border border-primary p-6 reveal-scale">
                <div className="aspect-[4/3] bg-surface-container mb-6 overflow-hidden group">
                  <img alt={cert.title} className="w-full h-full object-cover grayscale-0 group-hover:grayscale transition-all duration-500 hover:scale-105" src={cert.image} />
                </div>
                <h3 className="font-headline-md text-body-lg mb-2">{cert.title}</h3>
                <p className="font-label-caps text-label-caps text-secondary uppercase">{cert.issuer} // {cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto section-reveal" id="work">
        <div className="flex justify-between items-baseline mb-20 reveal">
          <h2 className="font-display-lg text-headline-lg">Selected Work.</h2>
          <p className="font-label-caps text-label-caps text-secondary">PROJECTS 2023 — 2024</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projectsData.map((project) => (
            <Link to={`/project/${project.id}`} key={project.id} className="reveal-scale group project-card relative block">
              <div className="hard-shadow absolute inset-0 bg-primary z-0 opacity-100 transition-opacity duration-300"></div>
              <div className="card-content bg-white border border-primary p-6 relative z-10 h-full flex flex-col">
                <div className="aspect-video mb-6 overflow-hidden bg-surface-container shrink-0">
                  <img className="w-full h-full object-cover grayscale-0 group-hover:grayscale group-hover:scale-105 transition-all duration-700" src={project.image} alt={project.title} />
                </div>
                <p className="font-label-caps text-label-caps text-primary mb-2">{project.tags.join(" // ")}</p>
                <h3 className="font-headline-md text-headline-md mb-4 leading-tight">{project.title}</h3>
                <p className="font-body-md text-secondary mb-6 grow">{project.shortDesc}</p>
                <span className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest group-hover:translate-x-2 transition-transform shrink-0">
                  View Details <span className="material-symbols-outlined">arrow_forward</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto section-reveal" id="contact">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="reveal-left">
            <p className="font-label-caps text-label-caps text-primary mb-4">04 // GET IN TOUCH</p>
            <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg mb-8 uppercase">Let's Work<br/>Together.</h2>
            <p className="font-body-lg text-body-lg text-secondary mb-10 leading-relaxed max-w-md">
              Tertarik untuk berkolaborasi atau memiliki proyek yang ingin didiskusikan? Jangan ragu untuk menghubungi saya.
            </p>
          </div>
          <div className="reveal flex flex-col justify-center">
            <form action="https://formsubmit.co/ahmad@ajnusa.com" method="POST" className="flex flex-col gap-6">
              <div>
                <label className="font-label-caps text-label-caps text-secondary block mb-2">NAME</label>
                <input type="text" name="name" required className="w-full border-b border-primary/30 bg-transparent py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="font-label-caps text-label-caps text-secondary block mb-2">EMAIL</label>
                <input type="email" name="email" required className="w-full border-b border-primary/30 bg-transparent py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="font-label-caps text-label-caps text-secondary block mb-2">MESSAGE</label>
                <textarea rows="4" name="message" required className="w-full border-b border-primary/30 bg-transparent py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="btn-slide-hover bg-primary text-on-primary px-10 py-5 font-label-caps text-label-caps uppercase tracking-widest border border-primary w-fit mt-4">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find(p => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <div className="container mx-auto px-margin-desktop py-section-gap"><h1 className="font-headline-lg text-headline-lg">Project Not Found</h1><Link to="/">Go Back</Link></div>;

  return (
    <div className="container mx-auto px-margin-desktop pt-40 pb-20 max-w-4xl min-h-screen">
      <button onClick={() => navigate(-1)} className="mb-10 font-label-caps text-label-caps uppercase tracking-widest hover:underline flex items-center gap-2">
        <span className="material-symbols-outlined">arrow_back</span> Back to Portfolio
      </button>

      <p className="font-label-caps text-label-caps text-primary mb-4">{project.tags.join(" // ")}</p>
      <h1 className="font-display-lg text-display-lg mb-10 leading-none tracking-tighter">{project.title}</h1>
      
      <div className="aspect-video mb-10 border-2 border-primary overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-lg max-w-none font-body-lg text-secondary">
        {project.content.split('\n').map((paragraph, idx) => (
          <p key={idx} className="mb-6">{paragraph.trim()}</p>
        ))}
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();
  
  useEffect(() => {
    // Reveal IntersectionObserver logic mapped across the entire app
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, observerOptions);
    
    // Using setTimeout to ensure elements are mounted before observing
    const timeoutId = setTimeout(() => {
      document.querySelectorAll('.reveal, .reveal-scale, .reveal-left').forEach((el) => {
          const parent = el.closest('.grid, footer, div, section');
          const siblings = parent ? Array.from(parent.querySelectorAll('.reveal, .reveal-scale, .reveal-left')) : [];
          const sibIndex = siblings.indexOf(el);
          if (sibIndex !== -1) {
              el.style.transitionDelay = `${sibIndex * 150}ms`;
          }
          revealObserver.observe(el);
      });
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      revealObserver.disconnect();
    };
  }, [location.pathname]);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
      <footer className="bg-primary text-on-primary py-20 px-margin-desktop border-t border-primary">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-end gap-stack-md">
          <div className="flex flex-col gap-6 reveal-left">
            <span className="font-headline-md text-headline-md text-on-primary">AMAD.DEV | DYK PROJECTS</span>
            <p className="font-label-caps text-label-caps text-on-primary/60 uppercase">© 2026 AHMAD RIZKI. BUILT WITH PRECISION.</p>
          </div>
          <div className="flex gap-8 reveal">
            <a className="font-label-caps text-label-caps text-on-primary hover:underline transition-opacity" href="https://www.instagram.com/amad.dyk/?hl=af" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="font-label-caps text-label-caps text-on-primary hover:underline transition-opacity" href="https://www.facebook.com/share/1CRowUfVMo/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="font-label-caps text-label-caps text-on-primary hover:underline transition-opacity" href="https://github.com/Ahmad-Rizki21" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="font-label-caps text-label-caps text-on-primary hover:underline transition-opacity" href="https://wa.me/628986937819" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
