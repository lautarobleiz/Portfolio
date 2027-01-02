import { TextEffect } from '../components/motion-primitives/text-effect'
import { InView } from '../components/motion-primitives/in-view'
import type { props } from '@/lib/shared'

type Bilingual = { es: string; en: string }

type Job = {
    role: Bilingual
    company: string
    period: Bilingual
    stack?: string[]
    intro?: Bilingual
    bullets: { es: string[]; en: string[] }
}

const jobs: Job[] = [
    {
        role: { es: 'Desarrollador Web Full Stack', en: 'Full Stack Web Developer' },
        company: 'Municipalidad de La Plata',
        period: { es: '2023 - Actualidad', en: '2023 - Present' },
        stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
        bullets: {
            es: [
                'Desarrollé e implementé secciones específicas del sistema RAFAM Web, orientado a la gestión de cuentas corrientes y recaudación municipal.',
                'Amplié los modelos de datos y formularios para incorporar nuevas variables de cálculo en tasas y recursos comerciales, manteniendo la trazabilidad mediante un historial de cambios.',
                'Extendí el sistema RAFAM Web para gestionar múltiples inmuebles y contribuyentes asociados a un mismo comercio, atendiendo requerimientos específicos de distintas áreas.',
                'Integré la API de Mercado Pago al sistema de pagos existente del portal de autogestión de la Agencia Platense de Recaudación.',
            ],
            en: [
                'Developed and implemented specific sections of the RAFAM Web system, focused on current account management and municipal revenue collection.',
                'Expanded data models and forms to incorporate new calculation variables for fees and commercial resources, keeping traceability through a change history.',
                'Extended the RAFAM Web system to manage multiple properties and taxpayers associated with a single business, meeting specific requirements from different departments.',
                'Integrated the Mercado Pago API into the existing payment system of the Agencia Platense de Recaudación self-service portal.',
            ],
        },
    },
    {
        role: { es: 'Soporte técnico IT', en: 'IT Technical Support' },
        company: 'Freelance',
        period: { es: '2021 - Actualidad', en: '2021 - Present' },
        intro: {
            es: 'Realicé soporte técnico y mantenimiento de PCs y notebooks para clientes particulares, incluyendo:',
            en: 'Provided technical support and maintenance for PCs and laptops for individual clients, including:',
        },
        bullets: {
            es: [
                'Instalación y configuración de sistemas operativos.',
                'Mantenimiento, reparación y limpieza de componentes (incluyendo desmontaje y montaje completo del equipo).',
                'Optimización de discos y sistemas operativos.',
                'Asesoramiento personalizado en componentes y configuración de equipos.',
                'Atención de consultas técnicas y resolución de problemas de hardware y software.',
                'Pruebas y benchmarking de hardware.',
                'Ensamblaje completo y personalizado de PCs.',
            ],
            en: [
                'Operating system installation and configuration.',
                'Maintenance, repair and cleaning of components (including full disassembly and reassembly of the equipment).',
                'Disk and operating system optimization.',
                'Personalized advice on components and equipment setup.',
                'Handling technical inquiries and troubleshooting hardware and software problems.',
                'Hardware testing and benchmarking.',
                'Full custom PC assembly.',
            ],
        },
    },
]

export default function Experience({ theme, language }: props) {
    const dark = theme == 0
    const lang = language == 0 ? 'es' : 'en'

    const text = dark ? 'text-gray-200' : 'text-mist-700'
    const accent = dark ? 'text-purple-400' : 'text-cyan-600'
    const marker = dark ? 'marker:text-purple-400' : 'marker:text-cyan-600'
    const card = dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'
    const chip = dark ? 'bg-gray-700 text-amber-400' : 'bg-gray-200 text-pink-700'

    return (
        <div id="experience-section" className="flex min-h-screen flex-col items-center justify-center mb-30">
            <div className="flex w-full max-w-4xl flex-col items-center gap-10">

                <TextEffect className={`font-bebas text-7xl font-bold text-center ${text}`} per="line" preset='slide' delay={0.1} speedSegment={0.9}>
                    {language == 0 ? 'Experiencia' : 'Experience'}
                </TextEffect>

                <div className="flex w-full flex-col gap-6">
                    {jobs.map((job, i) => (
                        <InView
                            key={`${job.company}-${job.role.es}`}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                        >
                            <div className={`flex flex-col gap-4 rounded-2xl border-2 p-6 ${card}`}>

                                {/* Cargo, empresa y período */}
                                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                    <div>
                                        <h3 className={`font-bebas text-4xl ${text}`}>{job.role[lang]}</h3>
                                        <p className={`font-bebas text-2xl ${accent}`}>{job.company}</p>
                                    </div>
                                    <span className={`font-bebas text-2xl ${accent}`}>{job.period[lang]}</span>
                                </div>

                                {/* Tecnologías */}
                                {job.stack && (
                                    <div className="flex flex-wrap gap-2">
                                        {job.stack.map((tech) => (
                                            <span key={tech} className={`rounded-full px-3 py-1 text-sm ${chip}`}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Descripción */}
                                {job.intro && (
                                    <p className={`text-base ${text}`}>{job.intro[lang]}</p>
                                )}

                                <ul className={`list-disc space-y-2 pl-5 text-base ${text} ${marker}`}>
                                    {job.bullets[lang].map((bullet) => (
                                        <li key={bullet}>{bullet}</li>
                                    ))}
                                </ul>
                            </div>
                        </InView>
                    ))}
                </div>
            </div>
        </div>
    )
}