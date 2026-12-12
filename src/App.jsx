import { useLocale } from './hooks/useLocale.js'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { SkillsSection } from './components/SkillsSection.jsx'
import { ProjectsSection } from './components/ProjectsSection.jsx'
import { CompetitionsSection } from './components/CompetitionsSection.jsx'
import { CredentialsSection } from './components/CredentialsSection.jsx'
import { ContactSection } from './components/ContactSection.jsx'

export default function App() {
  const { lang, setLang } = useLocale()
  const isJp = lang === 'jp'

  return (
    <>
      <a href="#main-content" className="skip-link">
        {isJp ? '本文へスキップ' : 'Skip to main content'}
      </a>

      <Header lang={lang} onToggleLang={setLang} />

      <main id="main-content">
        <Hero lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsSection lang={lang} />
        <CompetitionsSection lang={lang} />
        <CredentialsSection lang={lang} />
        <ContactSection lang={lang} />
      </main>
    </>
  )
}
