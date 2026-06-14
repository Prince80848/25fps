import { useState, useEffect, useCallback, useRef } from 'react'

const slides = [
    '/images/HOME IMAGE 4.png',
    '/images/home image 1.JPG',
    '/images/Home image 3.jpg',
    '/images/home image 2.jpg',
    
    
]

const services = [
    { icon: 'fas fa-video', title: 'Film & AI Video', desc: 'Professional film production, cinematography, and video editing services for all your creative needs.', img: '/images/video.png' },
    { icon: 'fas fa-microphone', title: 'Podcast & Interview', desc: 'High-quality podcast production, audio recording, and professional interview services with expert editing.', img: '/images/podcast.png' },
    { icon: 'fas fa-music', title: 'Music Video', desc: 'Original music composition, sound design, and creative audio solutions tailored to your brand.', img: '/images/podcast.png' },
    { icon: 'fas fa-laptop', title: 'Edit & Post-Production', desc: 'Social media content creation, digital marketing videos, and optimized content for all platforms.', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop' },
]

const portfolioItems = [
    { type: 'video', src: '/Videos/video6284810319793495896.mp4', title: 'Professional Video Production', category: 'Film & AI Video' },
    { type: 'video', src: '/Videos/podcast video.mp4', title: 'Podcast Production', category: 'Audio & Interview' },
    { type: 'video', src: '/Videos/music.mp4', title: 'Music Video Production', category: 'Creative Content', large: true },
    { type: 'image', src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop', title: 'Digital Marketing Content', category: 'Social Media' },
    { type: 'video', src: '/Videos/doc.mp4', title: 'Documentary Series', category: 'Documentary' },
    { type: 'video', src: '/Videos/docum.mp4', title: 'Commercial Advertising', category: 'Brand Content', large: true },
    { type: 'video', src: '/Videos/docum.mp4', title: 'Corporate Event Coverage', category: 'Events' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=600&h=400&fit=crop', title: 'Photography Collection', category: 'Photography' },
    { type: 'image', src: '/images/events.jpg', title: 'Events Showcase', category: 'Event Production' },
    { type: 'image', src: '/images/music videos.jpg', title: 'Music Video Production', category: 'Music Production' },
    { type: 'image', src: '/images/documentary.jpg', title: 'Documentary Special', category: 'Documentary' },
    { type: 'video', src: '/Videos/AI videos.mp4', title: 'AI Generated Videos', category: 'Film & AI Video' },
]

const founders = [
    {
        name: 'Nikhil Kumar', role: 'Founder & Filmmaker', img: '/images/nikhil.jpeg',
        bio: [
            'With a passion for storytelling and visual excellence, I specialize in creating compelling film and video content that captivates audiences. My journey in journalism and production has equipped me with the technical expertise and creative vision to bring any project to life.',
            'From concept to final delivery, I ensure every frame tells a story. Whether it\'s documentary filmmaking, commercial production, or creative content creation, I\'m dedicated to delivering exceptional quality and innovative solutions.',
            'My approach combines artistic direction with technical precision, ensuring that each project reflects the highest standards of professional filmmaking. Let\'s create something extraordinary together.',
        ],
        skills: ['Cinematography', 'Video Editing', 'Documentary', 'Post-Production', 'Color Grading', 'Sound Design'],
    },
    {
        name: 'Anushka Singh', role: 'Founder & Content Creator', img: '/images/anushka.jpeg',
        bio: [
            'At 25FPS Film Production, I specialize in crafting captivating visual stories that leave a lasting impact. Combining scriptwriting, video editing, and creative direction, I bring ideas to life in a way that is both cinematic and engaging. I also manage social media strategy to ensure every project reaches and resonates with the right audience. With a focus on content creation, storytelling, and digital engagement, I strive to produce work that is innovative, meaningful, and visually striking.',
        ],
        skills: ['Cinematography', 'Video Editing', 'Documentary', 'Post-Production', 'Color Grading', 'Sound Design'],
    },
]

const clientLogos = [
    { src: '/logo/apollo-hospitals-apollo-hospital-indraprastha-apollo-hospital-dhaka-health-care-india.jpg', alt: 'Apollo Hospitals' },
    { src: '/logo/Groww_app_logo.png', alt: 'Groww' },
    { src: '/logo/goodscore.png', alt: 'GoodScore' },
    { src: '/logo/kukutv-logo.png', alt: 'Kuku TV' },
    { src: '/logo/Saregama_logo.png', alt: 'Saregama' },
    { src: '/logo/7qnagcoZ.jpg', alt: 'Client Logo' },
    { src: '/logo/iKnsWxps_400x400.jpg', alt: 'Client Logo' },
    { src: '/logo/Logos-Our-Collaborators-4.png', alt: 'Collaborators' },
    { src: '/logo/image.webp', alt: 'Collaborators' },
    { src: '/logo/images.jpeg', alt: 'Collaborators' },
    { src: '/logo/images.png', alt: 'Collaborators' },
    { src: '/logo/School Logo.jpg', alt: 'Collaborators' },
]

const SLIDE_DURATION = 8000

export default function HomePage() {
    const [slideIndex, setSlideIndex] = useState(0)
    const [progress, setProgress] = useState(0)
    const progressRef = useRef(null)
    const startTimeRef = useRef(Date.now())

    const nextSlide = useCallback(() => {
        setSlideIndex(i => (i + 1) % slides.length)
        setProgress(0)
        startTimeRef.current = Date.now()
    }, [])

    const prevSlide = useCallback(() => {
        setSlideIndex(i => (i - 1 + slides.length) % slides.length)
        setProgress(0)
        startTimeRef.current = Date.now()
    }, [])

    const goToSlide = useCallback((i) => {
        setSlideIndex(i)
        setProgress(0)
        startTimeRef.current = Date.now()
    }, [])

    // Auto-advance timer
    useEffect(() => {
        const timer = setInterval(nextSlide, SLIDE_DURATION)
        return () => clearInterval(timer)
    }, [nextSlide])

    // Progress bar animation
    useEffect(() => {
        const animate = () => {
            const elapsed = Date.now() - startTimeRef.current
            const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100)
            setProgress(pct)
            progressRef.current = requestAnimationFrame(animate)
        }
        progressRef.current = requestAnimationFrame(animate)
        return () => {
            if (progressRef.current) cancelAnimationFrame(progressRef.current)
        }
    }, [slideIndex])

    return (
        <>
            {/* Hero Carousel */}
            <section className="h-screen max-sm:h-[60vh] flex justify-center items-center text-center text-white overflow-hidden relative flex-col">
                <div className="w-full h-full relative bg-[#0a0e27]">
                    {slides.map((slide, i) => (
                        <div
                            key={i}
                            className={`w-full h-full absolute top-0 left-0 transition-opacity duration-[1200ms] ease-in-out ${i === slideIndex ? 'opacity-100' : 'opacity-0'}`}
                        >
                            <img
                                src={slide}
                                alt=""
                                className="w-full h-full object-cover"
                                loading={i === 0 ? "eager" : "lazy"}
                                fetchpriority={i === 0 ? "high" : "auto"}
                            />
                            {/* Subtle bottom gradient for dots visibility */}
                            <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-t from-[rgba(10,14,39,0.6)] to-transparent"></div>
                        </div>
                    ))}

                    {/* Controls */}
                    <button onClick={prevSlide} className="absolute top-1/2 -translate-y-1/2 left-10 w-[60px] h-[60px] flex items-center justify-center text-[1.5rem] text-white bg-[rgba(255,107,53,0.5)] border-2 border-white/40 cursor-pointer rounded-full z-10 transition-all duration-400 select-none backdrop-blur-[5px] hover:bg-[var(--primary-color)] hover:border-[var(--accent-color)] hover:scale-115 hover:shadow-[0_0_20px_rgba(255,107,53,0.6)] max-md:w-[50px] max-md:h-[50px] max-md:left-5">
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <button onClick={nextSlide} className="absolute top-1/2 -translate-y-1/2 right-10 w-[60px] h-[60px] flex items-center justify-center text-[1.5rem] text-white bg-[rgba(255,107,53,0.5)] border-2 border-white/40 cursor-pointer rounded-full z-10 transition-all duration-400 select-none backdrop-blur-[5px] hover:bg-[var(--primary-color)] hover:border-[var(--accent-color)] hover:scale-115 hover:shadow-[0_0_20px_rgba(255,107,53,0.6)] max-md:w-[50px] max-md:h-[50px] max-md:right-5">
                        <i className="fas fa-chevron-right"></i>
                    </button>

                    {/* Dots + Progress Bar */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
                        <div className="flex gap-[15px] bg-[rgba(0,0,0,0.3)] px-5 py-3 rounded-full backdrop-blur-[10px]">
                            {slides.map((_, i) => (
                                <span
                                    key={i}
                                    onClick={() => goToSlide(i)}
                                    className={`h-[14px] rounded-full cursor-pointer transition-all duration-400 border-2 border-[rgba(255,107,53,0.4)] ${i === slideIndex ? 'w-9 bg-[var(--primary-color)] border-[var(--accent-color)] rounded-[7px] shadow-[0_0_20px_rgba(255,107,53,0.7)] animate-[dotPulseActive_0.6s_ease]' : 'w-[14px] bg-white/40 hover:bg-[rgba(255,107,53,0.7)] hover:scale-120'}`}
                                ></span>
                            ))}
                        </div>
                        {/* Progress bar */}
                        <div className="w-[200px] h-[3px] bg-white/10 rounded-full overflow-hidden max-sm:w-[150px]">
                            <div
                                className="h-full bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] rounded-full transition-none"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="py-[100px] px-10 bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] relative max-md:py-[60px] max-md:px-5 max-sm:py-[50px] max-sm:px-[15px]">
                <div className="text-center mb-[70px] animate-[fadeInUp_0.8s_ease-out]">
                    <h2 className="text-[3.5rem] mb-[15px] font-bold tracking-[2px] bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2.2rem] max-sm:text-[1.8rem]">Our Services</h2>
                    <p className="text-[1.2rem] text-white/70 tracking-[1px] max-md:text-base max-sm:text-[0.9rem]">Premium Production & Creative Solutions</p>
                </div>
                <div className="grid grid-cols-4 gap-10 w-full max-w-[1400px] mx-auto max-lg:grid-cols-2 max-lg:gap-[30px] max-sm:grid-cols-1 max-sm:gap-5">
                    {services.map((s, i) => (
                        <div key={i} className="bg-[rgba(20,25,45,0.8)] border border-[rgba(255,107,53,0.2)] rounded-[15px] overflow-hidden transition-all duration-400 cursor-pointer flex flex-col h-full shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:border-[rgba(255,107,53,0.6)] hover:-translate-y-[15px] hover:shadow-[0_20px_50px_rgba(255,107,53,0.3)] hover:bg-[rgba(20,25,45,0.95)] group">
                            <div className="w-full h-[200px] relative overflow-hidden flex items-center justify-center max-sm:h-[150px]">
                                <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover object-center transition-transform duration-400 group-hover:scale-[1.08]" />
                                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(255,107,53,0.1)] to-[rgba(0,78,137,0.1)] transition-all duration-400 group-hover:from-[rgba(255,107,53,0.3)] group-hover:to-[rgba(0,78,137,0.3)]"></div>
                            </div>
                            <div className="p-10 px-[30px] flex-grow flex flex-col max-md:p-[30px] max-md:px-5 max-sm:p-[25px] max-sm:px-[15px]">
                                <div className="w-[60px] h-[60px] bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-xl flex items-center justify-center mb-5 text-[1.8rem] text-white shadow-[0_8px_20px_rgba(255,107,53,0.3)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-[5deg] group-hover:shadow-[0_12px_30px_rgba(255,107,53,0.5)] max-md:w-[50px] max-md:h-[50px] max-md:text-[1.5rem] max-sm:w-[45px] max-sm:h-[45px] max-sm:text-[1.3rem]">
                                    <i className={s.icon}></i>
                                </div>
                                <h3 className="text-[1.5rem] text-white mb-[15px] font-bold tracking-[1px] transition-colors duration-300 group-hover:text-[var(--primary-color)] max-md:text-[1.2rem] max-sm:text-[1.1rem]">{s.title}</h3>
                                <p className="text-[0.95rem] text-white/80 leading-relaxed mt-auto transition-colors duration-300 group-hover:text-white/95 max-md:text-[0.9rem] max-sm:text-[0.85rem]">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Portfolio */}
            <section className="min-h-screen py-[100px] px-[50px] bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] via-[#2d1b69] via-75% to-[#0f0f23] relative overflow-hidden max-md:py-[60px] max-md:px-5 max-sm:py-[50px] max-sm:px-[15px]">
                <div className="absolute -top-1/2 -right-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,107,53,0.15)_0%,transparent_70%)] rounded-full animate-[float_20s_ease-in-out_infinite]"></div>
                <div className="absolute -bottom-[30%] -left-[5%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,78,137,0.15)_0%,transparent_70%)] rounded-full animate-[float_25s_ease-in-out_infinite_reverse]"></div>

                <div className="text-center mb-20 animate-[fadeInUp_0.8s_ease-out] relative z-[2]">
                    <h2 className="text-[3rem] text-white mb-2.5 font-bold tracking-[2px] bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2.2rem] max-sm:text-[1.8rem]">Our Portfolio</h2>
                    <p className="text-[1.3rem] text-white/80 tracking-wider font-light max-md:text-base max-sm:text-[0.9rem]">Explore our latest projects and creative works</p>
                </div>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[30px] w-full max-w-[1400px] mx-auto auto-rows-[300px] relative z-[2] max-lg:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] max-lg:auto-rows-[280px] max-md:grid-cols-[repeat(2,1fr)] max-md:auto-rows-[220px] max-md:gap-[15px] max-sm:grid-cols-1 max-sm:auto-rows-[200px] max-sm:gap-3">
                    {portfolioItems.map((item, i) => (
                        <div key={i} className={`relative overflow-hidden rounded-[15px] cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-400 hover:-translate-y-2.5 hover:shadow-[0_15px_50px_rgba(255,107,53,0.3)] group ${item.large ? 'max-lg:row-span-1 lg:row-span-2' : ''}`}>
                            {item.type === 'video' ? (
                                <video
                                    className="w-full h-full object-cover object-center transition-transform duration-[600ms] block group-hover:scale-110"
                                    autoPlay muted loop playsInline
                                    controlsList="nodownload"
                                    onContextMenu={(e) => e.preventDefault()}
                                >
                                    <source src={item.src} type="video/mp4" />
                                </video>
                            ) : (
                                <img src={item.src} alt={item.title} loading="lazy" className="w-full h-full object-cover object-center transition-transform duration-[600ms] group-hover:scale-110" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,0,0,0.3)] to-[rgba(0,0,0,0.7)] flex items-center justify-center opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                                <div className="text-center text-white translate-y-5 transition-transform duration-400 group-hover:translate-y-0">
                                    <h3 className="text-[1.4rem] font-bold mb-2 max-md:text-[1.1rem] max-sm:text-base">{item.title}</h3>
                                    <p className="text-[0.95rem] text-white/90 mb-[15px] tracking-[1px] uppercase bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[0.8rem] max-sm:text-[0.7rem]">{item.category}</p>
                                    <span className="inline-flex items-center justify-center w-[50px] h-[50px] bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] text-white rounded-full text-[1.2rem] transition-all duration-300 hover:scale-115 hover:shadow-[0_8px_25px_rgba(255,107,53,0.5)]">
                                        <i className="fas fa-arrow-right"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About Sections */}
            {founders.map((f, idx) => (
                <section key={idx} className="py-[100px] px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] min-h-screen flex items-center justify-center max-md:py-[60px] max-md:px-[30px] max-sm:py-[50px] max-sm:px-5">
                    <div className="grid grid-cols-[1fr_1.2fr] gap-[60px] max-w-[1350px] w-full items-center max-lg:gap-10 max-md:grid-cols-1 max-md:gap-10 max-sm:gap-[30px]">
                        <div className="flex flex-col items-center text-center animate-[fadeInLeft_0.8s_ease-out]">
                            <div className="w-[300px] h-[350px] rounded-[20px] overflow-hidden mb-[30px] shadow-[0_20px_60px_rgba(255,107,53,0.3)] transition-all duration-400 border-2 border-[rgba(255,107,53,0.2)] relative hover:-translate-y-2.5 hover:shadow-[0_30px_80px_rgba(255,107,53,0.5)] hover:border-[rgba(255,107,53,0.6)] group max-lg:w-[280px] max-lg:h-[330px] max-md:w-[250px] max-md:h-[300px] max-sm:w-[200px] max-sm:h-[250px]">
                                <img src={f.img} alt={f.name} loading="lazy" className="w-full h-full object-cover object-center transition-transform duration-400 group-hover:scale-105" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <h3 className="text-[2.2rem] font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent tracking-[1px] animate-[fadeInUp_0.8s_ease-out_0.2s_both] max-lg:text-[2rem] max-md:text-[1.8rem] max-sm:text-[1.5rem]">{f.name}</h3>
                                <p className="text-base text-white/80 font-semibold tracking-[2px] uppercase relative inline-block pb-2.5 animate-[fadeInUp_0.8s_ease-out_0.3s_both] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-[50px] after:h-[3px] after:bg-gradient-to-r after:from-[var(--primary-color)] after:to-[var(--accent-color)] after:rounded-sm after:animate-[expandWidth_0.8s_ease-out_0.4s_both] max-md:text-[0.9rem] max-sm:text-[0.8rem]">{f.role}</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-[30px] animate-[fadeInRight_0.8s_ease-out]">
                            <div className="flex flex-col gap-[15px]">
                                {f.bio.map((p, j) => (
                                    <p key={j} className="text-base text-white/85 leading-[1.8] tracking-wider animate-[fadeInUp_0.8s_ease-out] max-lg:text-[0.95rem] max-md:text-[0.9rem] max-sm:text-[0.85rem]" style={{ animationDelay: `${0.2 + j * 0.1}s`, animationFillMode: 'both' }}>{p}</p>
                                ))}
                            </div>
                            <div className="flex flex-wrap gap-3 animate-[fadeInUp_0.8s_ease-out_0.5s_both]">
                                {f.skills.map(skill => (
                                    <span key={skill} className="inline-block py-2.5 px-5 bg-gradient-to-br from-[rgba(255,107,53,0.15)] to-[rgba(247,184,1,0.15)] border border-[rgba(255,107,53,0.4)] rounded-[25px] text-white/90 text-[0.9rem] font-semibold tracking-wider cursor-default transition-all duration-300 hover:from-[rgba(255,107,53,0.3)] hover:to-[rgba(247,184,1,0.3)] hover:border-[rgba(255,107,53,0.6)] hover:-translate-y-[3px] hover:shadow-[0_8px_20px_rgba(255,107,53,0.2)] max-md:text-[0.85rem] max-md:py-2 max-md:px-4 max-sm:text-[0.75rem] max-sm:py-1.5 max-sm:px-3">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* Clients */}
            <section className="py-[100px] px-[50px] bg-gradient-to-br from-[var(--dark-bg)] to-[#1a1f3a] relative overflow-hidden max-lg:py-20 max-lg:px-10 max-md:py-[60px] max-md:px-[30px] max-sm:py-10 max-sm:px-5">
                <div className="absolute -top-1/2 -right-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,107,53,0.1)_0%,transparent_70%)] rounded-full pointer-events-none"></div>
                <div className="absolute -bottom-[30%] -left-[5%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(247,184,1,0.08)_0%,transparent_70%)] rounded-full pointer-events-none"></div>

                <div className="text-center mb-20 relative z-[2]">
                    <h2 className="text-[3rem] text-white mb-2.5 font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-lg:text-[2.5rem] max-md:text-[2rem] max-sm:text-[1.6rem]">Our Clients</h2>
                    <p className="text-[1.1rem] text-white/70 max-md:text-base">Proud to work with industry leaders and innovative brands</p>
                </div>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-[30px] items-center justify-items-center max-w-[1400px] mx-auto relative z-[2] max-lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] max-lg:gap-[25px] max-md:grid-cols-3 max-md:gap-5 max-sm:grid-cols-2 max-sm:gap-[15px]">
                    {clientLogos.map((logo, i) => (
                        <div key={i} className="relative flex items-center justify-center h-[160px] w-full bg-gradient-to-br from-white/5 to-white/[0.02] p-5 rounded-2xl border border-[rgba(255,107,53,0.3)] transition-all duration-400 cursor-pointer overflow-hidden hover:bg-gradient-to-br hover:from-[rgba(255,107,53,0.15)] hover:to-[rgba(247,184,1,0.08)] hover:border-[rgba(255,107,53,0.6)] hover:-translate-y-3 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(255,107,53,0.2),inset_0_1px_0_rgba(255,255,255,0.2)] group max-lg:h-[140px] max-md:h-[120px] max-md:p-[15px] max-sm:h-[100px] max-sm:p-2.5 before:content-[''] before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent before:transition-[left] before:duration-500 before:z-[1] hover:before:left-full">
                            <img src={logo.src} alt={logo.alt} loading="lazy" className="max-w-[90%] max-h-[90%] object-contain transition-all duration-400 relative z-[2] brightness-110 saturate-[1.1] group-hover:scale-[1.12] group-hover:rotate-[2deg] group-hover:drop-shadow-[0_10px_20px_rgba(255,107,53,0.3)]" />
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}
