import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import type { props } from '@/lib/shared'

export default function ScrollToTop({ theme, language }: props) {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300)

        onScroll() // por si la página se recarga ya scrolleada
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    function goToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const colors = theme == 0
        ? 'bg-gray-800 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-gray-900'
        : 'bg-white border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white'

    return (
        <div className="pointer-events-none fixed left-0 top-20 z-40 flex w-full justify-center">
            <AnimatePresence>
                {visible && (
                    <motion.button
                        type="button"
                        onClick={goToTop}
                        aria-label={language == 0 ? 'Volver al inicio' : 'Back to top'}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className={`pointer-events-auto cursor-pointer rounded-full border-2 p-3 shadow-lg transition-colors ${colors}`}
                    >
                        <ArrowUp size={24} />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    )
}