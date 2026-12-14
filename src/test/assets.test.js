import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { assetUrl } from '../utils/assetUrl.js'

const REQUIRED_ASSETS = [
  'CNAME',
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
})
