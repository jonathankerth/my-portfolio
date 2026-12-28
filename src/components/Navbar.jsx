import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaCat } from 'react-icons/fa'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Resume' },
  { href: '#projects', label: 'Toffee Links' },
  { href: '#tech-stack', label: 'Tech' },
]

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  // Scroll spy: a section is active while it crosses a thin band 20% down the
  // viewport. Observing avoids measuring the layout on every scroll frame.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries.find((entry) => entry.isIntersecting)
        if (active) setActiveSection(active.target.id)
      },
      { rootMargin: '-20% 0px -79% 0px' }
    )
    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu as soon as the page scrolls
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined
    const close = () => setIsMobileMenuOpen(false)
    window.addEventListener('scroll', close, { passive: true, once: true })
    return () => window.removeEventListener('scroll', close)
  }, [isMobileMenuOpen])

  // The navbar offset comes from scroll-padding-top in globals.css
  const scrollToSection = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      className="fixed top-0 left-0 z-50 w-full bg-white dark:bg-[#0a0a0b] px-4 py-2.5 md:px-8 border-b border-black/10 dark:border-white/10 shadow-sm"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        {/* Logo — left aligned */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, '#home')}
          className="flex items-center gap-2 shrink-0"
        >
          <FaCat className="text-xl text-black/80 dark:text-white/80" aria-hidden="true" />
          <span className="text-base font-bold text-black dark:text-white tracking-tight hidden sm:inline">
            JGK
          </span>
        </a>

        {/* Desktop Links — right aligned, consistent sizing */}
        <div className="hidden md:flex items-center gap-1">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ href, label }) => {
              const isActive = activeSection === href.substring(1)
              return (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => scrollToSection(e, href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200
                      ${isActive
                        ? 'text-black bg-black/5 dark:text-white dark:bg-white/10'
                        : 'text-black/60 hover:text-black hover:bg-black/5 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/10'
                      }
                    `}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="ml-1 pl-2 border-l border-black/10 dark:border-white/10">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <FaTimes className="text-xl text-black dark:text-white" aria-hidden="true" />
            ) : (
              <FaBars className="text-xl text-black dark:text-white" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Links */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.ul
              id="mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 right-0 bg-white dark:bg-[#0a0a0b] mt-0 py-3 px-4 shadow-lg border-b border-black/10 dark:border-white/10 flex flex-col gap-1 md:hidden"
            >
              {navLinks.map(({ href, label }) => {
                const isActive = activeSection === href.substring(1)
                return (
                  <li key={href} className="list-none">
                    <a
                      href={href}
                      onClick={(e) => scrollToSection(e, href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                        ${isActive
                          ? 'text-black bg-black/5 dark:text-white dark:bg-white/10'
                          : 'text-black/60 hover:text-black hover:bg-black/5 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/10'
                        }
                      `}
                    >
                      {label}
                    </a>
                  </li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar
