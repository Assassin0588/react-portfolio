import { useEffect, useState } from 'react'
import { CloseOutlined, MenuOutlined } from '@ant-design/icons'

const navLinks = [
    { title: 'About', id: 'about' },
    { title: 'Projects', id: 'projects' },
    { title: 'Journey', id: 'journey' },
    { title: 'Contact', id: 'contact' },
]

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [activeId, setActiveId] = useState('')

    useEffect(() => {
        const onScroll = () => {
            setIsScrolled(window.scrollY > 12)
            if (window.scrollY < 160) {
                setActiveId('')
            }
        }

        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        const sections = navLinks
            .map((link) => document.getElementById(link.id))
            .filter(Boolean)

        if (!sections.length) return

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

                if (visible[0]?.target?.id) {
                    setActiveId(visible[0].target.id)
                }
            },
            { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] },
        )

        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (!isOpen) return

        document.body.style.overflow = 'hidden'
        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false)
            }
        }

        window.addEventListener('keydown', onKeyDown)
        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [isOpen])

    const scrollToSection = (id) => {
        setIsOpen(false)
        if (id === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            setActiveId('')
            return
        }
        const target = document.getElementById(id)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
            setActiveId(id)
        }
    }

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm'
                : 'bg-white/90 backdrop-blur-sm border-b border-slate-100'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <a
                        href="#top"
                        onClick={(e) => {
                            e.preventDefault()
                            scrollToSection('top')
                        }}
                        className="text-xl font-extrabold tracking-tight text-slate-900 hover:text-emerald-600 transition-colors"
                    >
                        Portfolio
                    </a>

                    <div className="hidden md:flex items-center gap-8">
                        <nav aria-label="Primary navigation" className="flex items-center gap-7">
                            {navLinks.map((link) => {
                                const active = activeId === link.id
                                return (
                                    <a
                                        key={link.id}
                                        href={`#${link.id}`}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            scrollToSection(link.id)
                                        }}
                                        className={`relative py-1 text-sm font-medium transition-colors duration-200 ${active ? 'text-slate-950' : 'text-slate-500 hover:text-slate-900'
                                            }`}
                                    >
                                        {link.title}
                                        <span
                                            className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-emerald-500 transition-transform duration-300 origin-left ${active ? 'scale-x-100' : 'scale-x-0'
                                                }`}
                                        />
                                    </a>
                                )
                            })}
                        </nav>

                        <a
                            href="https://wa.me/923150588862"
                            target="_blank"
                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-500 text-slate-950 text-sm font-semibold shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Get in Touch
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <CloseOutlined className="text-lg" /> : <MenuOutlined className="text-lg" />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            <div
                className={`md:hidden fixed inset-0 top-16 z-40 transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <div
                    className="absolute inset-0 bg-slate-900/25 backdrop-blur-xs"
                    onClick={() => setIsOpen(false)}
                />
                <nav
                    aria-label="Mobile navigation"
                    className={`relative bg-white border-b border-slate-200 shadow-lg px-4 py-5 flex flex-col gap-2 transition-transform duration-300 ease-out ${isOpen ? 'translate-y-0' : '-translate-y-4'
                        }`}
                >
                    {navLinks.map((link) => {
                        const active = activeId === link.id
                        return (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                onClick={(e) => {
                                    e.preventDefault()
                                    scrollToSection(link.id)
                                }}
                                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${active
                                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                            >
                                {link.title}
                            </a>
                        )
                    })}
                    <a
                        href="https://wa.me/923150588862"
                        target="_blank"
                        className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-500 text-slate-950 text-sm font-semibold transition-colors"
                    >
                        Get in Touch
                    </a>
                </nav>
            </div>
        </header>
    )
}

export default Header
