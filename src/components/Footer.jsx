import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-[#0a0e27] via-[#0f1430] to-[#0a0e27] text-white/90 pt-20 pb-10 px-[50px] border-t border-[rgba(255,107,53,0.2)] relative max-md:px-[30px] max-sm:px-5">
            {/* Top gradient line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,107,53,0.5)] to-transparent"></div>

            <div className="grid grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-[50px] w-full max-w-[1400px] mx-auto mb-[60px] max-lg:grid-cols-2 max-lg:gap-10 max-md:grid-cols-1">
                {/* Brand */}
                <div className="animate-[fadeInUp_0.8s_ease-out] max-md:border-b max-md:border-[rgba(255,107,53,0.1)] max-md:pb-[30px]">
                    <div className="flex items-center gap-2.5 mb-5">
                        <span className="text-[1.8rem] font-bold bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent font-['Space_Grotesk',sans-serif]">25</span>
                        <div className="w-0.5 h-5 bg-gradient-to-b from-[var(--primary-color)] to-transparent rounded-sm"></div>
                        <span className="text-[0.7rem] font-bold tracking-[1.5px] text-white/90 uppercase">FILM PRODUCTION</span>
                    </div>
                    <p className="text-[0.9rem] text-white/70 leading-relaxed mt-[15px]">Creating cinematic excellence through innovative storytelling and professional production.</p>
                </div>

                {/* Quick Links */}
                <div className="animate-[fadeInUp_0.8s_ease-out] max-md:border-b max-md:border-[rgba(255,107,53,0.1)] max-md:pb-[30px]">
                    <h4 className="text-[1.1rem] font-bold text-white mb-5 tracking-[1px] relative inline-block after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-[30px] after:h-0.5 after:bg-gradient-to-r after:from-[var(--primary-color)] after:to-[var(--accent-color)] after:rounded-sm">Quick Links</h4>
                    <ul className="list-none flex flex-col gap-3 mt-[25px]">
                        {[
                            { to: '/', label: 'Home' },
                            { to: '/portfolio', label: 'Portfolio' },
                            { to: '/services', label: 'Services' },
                            { to: '/about', label: 'About' },
                            { to: '/contact', label: 'Contact' },
                        ].map(({ to, label }) => (
                            <li key={to}>
                                <Link to={to} className="text-white/70 no-underline text-[0.95rem] transition-all duration-300 relative inline-block hover:text-[var(--primary-color)] before:content-[''] before:absolute before:bottom-[-3px] before:left-0 before:w-0 before:h-0.5 before:bg-[var(--primary-color)] before:transition-[width] before:duration-300 hover:before:w-full">
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div className="animate-[fadeInUp_0.8s_ease-out] max-md:border-b max-md:border-[rgba(255,107,53,0.1)] max-md:pb-[30px]">
                    <h4 className="text-[1.1rem] font-bold text-white mb-5 tracking-[1px] relative inline-block after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-[30px] after:h-0.5 after:bg-gradient-to-r after:from-[var(--primary-color)] after:to-[var(--accent-color)] after:rounded-sm">Services</h4>
                    <ul className="list-none flex flex-col gap-3 mt-[25px]">
                        {['Film & Video Production', 'Podcast & Interview', 'Music & Creative', 'Digital Content', 'Post-Production'].map(s => (
                            <li key={s}>
                                <span className="text-white/70 text-[0.95rem] cursor-default">{s}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div className="animate-[fadeInUp_0.8s_ease-out]">
                    <h4 className="text-[1.1rem] font-bold text-white mb-5 tracking-[1px] relative inline-block after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-[30px] after:h-0.5 after:bg-gradient-to-r after:from-[var(--primary-color)] after:to-[var(--accent-color)] after:rounded-sm">Get In Touch</h4>
                    <div className="flex flex-col gap-[15px] mt-[25px]">
                        <p className="flex items-center gap-3 text-[0.95rem] text-white/70">
                            <i className="fas fa-envelope text-[var(--primary-color)] w-[18px] text-center"></i>
                            <a href="mailto:info@25filmproduction.com" className="text-white/70 no-underline transition-colors duration-300 hover:text-[var(--primary-color)]">25fpsfilmproduction@gmail.com</a>
                        </p>
                        <p className="flex items-center gap-3 text-[0.95rem] text-white/70">
                            <i className="fas fa-phone text-[var(--primary-color)] w-[18px] text-center"></i>
                            <a href="tel:+91-XXXXXXXXXX" className="text-white/70 no-underline transition-colors duration-300 hover:text-[var(--primary-color)]">+91 8102028706 </a>
                        </p>
                        <p className="flex items-center gap-3 text-[0.95rem] text-white/70">
                            <i className="fas fa-map-marker-alt text-[var(--primary-color)] w-[18px] text-center"></i>
                            <span>Bhopal, Madhya Pradesh, India</span>
                        </p>
                    </div>
                    <div className="flex gap-[15px] mt-5">
                        {[
                            { icon: 'fab fa-facebook-f', title: 'Facebook' },
                            { icon: 'fab fa-instagram', title: 'Instagram' },
                            { icon: 'fab fa-twitter', title: 'Twitter' },
                            { icon: 'fab fa-youtube', title: 'YouTube' },
                        ].map(({ icon, title }) => (
                            <a key={title} href="#" title={title} className="w-10 h-10 flex items-center justify-center bg-[rgba(255,107,53,0.1)] border border-[rgba(255,107,53,0.3)] rounded-full text-[var(--primary-color)] no-underline text-[0.9rem] transition-all duration-300 hover:bg-[var(--primary-color)] hover:text-white hover:border-[var(--primary-color)] hover:-translate-y-[5px] hover:shadow-[0_8px_20px_rgba(255,107,53,0.3)]">
                                <i className={icon}></i>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="text-center pt-[30px] border-t border-[rgba(255,107,53,0.2)] text-white/60 text-[0.9rem]">
                <p className="flex items-center justify-center gap-2">© 2025 25 Film Production. All rights reserved. | by Nikhil Kumar</p>
            </div>
        </footer>
    )
}
