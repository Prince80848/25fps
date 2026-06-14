import { useState, useRef } from 'react'

const categories = ['All', 'Commercial', 'Documentary', 'Music Production', 'Corporate Film', 'Event Production']

const filmstripItems = [
    { img: '/images/product.jpeg', title: 'Premium Brand', cat: 'Commercial' },
    { img: '/images/event.jpeg', title: 'Events', cat: 'Event Production' },
    { img: '/images/events.jpg', title: 'Recent Events', cat: 'Event Production' },
    { img: '/images/music videos.jpg', title: 'Latest Music Video', cat: 'Music Production' },
    { img: '/images/documentary.jpg', title: 'Latest Documentary', cat: 'Documentary' },
]

const videoItems = [
    { src: '/Videos/sports day.mp4', title: 'AI videos' },
    { src: '/Videos/IMG_4737.MOV', title: 'Behind the Scenes' },
    { src: '/Videos/podcast video.mp4', title: 'Podcast Session' },
    { src: '/Videos/music.mp4', title: 'Music Video' },
    { src: '/Videos/doc.mp4', title: 'Documentary Clip' },
    { src: '/Videos/music.mp4', title: 'Events' },
    { src: '/Videos/sports day.mp4', title: 'Creative Reel' },
    { src: '/Videos/AI videos.mp4', title: 'AI Generated Videos' },
]

const testimonials = [
    { text: '"The team delivered a phenomenal result. Our campaign exceeded all expectations and generated incredible ROI."', author: 'Sarah Anderson', title: 'Marketing Director, Luxury Brands Inc.', initials: 'SA' },
    { text: '"Professional, creative, and results-driven. They understood our vision and brought it to life perfectly."', author: 'Michael Chen', title: 'CEO, Digital Media Group', initials: 'MC' },
    { text: '"Outstanding cinematography and attention to detail. Every frame tells a story. Highly recommended!"', author: 'Emma Thompson', title: 'Creative Producer, Independent Films', initials: 'ET' },
]

function HorizontalCarousel({ children }) {
    const trackRef = useRef(null)

    const scroll = (dir) => {
        if (trackRef.current) {
            const scrollAmount = trackRef.current.clientWidth * 0.7
            trackRef.current.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' })
        }
    }

    return (
        <div className="relative group/carousel">
            <button
                onClick={() => scroll(-1)}
                className="absolute top-1/2 -translate-y-1/2 left-2 z-10 w-11 h-11 flex items-center justify-center bg-[rgba(10,14,39,0.85)] text-white rounded-full border border-[var(--primary-color)]/40 cursor-pointer transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 hover:bg-[var(--primary-color)] hover:scale-110 hover:shadow-[0_0_20px_rgba(255,107,53,0.4)] backdrop-blur-sm max-sm:opacity-100 max-sm:w-9 max-sm:h-9"
            >
                <i className="fas fa-chevron-left text-sm"></i>
            </button>

            <div
                ref={trackRef}
                className="flex overflow-x-auto gap-5 px-4 py-4 scroll-smooth scrollbar-none max-sm:gap-4 max-sm:px-2"
            >
                {children}
            </div>

            <button
                onClick={() => scroll(1)}
                className="absolute top-1/2 -translate-y-1/2 right-2 z-10 w-11 h-11 flex items-center justify-center bg-[rgba(10,14,39,0.85)] text-white rounded-full border border-[var(--primary-color)]/40 cursor-pointer transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 hover:bg-[var(--primary-color)] hover:scale-110 hover:shadow-[0_0_20px_rgba(255,107,53,0.4)] backdrop-blur-sm max-sm:opacity-100 max-sm:w-9 max-sm:h-9"
            >
                <i className="fas fa-chevron-right text-sm"></i>
            </button>
        </div>
    )
}

