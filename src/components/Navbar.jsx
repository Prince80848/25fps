import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : 'auto'
        return () => { document.body.style.overflow = 'auto' }
    }, [menuOpen])

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [])

    const linkClass = "text-white/90 no-underline py-2 px-4 relative font-medium tracking-wide transition-all duration-300 hover:text-[var(--primary-color)] hover:-translate-y-0.5 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-[var(--primary-color)] before:to-[var(--accent-color)] before:transition-all before:duration-300 hover:before:w-full"
    const activeLinkClass = "text-[var(--primary-color)] before:w-full"

    return (
        <nav
            className="bg-gradient-to-br from-[var(--dark-bg)] to-[#1a1f3a] h-[70px] flex justify-center items-center text-lg sticky top-0 z-[999] animate-[slideDown_0.5s_ease-out]"
            style={{ boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : '0 2px 20px rgba(0,0,0,0.3)' }}
        >
            <div className="flex justify-between items-center w-full max-w-[1200px] px-[50px] max-md:px-5">
                {/* Logo */}
                <div className="cursor-pointer flex items-center">
                    <Link to="/" className="text-white flex items-center no-underline transition-all duration-300 hover:scale-110">
                        <div className="flex items-center gap-3 py-[5px]">
                            <span className="text-[2.2rem] font-black bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent tracking-[-1px] leading-none animate-[numberPulse_2.5s_ease-in-out_infinite] font-['Space_Grotesk','Archivo_Black',sans-serif] uppercase">
                                25
                            </span>
                            <div className="w-0.5 h-7 bg-gradient-to-b from-[var(--primary-color)] via-[var(--accent-color)] to-transparent rounded-sm animate-[dividerGlow_2s_ease-in-out_infinite]"></div>
                            <span className="text-[0.75rem] font-extrabold tracking-[2px] leading-[1.1] text-white uppercase flex flex-col">
                                FPS FILM
                                <span className="text-[0.65rem] tracking-[1.5px] bg-gradient-to-r from-[rgba(247,184,1,0.9)] to-[rgba(255,107,53,0.8)] bg-clip-text text-transparent font-bold">
                                    PRODUCTION
                                </span>
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Hamburger */}
                <div
                    className="hidden max-[960px]:flex flex-col cursor-pointer gap-1.5 transition-all duration-300"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span className={`w-[25px] h-[3px] bg-white rounded-sm transition-all duration-300 ${menuOpen ? 'rotate-45 translate-x-[10px] translate-y-[10px] bg-[var(--primary-color)]' : ''}`}></span>
                    <span className={`w-[25px] h-[3px] bg-white rounded-sm transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`w-[25px] h-[3px] bg-white rounded-sm transition-all duration-300 ${menuOpen ? '-rotate-45 translate-x-[8px] -translate-y-[8px] bg-[var(--primary-color)]' : ''}`}></span>
                </div>

                {/* Nav Links */}
                <ul className={`flex list-none text-center gap-8 items-center max-[960px]:flex-col max-[960px]:w-full max-[960px]:absolute max-[960px]:top-[70px] max-[960px]:opacity-100 max-[960px]:transition-all max-[960px]:duration-500 max-[960px]:bg-gradient-to-br max-[960px]:from-[var(--dark-bg)] max-[960px]:to-[#1a1f3a] max-[960px]:gap-0 max-[960px]:max-h-[calc(100vh-70px)] max-[960px]:overflow-y-auto ${menuOpen ? 'max-[960px]:left-0 max-[960px]:z-[1]' : 'max-[960px]:left-[-100%]'}`}>
                    {[
                        { to: '/', label: 'Home' },
                        { to: '/portfolio', label: 'Portfolio' },
                        { to: '/services', label: 'Services' },
                        { to: '/about', label: 'About' },
                        { to: '/contact', label: 'Contact' },
                    ].map(({ to, label }) => (
                        <li key={to} className="relative h-[70px] flex items-center max-[960px]:w-full max-[960px]:h-auto max-[960px]:border-b max-[960px]:border-[rgba(255,107,53,0.2)]">
                            <NavLink
                                to={to}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `${linkClass} max-[960px]:py-4 max-[960px]:px-[30px] max-[960px]:w-full max-[960px]:block max-[960px]:before:hidden max-[960px]:hover:bg-[rgba(255,107,53,0.1)] max-[960px]:hover:pl-[35px] max-[960px]:hover:translate-y-0 ${isActive ? activeLinkClass : ''}`
                                }
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}
