import { TextEffect } from '../components/motion-primitives/text-effect'
import { InView } from '../components/motion-primitives/in-view'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import tiempo_extra_photo from '../assets/tiempo_extra_photo.png'



type ProjectsProps = { theme: number; language: number }

type Project = {
    title: string
    description: { es: string; en: string }
    stack: string[]
    repo?: string
    demo?: string
}

const projects: Project[] = [
    {
        title: 'Tiempo Extra',
        description: {
            es: 'Sitio web en el cual podés consultar tablas de posiciones, fixtures, torneos y partidos de las ligas más importantes del mundo.',
            en: 'A website where you can check standings, fixtures, tournaments and matches from the top leagues around the world.',
        },
        stack: ['React', 'Vite', 'TypeScript', 'Node.js', 'REST API', 'Tailwind CSS', 'Shadcn/ui', 'Daisy UI', 'Motion Primitives'],
        repo: 'https://github.com/lautarobleiz/Tiempo-Extra',
        demo: '#',
    },
]

export default function Projects({ theme, language }: ProjectsProps) {
    const dark = theme == 0

    const text = dark ? 'text-gray-200' : 'text-mist-700'
    const accent = dark ? 'text-amber-600' : 'text-emerald-700'
    const card = dark
        ? 'bg-gray-800 border-gray-700 hover:border-amber-600'
        : 'bg-gray-200 border-gray-300 hover:border-emerald-700'
    const chip = dark
        ? 'bg-gray-700 text-amber-300'
        : 'bg-gray-300 text-pink-700'
    const link = dark
        ? 'text-amber-600 hover:text-amber-500'
        : 'text-emerald-700 hover:text-emerald-600'

    return (
        <div id="projects-section" className="flex min-h-screen flex-col items-center justify-center gap-10 px-6 pb-24 pt-12">

            <div className="flex flex-col items-center text-center mb-9">
                <TextEffect className={`font-bebas text-8xl font-bold ${text}`} per="line" preset='slide' delay={0.1} speedSegment={0.9}>
                    {language == 0 ? 'Proyectos' : 'Projects'}
                </TextEffect>
                <TextEffect className={`font-bebas text-4xl ${accent}`} per="line" preset='slide' delay={0.4} speedSegment={0.9}>
                    {language == 0 ? 'Trabajos realizados / en proceso' : 'Some of my work'}
                </TextEffect>
            </div>

            <div className="grid w-full max-w-5xl gap-6 md:grid-cols-2">
                {projects.map((project, i) => (
                    <InView
                        key={project.title}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                    >
                        <div className={`flex h-full flex-col gap-4 rounded-2xl border-2 p-6 transition duration-300 hover:-translate-y-1 ${card}`}>
                            <figure className="-mx-6 -mt-6 mb-2 overflow-hidden rounded-t-xl">
                                <img
                                    src={tiempo_extra_photo}
                                    alt="Tiempo Extra preview"
                                    className="block h-auto w-full object-cover"
                                />
                            </figure>
                            <h3 className={`font-bebas text-4xl ${text}`}>{project.title}</h3>

                            <p className={`flex-1 text-md ${text}`}>
                                {language == 0 ? project.description.es : project.description.en}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {project.stack.map((tech) => (
                                    <span key={tech} className={`rounded-xl px-3 py-1 text-sm ${chip}`}>
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-6 pt-2 justify-end">
                                {project.repo && (
                                    <a href={project.repo} target="_blank" rel="noreferrer" className={`flex items-center gap-2 font-bebas text-xl transition ${link}`}>
                                        <FaGithub size={20} />
                                        {language == 0 ? 'Código' : 'Code'}
                                    </a>
                                )}
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noreferrer" className={`flex items-center gap-2 font-bebas text-xl transition ${link}`}>
                                        <ExternalLink size={20} />
                                        {language == 0 ? 'Visitar' : 'Visit'}
                                    </a>
                                )}
                            </div>
                        </div>
                    </InView>
                ))}
            </div>
        </div>
    )
}