function VideoCard({ src, title }) {
    const videoRef = useRef(null)
    const [isPlaying, setIsPlaying] = useState(false)

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause()
            } else {
                videoRef.current.play()
            }
            setIsPlaying(!isPlaying)
        }
    }

    return (
        <div
            className="flex-shrink-0 w-[340px] max-sm:w-[85vw] rounded-2xl overflow-hidden bg-[rgba(15,18,40,0.9)] border border-white/10 transition-all duration-400 hover:-translate-y-2 hover:border-[var(--primary-color)]/40 hover:shadow-[0_20px_50px_rgba(255,107,53,0.15)] group"
        >
            <div className="relative h-[220px] max-sm:h-[200px]">
                <video
                    ref={videoRef}
                    src={src}
                    className="w-full h-full object-cover bg-black"
                    controlsList="nodownload nofullscreen noremoteplayback"
                    disablePictureInPicture
                    onContextMenu={(e) => e.preventDefault()}
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                ></video>

                {/* Custom play/pause overlay */}
                <div
                    onClick={togglePlay}
                    className={`absolute inset-0 flex items-center justify-center cursor-pointer transition-all duration-300 ${isPlaying ? 'bg-transparent opacity-0 hover:opacity-100 hover:bg-black/20' : 'bg-black/30'}`}
                >
                    <div className={`w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] text-white text-xl shadow-[0_8px_25px_rgba(255,107,53,0.5)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_35px_rgba(255,107,53,0.7)] ${isPlaying ? 'scale-75 opacity-80' : 'scale-100 opacity-100'}`}>
                        <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} ${!isPlaying ? 'ml-1' : ''}`}></i>
                    </div>
                </div>

                {/* Bottom controls bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                    <div className="h-full bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] w-0 transition-all duration-300" style={{ width: isPlaying ? '100%' : '0%' }}></div>
                </div>
            </div>
            <div className="p-4 max-sm:p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--primary-color)]/15 flex items-center justify-center text-[var(--primary-color)] text-sm">
                    <i className="fas fa-video"></i>
                </div>
                <span className="text-white/80 font-semibold text-sm">{title}</span>
            </div>
        </div>
    )
}

export default function PortfolioPage() {
    const [activeCategory, setActiveCategory] = useState('All')

    const filteredItems = activeCategory === 'All'
        ? filmstripItems
        : filmstripItems.filter(item => item.cat === activeCategory)

    return (
        <>
           

            {/* Category Filter + Filmstrip */}
            <section className="py-20 px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#2d1b69] max-md:px-4 max-md:py-14 max-sm:px-3">
                <div className="text-center mb-10">
                    <h2 className="text-[2.5rem] font-bold mb-3 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[1.8rem] max-sm:text-[1.5rem]">
                        Latest Projects
                    </h2>
                    <p className="text-white/60 text-base mb-8 max-md:text-sm">Browse by category or scroll to explore</p>

                    {/* Filter tabs */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6 max-sm:gap-1.5">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-semibold tracking-wide border transition-all duration-300 cursor-pointer max-sm:px-3 max-sm:py-1.5 max-sm:text-xs ${activeCategory === cat
                                    ? 'bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] text-white border-transparent shadow-[0_4px_15px_rgba(255,107,53,0.3)]'
                                    : 'bg-transparent text-white/60 border-white/20 hover:border-[var(--primary-color)]/50 hover:text-white'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <HorizontalCarousel>
                    {filteredItems.map((item, i) => (
                        <div
                            key={`${item.cat}-${i}`}
                            className="flex-shrink-0 w-[300px] max-sm:w-[85vw] rounded-2xl overflow-hidden bg-[rgba(15,18,40,0.9)] border border-white/10 transition-all duration-400 hover:-translate-y-2 hover:border-[var(--primary-color)]/40 hover:shadow-[0_20px_50px_rgba(255,107,53,0.15)] group"
                        >
                            <div className="h-[280px] max-sm:h-[280px] overflow-hidden relative">
                                <img src={item.img} alt={item.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,14,39,0.8)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <span className="absolute top-3 left-3 px-3 py-1 bg-[var(--primary-color)]/90 text-white text-xs font-semibold rounded-full tracking-wide backdrop-blur-sm">
                                    {item.cat}
                                </span>
                            </div>
                            <div className="p-5 max-sm:p-4">
                                <h3 className="text-white font-bold text-base mb-1 group-hover:text-[var(--primary-color)] transition-colors duration-300">{item.title}</h3>
                                <div className="flex items-center gap-2 text-white/40 text-xs">
                                    <i className="fas fa-play-circle"></i>
                                    <span>View Project</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </HorizontalCarousel>
            </section>

            {/* Video Carousel */}
            <section className="py-20 px-[50px] bg-gradient-to-br from-[#15142b] to-[#0a0e27] max-md:px-4 max-md:py-14 max-sm:px-3">
                <div className="text-center mb-10">
                    <h2 className="text-[2.5rem] font-bold mb-3 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[1.8rem] max-sm:text-[1.5rem]">
                        Featured Videos
                    </h2>
                    <p className="text-white/60 text-base max-md:text-sm">Watch highlights from our video productions</p>
                </div>

                <HorizontalCarousel>
                    {videoItems.map((v, i) => (
                        <VideoCard key={i} src={v.src} title={v.title} />
                    ))}
                </HorizontalCarousel>
            </section>

            {/* Testimonials */}
            <section className="py-24 px-[50px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#15142b] max-md:px-4 max-md:py-16 max-sm:px-3">
                <div className="max-w-[1200px] mx-auto">
                    <div className="text-center mb-14">
                        <span className="inline-block px-5 py-2 mb-5 text-xs tracking-[3px] uppercase font-bold text-[var(--accent-color)] border border-[var(--accent-color)]/30 rounded-full bg-[var(--accent-color)]/10">
                            Testimonials
                        </span>
                        <h2 className="text-[2.5rem] font-bold mb-3 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent max-md:text-[1.8rem] max-sm:text-[1.5rem]">
                            What Our Clients Say
                        </h2>
                    </div>

                    <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-6 max-sm:gap-5">
                        {testimonials.map((t, i) => (
                            <div key={i} className="bg-[rgba(15,18,40,0.9)] border border-white/10 rounded-2xl p-8 transition-all duration-400 hover:border-[var(--primary-color)]/30 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(255,107,53,0.1)] relative max-sm:p-6">
                                {/* Quote icon */}
                                <div className="absolute top-6 right-6 text-[3rem] text-[var(--primary-color)]/10 leading-none font-serif pointer-events-none select-none max-sm:text-[2rem] max-sm:top-4 max-sm:right-4">"</div>

                                <div className="flex gap-1 mb-5 text-[var(--accent-color)] text-base">
                                    {[...Array(5)].map((_, j) => <i key={j} className="fas fa-star"></i>)}
                                </div>
                                <p className="text-white/70 leading-relaxed mb-6 text-[0.95rem] italic max-sm:text-sm max-sm:mb-5">{t.text}</p>
                                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                                    {/* Avatar circle */}
                                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                        {t.initials}
                                    </div>
                                    <div>
                                        <div className="text-white font-bold text-sm">{t.author}</div>
                                        <div className="text-white/50 text-xs">{t.title}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
