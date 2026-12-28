import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  // The button shows once this marker at the top of the page is out of view
  const markerRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(!entry.isIntersecting)
    )
    observer.observe(markerRef.current)
    return () => observer.disconnect()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <>
      <div
        ref={markerRef}
        className="absolute top-0 left-0 h-[300px] w-px pointer-events-none"
        aria-hidden="true"
      />
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-4 bg-black text-white rounded-full shadow-lg z-50"
            aria-label="Scroll to top"
          >
            <FaArrowUp aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}

export default ScrollToTop
