import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { assetUrl } from '../utils/assetUrl.js'

const REQUIRED_ASSETS = [
  'CNAME',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  '8f4e2b91c7d34a60b5e192f4a8c37d06.txt',
  'assets/og-preview.jpg',
  'assets/hardik-photo.png',
  'assets/japan-studio-bg.jpg',
  'assets/line-qr.png',
  'assets/OCI25DSOCP.png',
  'assets/audio/tokyo-ambient-theme.mp3',
  'resumes/Hardik_Chemburkar_Resume.pdf',
  'resumes/Hardik_Chemburkar_Resume_Shokumu_Keirekisho.pdf',
  'resumes/Hardik_Chemburkar_Resume_Rirekisho.pdf',
  ...[
    'dhlit', 'hydrotek', 'podiumpulse', 'sentiment-nn', 'tucson-crime',
    'telco-churn', 'retail-eda', 'docker-etl', 'brazilian-ecom',
    'statistical-nlp', 'sparks-analytics', 'sign-language', 'movie-rec',
    'rl-snake', 'cv-suite', 'sports-car-3d',
  ].map((slug) => `assets/projects/${slug}.png`),
]

describe('assetUrl, CNAME & public asset manifest', () => {
  it('prefixes Vite BASE_URL without double slashes across root, relative, and subpath bases', () => {
    expect(assetUrl('/assets/OCI25DSOCP.png', '/portfolio/')).toBe('/portfolio/assets/OCI25DSOCP.png')
    expect(assetUrl('assets/OCI25DSOCP.png', './')).toBe('./assets/OCI25DSOCP.png')
    expect(assetUrl('assets/OCI25DSOCP.png', '/')).toBe('/assets/OCI25DSOCP.png')
    expect(assetUrl('resumes/Hardik_Chemburkar_Resume.pdf', './')).toBe('./resumes/Hardik_Chemburkar_Resume.pdf')
  })

  it('has CNAME=hardikchemburkar.com and every required portrait, badge, audio, 3 stamped resumes (with https://hardikchemburkar.com URI), and 16 project thumbnails', () => {
    for (const rel of REQUIRED_ASSETS) {
      const full = path.resolve(process.cwd(), 'public', rel)
      expect(fs.existsSync(full), `Missing public/${rel}`).toBe(true)
      if (rel === 'CNAME') {
        expect(fs.readFileSync(full, 'utf-8').trim()).toBe('hardikchemburkar.com')
      } else if (rel === '8f4e2b91c7d34a60b5e192f4a8c37d06.txt') {
        expect(fs.readFileSync(full, 'utf-8').trim()).toBe('8f4e2b91c7d34a60b5e192f4a8c37d06')
      } else if (rel === 'robots.txt' || rel === 'sitemap.xml' || rel === 'llms.txt') {
        expect(fs.readFileSync(full, 'utf-8')).toContain('https://hardikchemburkar.com/')
      } else {
        expect(fs.statSync(full).size).toBeGreaterThan(1000)
      }
    }

    const expectedUri = 'https://hardikchemburkar.com'
    const expectedUriHex = Buffer.from(expectedUri, 'ascii').toString('hex').toLowerCase()
    for (const pdfName of [
      'Hardik_Chemburkar_Resume.pdf',
      'Hardik_Chemburkar_Resume_Shokumu_Keirekisho.pdf',
      'Hardik_Chemburkar_Resume_Rirekisho.pdf',
    ]) {
      const pdfBytes = fs.readFileSync(path.resolve(process.cwd(), 'public', 'resumes', pdfName), 'latin1')
      const hasUri =
        pdfBytes.includes(expectedUri) || pdfBytes.toLowerCase().includes(expectedUriHex)
      expect(hasUri, `${pdfName} missing clickable https://hardikchemburkar.com URI`).toBe(true)
    }
  })

  it('includes valid SEO metadata (hreflang, og:image, twitter:card, parseable JSON-LD) and CSP security headers in index.html', () => {
    const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8')
    expect(html).toContain('http-equiv="Content-Security-Policy"')
    expect(html).toContain('name="referrer" content="strict-origin-when-cross-origin"')
    expect(html).toContain('hreflang="ja" href="https://hardikchemburkar.com/jp/"')
    expect(html).toContain('property="og:image" content="https://hardikchemburkar.com/assets/og-preview.jpg"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')

    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    expect(ldMatch, 'Missing JSON-LD structured data script').not.toBeNull()
    const ld = JSON.parse(ldMatch[1])
    expect(ld['@context']).toBe('https://schema.org')
    const person = ld['@graph'].find((node) => node['@type'] === 'Person')
    const profilePage = ld['@graph'].find((node) => node['@type'] === 'ProfilePage')
    expect(profilePage?.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/)
    expect(person?.name).toBe('Hardik Chemburkar')
    expect(Array.isArray(person?.alternateName) ? person.alternateName : [person?.alternateName]).toContain('ハーディク・チェンブルカル')
    expect(person?.url).toBe('https://hardikchemburkar.com/')
    expect(JSON.stringify(person?.sameAs)).not.toMatch(/instagram/i)
  })
})
