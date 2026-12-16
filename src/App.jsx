import { useLocale } from './hooks/useLocale.js'
import { usePondRipple } from './hooks/usePondRipple.js'
import { PROFILE } from './data/profileData.js'
import { assetUrl } from './utils/assetUrl.js'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { SkillsSection } from './components/SkillsSection.jsx'
import { ProjectsSection } from './components/ProjectsSection.jsx'
import { CompetitionsSection } from './components/CompetitionsSection.jsx'
import { CredentialsSection } from './components/CredentialsSection.jsx'
import { ContactSection } from './components/ContactSection.jsx'
import { AmbientMusicPlayer } from './components/AmbientMusicPlayer.jsx'

export default function App({ initialLang } = {}) {
  const { lang, setLang } = useLocale(initialLang)
  usePondRipple()
  const isJp = lang === 'jp'

  return (
    <>
      <div
        className="anime-world-bg"
        style={{ backgroundImage: `url(${assetUrl(PROFILE.japanBg)})` }}
        aria-hidden="true"
      />

      <a href="#main-content" className="skip-link">
        {isJp ? '本文へスキップ' : 'Skip to main content'}
      </a>

      <div className="page-foreground">
        <Header lang={lang} onToggleLang={setLang} />

        <main id="main-content">
          <Hero lang={lang} />
          <SkillsSection lang={lang} />
          <ProjectsSection lang={lang} />
          <CompetitionsSection lang={lang} />
          <CredentialsSection lang={lang} />
          <ContactSection lang={lang} />
        </main>

        <AmbientMusicPlayer lang={lang} />
      </div>
    </>
  )
}
