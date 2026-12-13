import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { assetUrl } from '../utils/assetUrl.js'

const REQUIRED_ASSETS = [
  'assets/hardik-photo.png',
  'assets/japan-studio-bg.jpg',
  'assets/line-qr.png',
  'assets/OCI25DSOCP.png',
  'resumes/Hardik_Chemburkar_Master_Resume_EN.pdf',
  ...[
    'dhlit', 'hydrotek', 'podiumpulse', 'sentiment-nn', 'tucson-crime',
    'telco-churn', 'retail-eda', 'docker-etl', 'brazilian-ecom',
    'statistical-nlp', 'sparks-analytics', 'sign-language', 'movie-rec',
    'rl-snake', 'cv-suite', 'sports-car-3d',
  ].map((slug) => `assets/projects/${slug}.png`),
]

describe('assetUrl & public asset manifest', () => {
  it('prefixes Vite BASE_URL without double slashes', () => {
    expect(assetUrl('/assets/OCI25DSOCP.png', '/portfolio/')).toBe('/portfolio/assets/OCI25DSOCP.png')
    expect(assetUrl('assets/OCI25DSOCP.png', '/')).toBe('/assets/OCI25DSOCP.png')
    expect(assetUrl('resumes/Hardik_Chemburkar_Master_Resume_EN.pdf', '/portfolio')).toBe(
      '/portfolio/resumes/Hardik_Chemburkar_Master_Resume_EN.pdf',
    )
  })

  it('has every required portrait, badge, resume, and 16 project thumbnails on disk', () => {
    for (const rel of REQUIRED_ASSETS) {
      const full = path.resolve(process.cwd(), 'public', rel)
      expect(fs.existsSync(full), `Missing public/${rel}`).toBe(true)
      expect(fs.statSync(full).size).toBeGreaterThan(1000)
    }
  })
})
