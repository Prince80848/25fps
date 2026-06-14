import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const servicesList = [
    { icon: 'fas fa-film', title: 'Film Production', desc: 'End-to-end film production for brands, agencies, and creators. From concept to delivery, we ensure cinematic quality and storytelling impact.', features: ['Script Development', 'Casting & Location', 'Full Crew Management', 'On-Set Direction'] },
    { icon: 'fas fa-book-open', title: 'Documentary Films', desc: 'Award-winning documentary production with a focus on authentic storytelling, research, and visual excellence.', features: ['Research & Writing', 'Interview Production', 'Narration & Voice-over', 'Archive Integration'] },
    { icon: 'fas fa-robot', title: 'AI Advertisement & Brand Films', desc: 'Next-gen advertising with AI-driven creative, dynamic video personalization, and data-powered brand storytelling.', features: ['AI Script Generation', 'Dynamic Personalization', 'A/B Video Testing', 'Performance Analytics'] },
    { icon: 'fas fa-music', title: 'Music Videos', desc: 'Visually stunning music videos for artists and labels, blending creative direction, performance, and post-production magic.', features: ['Concept & Mood Board', 'Choreography Support', 'Multi-Cam Shoots', 'VFX & Color Grade'] },
    { icon: 'fas fa-camera', title: 'Cinematography & Direction', desc: 'Professional DOPs and directors for commercials, films, and branded content. Every frame crafted for maximum impact.', features: ['Camera Planning', 'Lighting Design', 'Aerial & Drone', 'Specialty Rigs'] },
    { icon: 'fas fa-magic', title: 'Video Editing & Post-Production', desc: 'High-end editing, color grading, sound design, and VFX. We turn raw footage into polished, cinematic masterpieces.', features: ['Offline & Online Edit', 'Color Grading', 'Sound Design & Mix', 'Motion Graphics'] },
    { icon: 'fas fa-podcast', title: 'Podcast Production', desc: 'Studio-quality podcast production, editing, and distribution for brands, creators, and thought leaders.', features: ['Studio Recording', 'Remote Setup', 'Audio Mastering', 'Distribution Strategy'] },
    { icon: 'fas fa-share-alt', title: 'Digital & Social Media Content', desc: 'Short-form, viral, and branded content for all platforms. We help you stand out in the digital crowd.', features: ['Reels & Shorts', 'Trend Adaptation', 'Platform Optimization', 'Engagement Strategy'] },
    { icon: 'fas fa-mobile-alt', title: 'Vertical Series', desc: 'Mobile-first episodic content for Instagram, YouTube Shorts, and more. Designed for maximum engagement on every device.', features: ['Episode Planning', 'Vertical Framing', 'Serial Storytelling', 'Cross-Platform Publish'] },
    { icon: 'fas fa-chart-line', title: 'Social Media Management', desc: 'Comprehensive management of your video and photo content across all social channels. We plan, schedule, and analyze.', features: ['Content Calendar', 'Community Mgmt', 'Analytics & Reports', 'Growth Strategy'] },
]

const processSteps = [
    { icon: 'fas fa-lightbulb', title: 'Concept', desc: 'We ideate, research, and develop a creative brief tailored to your brand goals.' },
    { icon: 'fas fa-clipboard-list', title: 'Pre-Production', desc: 'Script, storyboard, casting, location scouting, and production planning.' },
    { icon: 'fas fa-video', title: 'Production', desc: 'On-set direction, cinematography, and professional crew execution.' },
    { icon: 'fas fa-wand-magic-sparkles', title: 'Post-Production', desc: 'Editing, color grading, sound design, VFX, and final delivery.' },
]

function AnimatedCounter({ end, label, icon, suffix = '' }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const hasAnimated = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true
                    const num = parseInt(end)
                    const duration = 2000
                    const step = Math.max(1, Math.floor(num / (duration / 16)))
                    let current = 0
                    const timer = setInterval(() => {
                        current += step
                        if (current >= num) { current = num; clearInterval(timer) }
                        setCount(current)
                    }, 16)
                }
            },
            { threshold: 0.5 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [end])

    return (
        <div ref={ref} className="flex flex-col items-center gap-3 group">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary-color)]/20 to-[var(--accent-color)]/10 flex items-center justify-center text-2xl text-[var(--primary-color)] border border-[var(--primary-color)]/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(255,107,53,0.3)]">
                <i className={icon}></i>
            </div>
            <span className="text-[3.5rem] font-black bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent leading-none max-md:text-[2.5rem]">
                {count}{suffix}
            </span>
            <span className="text-white/60 text-sm tracking-[2px] uppercase font-semibold">{label}</span>
        </div>
    )
}

