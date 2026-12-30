import { TextEffect } from '../components/motion-primitives/text-effect'
import { InView } from '../components/motion-primitives/in-view'
import profile_photo from '../assets/profile_photo.jpeg'

export default function About({ theme, language }: { theme: number; language: number }) {
    return (
        <div id="about-section" className="flex min-h-screen flex-col items-center justify-center px-6 pb-24">
            <div className="flex w-full max-w-5xl flex-col items-center gap-10 md:flex-row md:gap-16">

                {/* Columna de texto: título, rol y descripción */}
                <div className="flex flex-1 flex-col gap-4 text-left">
                    <TextEffect className={`font-bebas text-6xl font-bold md:text-7xl ${theme == 0 ? 'text-gray-200' : 'text-mist-700'}`} per="line" preset='slide' delay={0.1} speedSegment={0.9}>
                        Lautaro Francisco Bleiz
                    </TextEffect>
                    {language == 0 ?
                    <TextEffect className={`font-bebas text-4xl ${theme == 0 ? 'text-amber-600' : 'text-emerald-700'}`} per="line" preset='slide' delay={0.4} speedSegment={0.9}>
                        Desarrollador Web Full Stack
                    </TextEffect>
                    :
                    <TextEffect className={`font-bebas text-4xl ${theme == 0 ? 'text-amber-600' : 'text-emerald-700'}`} per="line" preset='slide' delay={0.4} speedSegment={0.9}>
                        Full Stack Web Developer
                    </TextEffect>}

                    {language == 0 ?
                    <TextEffect per="line" preset='blur' delay={0.7} speedSegment={1.5} className={`pt-4 text-xl ${theme == 0 ? 'text-gray-200' : 'text-mist-700'}`}>
                        Estudiante avanzado de las carreras Licenciatura en Sistemas, Licenciatura en Informática y Analista
                        Programador Universitario de la UNLP. Tengo conocimientos sólidos en HTML5, CSS3, JavaScript, TypeScript,
                        PHP, SQL, React, y Tailwind, entre otros. Adicionalmente, poseo conocimientos en la programación orientada a objetos
                        (POO), las estructuras de datos y java.
                        Poseo experiencia en soporte técnico y mantenimiento de equipos informáticos para
                        clientes particulares, incluyendo diagnóstico, reparación y actualización de hardware.
                        Actualmente trabajo como Desarrollador Web Full Stack en la Agencia Platense de Recaudación (APR) de la
                        Municipalidad de La Plata.
                    </TextEffect>
                    :
                    <TextEffect per="line" preset='blur' delay={0.7} speedSegment={1.5} className={`pt-4 text-xl ${theme == 0 ? 'text-gray-200' : 'text-mist-700'}`}>
                        Currently pursuing a degree in Computer Science at UNLP (University of National La Plata), with a
                        background in Programmer Analyst studies.
                        Proficient in HTML5, CSS3, JavaScript, TypeScript, PHP, SQL, React, and Tailwind. Experienced with OOP, data
                        structures, and Java.
                        Full Stack Web Developer at the Agencia Platense de Recaudación (Municipalidad de La Plata, La Plata,
                        Buenos Aires).
                        Prior experience in technical support and PC/laptop maintenance for individual clients, including
                        diagnostics, repair, and hardware upgrades.
                    </TextEffect>}
                </div>

                {/* Foto: arriba en mobile, a la derecha en escritorio */}
                <div className="order-first shrink-0 md:order-last">
                    <InView variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.5, delay: 0 }}>
                        <img src={profile_photo} alt="profile_photo" className={`h-56 w-56 rounded-full border-2 object-cover md:h-60 md:w-60 ${theme == 0 ? 'border-amber-600' : 'border-emerald-700'}`}/>
                    </InView>
                </div>

            </div>
        </div>
    )
}