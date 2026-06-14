import { Link } from 'react-router-dom'

const aboutBlocks = [
    { icon: 'fas fa-film', title: 'Who We Are', text: '25FPS Film Production is a film-focused production company creating cinematic and digital visual content. Rooted in filmmaking, the studio works across narrative films and brand-driven projects with a strong emphasis on storytelling, visual composition, and execution quality.' },
    { icon: 'fas fa-clapperboard', title: 'Our Process', text: 'The company is involved in the complete production process from concept development and pre-production planning to shoot execution and post-production. Projects include documentary films, short films, advertisements, and branded narratives, developed with a clear creative direction and technical discipline.' },
    { icon: 'fas fa-video', title: 'Digital Content', text: '25FPS Film Production produces structured video content for digital platforms. This includes podcasts, vertical-format videos, reels, and platform-specific visuals, all designed to retain cinematic quality while meeting digital performance requirements.' },
]

const values = [
    { icon: 'fas fa-lightbulb', title: 'Creativity', desc: 'We push creative boundaries and develop innovative storytelling approaches for every project.', color: 'from-amber-500/20 to-orange-500/10' },
    { icon: 'fas fa-users', title: 'Collaboration', desc: 'We work closely with our clients and partners to bring their vision to life authentically.', color: 'from-blue-500/20 to-cyan-500/10' },
    { icon: 'fas fa-star', title: 'Quality', desc: 'Commitment to highest standards in cinematography, editing, and post-production excellence.', color: 'from-purple-500/20 to-pink-500/10' },
    { icon: 'fas fa-bolt', title: 'Innovation', desc: 'We embrace cutting-edge technology and AI-driven tools to stay ahead of the creative curve.', color: 'from-green-500/20 to-emerald-500/10' },
]

const founders = [
    {
        name: 'Nikhil Kumar', role: 'Founder & Filmmaker', img: '/images/nikhil.jpeg',
        bio: 'Specialized in creating compelling film and video content that captivates audiences. Expertise in cinematography, documentary filmmaking, and commercial production.',
        socials: [{ icon: 'fab fa-instagram', url: '#' }, { icon: 'fab fa-linkedin-in', url: '#' }],
    },
    {
        name: 'Anushka Singh', role: 'Founder & Content Creator', img: '/images/anushka.jpeg',
        bio: 'Expert in crafting captivating visual stories with a focus on scriptwriting, video editing, creative direction, and social media strategy.',
        socials: [{ icon: 'fab fa-instagram', url: '#' }, { icon: 'fab fa-linkedin-in', url: '#' }],
    },
    {
        name: 'Prince Raj', role: 'Developer', img: '/images/_aman image.JPG',
        bio: 'Brings technical expertise to the team, building digital products and platforms that showcase 25FPS\'s creative work to the world.',
        socials: [{ icon: 'fab fa-github', url: '#' }, { icon: 'fab fa-linkedin-in', url: '#' }],
    },
]

const milestones = [
    { year: '2020', title: 'Founded', desc: '25FPS Film Production was born — a shared dream to create cinematic excellence.' },
    { year: '2021', title: 'First Major Film', desc: 'Delivered our first full-scale production, setting the standard for creative storytelling.' },
    { year: '2022', title: 'Digital Expansion', desc: 'Added podcast, social media, and AI-driven content to our service portfolio.' },
    { year: '2023', title: '50+ Clients', desc: 'Crossed 50 happy clients including brands, agencies, and independent creators.' },
    { year: '2024', title: 'Going Global', desc: 'Expanded our reach working with international brands and cross-border content.' },
]

