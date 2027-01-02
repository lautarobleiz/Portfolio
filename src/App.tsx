import { useState } from 'react'
import About from './views/About'
import Experience from './views/Experience'
import Navbar from './components/Navbar'
import Projects from './views/Projects'
import ScrollToTop from './components/ScrollToTop'
import { HeroHighlight } from './components/ui/hero-highlight'


function App() {

  const [language, setLanguage] = useState(0) //0 es español, 1 es inglés
  const [theme, setTheme] = useState(0) //0 es oscuro, 1 es claro
  const [, setActualView] = useState(0) //0 es Sobre mí, 1 es Proyectos, 2 es Experiencia

  function scrollToSection(sectionId: string) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleClick(id: number){
    switch(id){
      case 1: 
        setActualView(0);
        scrollToSection('about-section');
        break;
      case 2: 
        setActualView(1);
        scrollToSection('experience-section');
        break;
      case 3:
        setActualView(2);
        scrollToSection('projects-section');
        break;
      case 4:
        (language == 0) ? setLanguage(1) : setLanguage(0);
        break;
      case 5:
        (theme == 0) ? setTheme(1) : setTheme(0);
        break;
    }
  }

  
  return (
    <div id="main-container-app" className={`min-h-screen w-full ${theme === 0 ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <HeroHighlight theme={theme} containerClassName="h-auto min-h-screen" className="w-full">
        <Navbar theme={theme} language={language} onNavigate={handleClick} />
        <ScrollToTop theme={theme} language={language} />
        <About theme={theme} language={language} />
        <Experience theme={theme} language={language}/>
        <Projects theme={theme} language={language} />
      </HeroHighlight>
    </div>
  )

}

export default App