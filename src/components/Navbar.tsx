import type { props } from "@/lib/shared"
import { User, FolderGit2, Mail as MailIcon, LanguagesIcon, SunMoon } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

interface NavbarProps extends props {
    onNavigate: (id: number) => void
}

// id 1-3: navegan a una sección. id 4 y 5: acciones (idioma y tema).
const navItems = [
    { id: 1, icon: <User size={18}/>, es: 'Sobre mí', en: 'About me' },
    { id: 2, icon: <FolderGit2 size={18}/>, es: 'Proyectos', en: 'Projects' },
    { id: 3, icon: <MailIcon size={18}/>, es: 'Contacto', en: 'Contact' },
]

export default function Navbar({ theme, language, onNavigate }: NavbarProps) {
    const item = `flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap cursor-pointer transition ${
        theme == 0 ? 'hover:bg-amber-600/20' : 'hover:bg-emerald-700/20'
    }`

    return (
        <nav
            id="navbar-container"
            className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 backdrop-blur ${
                theme == 0
                    ? 'bg-gray-900/80 text-gray-200'
                    : 'bg-gray-100/80 text-mist-700'
            }`}
        >
            <div className="flex items-center gap-2">
                <a href="https://www.linkedin.com/in/TU-USUARIO" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={item}>
                    <FaLinkedin size={24}/>
                </a>
                <a href="https://github.com/TU-USUARIO" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={item}>
                    <FaGithub size={24}/>
                </a>
                <a href="mailto:TU-MAIL@ejemplo.com" aria-label="Email" className={item}>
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

                <button type="button" onClick={() => onNavigate(4)} className={item}>
                    <LanguagesIcon size={18}/>
                    {language == 0 ? 'English' : 'Español'}
                </button>

                <button type="button" onClick={() => onNavigate(5)} className={item}>
                    <SunMoon size={18}/>
                    {language == 0 ? 'Cambiar tema' : 'Toggle theme'}
                </button>
            </div>
        </nav>
    )
}