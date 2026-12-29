import type { props } from "@/lib/shared"
import { User, FolderGit2, Mail as MailIcon, LanguagesIcon, SunMoon } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

interface NavbarProps extends props {
    onNavigate: (id: number) => void
}

// id 1-2: navegan a una sección. id 3 y 4: idioma y tema respectivamente.
const navItems = [
    { id: 1, icon: <User size={18}/>, es: 'Sobre mí', en: 'About me' },
    { id: 2, icon: <FolderGit2 size={18}/>, es: 'Proyectos', en: 'Projects' }
]

export default function Navbar({ theme, language, onNavigate }: NavbarProps) {
    const item = `flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap cursor-pointer transition ${
        theme == 0 ? 'hover:bg-amber-600/20' : 'hover:bg-emerald-700/20'
    }`

    return (
        <nav
            id="navbar-container"
            className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md border ${
            theme === 0
                ? 'bg-gray-800/60 border-white/10 text-white'
                : 'bg-gray-300/60 border-gray-300/30 text-mist-800'
            }`}
        >
            <div className="flex items-center gap-2">
                <a href="https://www.linkedin.com/in/lautaro-francisco-bleiz-782675205/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={item}>
                    <FaLinkedin size={24}/>
                </a>
                <a href="https://github.com/lautarobleiz" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={item}>
                    <FaGithub size={24}/>
                </a>
                <a href="mailto:lautarobleiz@gmail.com" aria-label="Email" className={item}>
                    <MailIcon size={24}/>
                </a>
            </div>

            <div className="flex items-center gap-2">
                {navItems.map((nav) => (
                    <button key={nav.id} type="button" onClick={() => onNavigate(nav.id)} className={item}>
                        {nav.icon}
                        {language == 0 ? nav.es : nav.en}
                    </button>
                ))}

                <button type="button" onClick={() => onNavigate(3)} className={item}>
                    <LanguagesIcon size={18}/>
                    {language == 0 ? 'English' : 'Español'}
                </button>

                <button type="button" onClick={() => onNavigate(4)} className={item}>
                    <SunMoon size={18}/>
                    {language == 0 ? 'Cambiar tema' : 'Toggle theme'}
                </button>
            </div>
        </nav>
    )
}