export default function ServicesPage() {
    const [hoveredCard, setHoveredCard] = useState(null)

    return (
        <>
            {/* Hero */}
            <section className="min-h-[450px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69] flex items-center justify-center text-center px-5 py-28 relative overflow-hidden">
                {/* Animated bg orbs */}
                <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,107,53,0.12)_0%,transparent_70%)] rounded-full animate-[float_20s_ease-in-out_infinite] pointer-events-none"></div>
                <div className="absolute bottom-[-30%] left-[-5%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(247,184,1,0.08)_0%,transparent_70%)] rounded-full animate-[float_25s_ease-in-out_infinite_reverse] pointer-events-none"></div>

                <div className="max-w-[800px] animate-[fadeInUp_0.8s_ease-out] relative z-10">
                    <span className="inline-block px-5 py-2 mb-6 text-xs tracking-[3px] uppercase font-bold text-[var(--primary-color)] border border-[var(--primary-color)]/40 rounded-full bg-[var(--primary-color)]/10 animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
                        What We Offer
                    </span>
                    <h1 className="text-[3.5rem] font-bold tracking-[1.5px] bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent mb-5 max-md:text-[2.5rem] max-sm:text-[1.8rem]">
                        Our Expertise
                    </h1>
                    <p className="text-[1.2rem] text-white/70 max-w-[600px] mx-auto leading-relaxed max-md:text-base">
                        We deliver high-end, professional, and innovative media solutions for brands, agencies, and creators across every stage of production.
                    </p>
                </div>
            </section>

            {/* Service Cards Grid */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] max-md:px-5 max-md:py-16 max-sm:px-4">
                <div className="max-w-[1300px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-[3rem] font-bold mb-3 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2rem] max-sm:text-[1.5rem]">
                            Our Premium Services
                        </h2>
                        <p className="text-white/60 text-lg max-md:text-base">End-to-end solutions for every creative need</p>
                    </div>

                    <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-5">
                        {servicesList.map((s, i) => (
                            <div
                                key={i}
                                className={`relative bg-[rgba(15,18,40,0.9)] border rounded-2xl p-8 transition-all duration-500 cursor-pointer group overflow-hidden max-sm:p-6 ${hoveredCard === i
                                        ? 'border-[var(--primary-color)]/60 shadow-[0_20px_60px_rgba(255,107,53,0.2)] -translate-y-2 scale-[1.01]'
                                        : 'border-white/10 hover:border-[var(--primary-color)]/30'
                                    }`}
                                onMouseEnter={() => setHoveredCard(i)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                {/* Glow background on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-[var(--primary-color)]/5 to-transparent rounded-2xl transition-opacity duration-500 ${hoveredCard === i ? 'opacity-100' : 'opacity-0'}`}></div>

                                {/* Number watermark */}
                                <span className="absolute top-4 right-6 text-[4rem] font-black text-white/[0.03] leading-none select-none pointer-events-none">
                                    {String(i + 1).padStart(2, '0')}
                                </span>

                                <div className="relative z-10">
                                    {/* Icon + Title */}
                                    <div className="flex items-center gap-4 mb-5">
                                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl transition-all duration-500 ${hoveredCard === i
                                                ? 'bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] text-white shadow-[0_8px_25px_rgba(255,107,53,0.4)] scale-110 rotate-[5deg]'
                                                : 'bg-[var(--primary-color)]/10 text-[var(--primary-color)] border border-[var(--primary-color)]/20'
                                            }`}>
                                            <i className={s.icon}></i>
                                        </div>
                                        <h3 className={`text-xl font-bold transition-colors duration-300 ${hoveredCard === i ? 'text-[var(--primary-color)]' : 'text-white'}`}>
                                            {s.title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <p className="text-white/60 leading-relaxed mb-5 text-[0.95rem]">{s.desc}</p>

                                    {/* Feature pills */}
                                    <div className="flex flex-wrap gap-2">
                                        {s.features.map((feat, j) => (
                                            <span
                                                key={j}
                                                className={`text-xs px-3 py-1.5 rounded-full font-medium tracking-wide transition-all duration-300 ${hoveredCard === i
                                                        ? 'bg-[var(--primary-color)]/15 text-[var(--primary-color)] border border-[var(--primary-color)]/30'
                                                        : 'bg-white/5 text-white/40 border border-white/10'
                                                    }`}
                                            >
                                                {feat}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Process */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#15142b] to-[#0a0e27] relative overflow-hidden max-md:px-5 max-md:py-16">
                <div className="max-w-[1100px] mx-auto">
                    <div className="text-center mb-20">
                        <span className="inline-block px-5 py-2 mb-5 text-xs tracking-[3px] uppercase font-bold text-[var(--accent-color)] border border-[var(--accent-color)]/30 rounded-full bg-[var(--accent-color)]/10">
                            How We Work
                        </span>
                        <h2 className="text-[3rem] font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2rem] max-sm:text-[1.5rem]">
                            Our Process
                        </h2>
                    </div>

                    {/* Timeline */}
                    <div className="grid grid-cols-4 gap-8 relative max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-6">
                        {/* Connecting line (desktop only) */}
                        <div className="absolute top-[52px] left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[var(--primary-color)]/20 via-[var(--primary-color)]/40 to-[var(--primary-color)]/20 max-md:hidden"></div>

                        {processSteps.map((step, i) => (
                            <div key={i} className="flex flex-col items-center text-center group relative">
                                {/* Step number circle */}
                                <div className="w-[104px] h-[104px] rounded-full bg-gradient-to-br from-[rgba(255,107,53,0.15)] to-[rgba(247,184,1,0.08)] border-2 border-[var(--primary-color)]/30 flex items-center justify-center mb-6 relative z-10 transition-all duration-500 group-hover:border-[var(--primary-color)] group-hover:shadow-[0_0_30px_rgba(255,107,53,0.25)] group-hover:scale-110">
                                    <div className="w-[80px] h-[80px] rounded-full bg-gradient-to-br from-[var(--primary-color)]/20 to-[var(--accent-color)]/10 flex items-center justify-center">
                                        <i className={`${step.icon} text-3xl text-[var(--primary-color)] transition-transform duration-300 group-hover:scale-110`}></i>
                                    </div>
                                    {/* Step number badge */}
                                    <span className="absolute -top-1 -right-1 w-7 h-7 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-full flex items-center justify-center text-xs font-bold text-white shadow-[0_4px_12px_rgba(255,107,53,0.4)]">
                                        {i + 1}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--primary-color)] transition-colors duration-300">{step.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed max-w-[220px]">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#0a0e27] to-[#1a1f3a] max-md:px-5 max-md:py-16">
                <div className="max-w-[1000px] mx-auto grid grid-cols-4 gap-10 max-md:grid-cols-2 max-md:gap-8 max-sm:grid-cols-2 max-sm:gap-6">
                    <AnimatedCounter end="12" suffix="+" label="Projects" icon="fas fa-film" />
                    <AnimatedCounter end="50" suffix="+" label="Clients" icon="fas fa-users" />
                    <AnimatedCounter end="100" suffix="%" label="Satisfaction" icon="fas fa-heart" />
                    <AnimatedCounter end="5" suffix="+" label="Years" icon="fas fa-award" />
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-[50px] relative overflow-hidden max-md:px-5 max-md:py-16">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-color)] to-[#ff8c42]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1)_0%,transparent_60%)]"></div>
                <div className="max-w-[650px] mx-auto text-center relative z-10">
                    <h2 className="text-[2.8rem] font-bold text-white mb-5 leading-tight max-md:text-[2rem] max-sm:text-[1.5rem]">
                        Ready to Start Your<br />Next Project?
                    </h2>
                    <p className="text-white/90 text-lg mb-10 max-md:text-base">
                        Let's bring your vision to life with our professional production services
                    </p>
                    <div className="flex items-center justify-center gap-4 max-sm:flex-col">
                        <Link to="/contact" className="inline-flex items-center gap-2 py-4 px-10 bg-white text-[var(--primary-color)] font-bold rounded-full text-lg no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
                            <span>Get In Touch</span>
                            <i className="fas fa-arrow-right text-sm"></i>
                        </Link>
                        <Link to="/portfolio" className="inline-flex items-center gap-2 py-4 px-10 bg-transparent text-white font-bold rounded-full text-lg no-underline border-2 border-white/40 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-white">
                            <span>View Our Work</span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}