const specializations = [
    { icon: 'fas fa-camera', title: 'Narrative Films', desc: 'Short and feature films with cinematic production values.' },
    { icon: 'fas fa-film', title: 'Commercial Production', desc: 'High-impact brand campaigns and advertisements.' },
    { icon: 'fas fa-file-video', title: 'Documentary Films', desc: 'Authentic storytelling with powerful narratives.' },
    { icon: 'fas fa-podcast', title: 'Podcast & Video Content', desc: 'Structured digital content for all platforms.' },
    { icon: 'fas fa-music', title: 'Music Videos', desc: 'Cinematic music production with creative direction.' },
    { icon: 'fas fa-magic', title: 'Post-Production', desc: 'Editing, color grading, sound design, and VFX.' },
]

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className="min-h-[450px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69] flex items-center justify-center text-center px-5 py-28 relative overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,107,53,0.08)_0%,transparent_70%)] rounded-full animate-[float_20s_ease-in-out_infinite] pointer-events-none"></div>
                <div className="absolute bottom-[-25%] right-[-5%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(247,184,1,0.06)_0%,transparent_70%)] rounded-full animate-[float_25s_ease-in-out_infinite_reverse] pointer-events-none"></div>
                <div className="max-w-[750px] animate-[fadeInUp_0.8s_ease-out] relative z-10">
                    <span className="inline-block px-5 py-2 mb-6 text-xs tracking-[3px] uppercase font-bold text-[var(--primary-color)] border border-[var(--primary-color)]/40 rounded-full bg-[var(--primary-color)]/10">
                        About Us
                    </span>
                    <h1 className="text-[3.5rem] font-bold tracking-[1.5px] bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent mb-5 max-md:text-[2.5rem] max-sm:text-[1.8rem]">
                        About 25FPS Film Production
                    </h1>
                    <p className="text-[1.2rem] text-white/70 max-w-[550px] mx-auto leading-relaxed max-md:text-base">
                        Cinematic storytelling with technical precision and creative vision — from concept to screen
                    </p>
                </div>
            </section>

            {/* About Blocks — side-by-side layout */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] max-md:px-5 max-md:py-16">
                <div className="max-w-[1100px] mx-auto flex flex-col gap-12">
                    {aboutBlocks.map((block, i) => (
                        <div
                            key={i}
                            className={`flex items-start gap-8 bg-[rgba(15,18,40,0.9)] border border-white/10 rounded-2xl p-8 transition-all duration-400 hover:border-[var(--primary-color)]/30 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,107,53,0.1)] max-md:flex-col max-md:gap-5 max-sm:p-6 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            <div className="flex-shrink-0">
                                <div className="w-16 h-16 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-xl flex items-center justify-center text-2xl text-white shadow-[0_8px_25px_rgba(255,107,53,0.3)]">
                                    <i className={block.icon}></i>
                                </div>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-3 tracking-wide">{block.title}</h2>
                                <p className="text-white/65 leading-[1.85] text-[0.95rem]">{block.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Journey Timeline */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#15142b] to-[#0a0e27] relative overflow-hidden max-md:px-5 max-md:py-16">
                <div className="max-w-[900px] mx-auto">
                    <div className="text-center mb-16">
                        <span className="inline-block px-5 py-2 mb-5 text-xs tracking-[3px] uppercase font-bold text-[var(--accent-color)] border border-[var(--accent-color)]/30 rounded-full bg-[var(--accent-color)]/10">
                            Our Story
                        </span>
                        <h2 className="text-[3rem] font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2rem] max-sm:text-[1.5rem]">Our Journey</h2>
                    </div>

                    {/* Vertical timeline */}
                    <div className="relative">
                        {/* Center line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--primary-color)]/40 via-[var(--primary-color)]/20 to-transparent -translate-x-1/2 max-md:left-6"></div>

                        <div className="flex flex-col gap-12 max-md:gap-8">
                            {milestones.map((m, i) => (
                                <div
                                    key={i}
                                    className={`flex items-center gap-8 relative max-md:flex-row max-md:pl-16 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                                        }`}
                                >
                                    {/* Content */}
                                    <div className={`w-[calc(50%-30px)] max-md:w-full ${i % 2 === 0 ? 'text-right max-md:text-left' : 'text-left'}`}>
                                        <div className="bg-[rgba(15,18,40,0.9)] border border-white/10 rounded-xl p-6 transition-all duration-400 hover:border-[var(--primary-color)]/30 hover:shadow-[0_10px_30px_rgba(255,107,53,0.1)] max-sm:p-5">
                                            <span className="text-[var(--primary-color)] font-bold text-sm tracking-[2px] uppercase">{m.year}</span>
                                            <h3 className="text-white font-bold text-lg mt-1 mb-2">{m.title}</h3>
                                            <p className="text-white/55 text-sm leading-relaxed">{m.desc}</p>
                                        </div>
                                    </div>

                                    {/* Center dot */}
                                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--primary-color)] shadow-[0_0_15px_rgba(255,107,53,0.4)] border-2 border-[var(--dark-bg)] z-10 max-md:left-6">
                                    </div>

                                    {/* Spacer */}
                                    <div className="w-[calc(50%-30px)] max-md:hidden"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] max-md:px-5 max-md:py-16">
                <div className="max-w-[1100px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-[3rem] font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2rem] max-sm:text-[1.5rem]">Our Core Values</h2>
                    </div>
                    <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-5">
                        {values.map((v, i) => (
                            <div key={i} className="bg-[rgba(15,18,40,0.9)] border border-white/10 rounded-2xl p-7 text-center transition-all duration-400 hover:border-[var(--primary-color)]/30 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(255,107,53,0.1)] group max-sm:p-6">
                                <div className={`w-16 h-16 bg-gradient-to-br ${v.color} rounded-2xl flex items-center justify-center mb-5 text-2xl text-[var(--primary-color)] mx-auto border border-[var(--primary-color)]/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_25px_rgba(255,107,53,0.2)]`}>
                                    <i className={v.icon}></i>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--primary-color)] transition-colors duration-300">{v.title}</h3>
                                <p className="text-white/55 leading-relaxed text-sm">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founders */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#15142b] to-[#0a0e27] max-md:px-5 max-md:py-16">
                <div className="max-w-[1100px] mx-auto">
                    <div className="text-center mb-16">
                        <span className="inline-block px-5 py-2 mb-5 text-xs tracking-[3px] uppercase font-bold text-[var(--primary-color)] border border-[var(--primary-color)]/40 rounded-full bg-[var(--primary-color)]/10">
                            The Team
                        </span>
                        <h2 className="text-[3rem] font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2rem] max-sm:text-[1.5rem]">Meet Our Founders</h2>
                    </div>
                    <div className="grid grid-cols-3 gap-8 max-md:grid-cols-1 max-md:gap-6">
                        {founders.map((f, i) => (
                            <div key={i} className="bg-[rgba(15,18,40,0.9)] border border-white/10 rounded-2xl overflow-hidden transition-all duration-400 hover:border-[var(--primary-color)]/30 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(255,107,53,0.15)] group">
                                {/* Image */}
                                <div className="w-full h-[320px] overflow-hidden relative max-sm:h-[280px]">
                                    <img src={f.img} alt={f.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,14,39,0.95)] via-[rgba(10,14,39,0.3)] to-transparent"></div>
                                    {/* Overlay info */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <span className="inline-block px-3 py-1 mb-2 text-xs font-bold tracking-[1px] uppercase bg-[var(--primary-color)]/90 text-white rounded-full">{f.role}</span>
                                        <h3 className="text-2xl font-bold text-white">{f.name}</h3>
                                    </div>
                                </div>
                                {/* Bio + Socials */}
                                <div className="p-6">
                                    <p className="text-white/55 text-sm leading-relaxed mb-4">{f.bio}</p>
                                    <div className="flex gap-2">
                                        {f.socials.map((s, j) => (
                                            <a key={j} href={s.url} className="w-9 h-9 flex items-center justify-center bg-white/5 border border-white/10 rounded-lg text-white/50 text-sm transition-all duration-300 hover:bg-[var(--primary-color)] hover:text-white hover:border-[var(--primary-color)] hover:-translate-y-0.5 no-underline">
                                                <i className={s.icon}></i>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specializations */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] max-md:px-5 max-md:py-16">
                <div className="max-w-[1100px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-[3rem] font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[2rem] max-sm:text-[1.5rem]">What We Specialize In</h2>
                    </div>
                    <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-5">
                        {specializations.map((s, i) => (
                            <div key={i} className="flex items-start gap-4 bg-[rgba(15,18,40,0.9)] border border-white/10 rounded-xl p-6 transition-all duration-400 hover:border-[var(--primary-color)]/30 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,107,53,0.08)] group max-sm:p-5">
                                <div className="w-12 h-12 rounded-xl bg-[var(--primary-color)]/10 border border-[var(--primary-color)]/20 flex items-center justify-center text-[var(--primary-color)] text-lg flex-shrink-0 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[var(--primary-color)] group-hover:to-[var(--accent-color)] group-hover:text-white group-hover:shadow-[0_8px_20px_rgba(255,107,53,0.3)]">
                                    <i className={s.icon}></i>
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-[var(--primary-color)] transition-colors duration-300">{s.title}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-[50px] relative overflow-hidden max-md:px-5 max-md:py-16">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-color)] to-[#ff8c42]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1)_0%,transparent_60%)]"></div>
                <div className="max-w-[650px] mx-auto text-center relative z-10">
                    <h2 className="text-[2.8rem] font-bold text-white mb-5 leading-tight max-md:text-[2rem] max-sm:text-[1.5rem]">Ready to Bring Your Vision to Life?</h2>
                    <p className="text-white/90 text-lg mb-10 max-md:text-base">Let's create something extraordinary together</p>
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
