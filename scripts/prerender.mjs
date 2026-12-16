import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const rootDir = process.cwd()
const distDir = path.resolve(rootDir, 'dist')
const templatePath = path.join(distDir, 'index.html')
const ssrEntryPath = path.resolve(rootDir, '.ssr-tmp', 'entry-server.js')

const template = fs.readFileSync(templatePath, 'utf-8')
const { render } = await import(pathToFileURL(ssrEntryPath).href)

const ROOT_DIV = '<div id="root"></div>'
if (!template.includes(ROOT_DIV)) {
  throw new Error('Expected <div id="root"></div> placeholder in dist/index.html')
}

// 1. Pre-render English canonical page (/)
const enHtml = render('en')
const enDocument = template.replace(
  ROOT_DIV,
  `<div id="root" data-ssr-lang="en">${enHtml}</div>`,
)
fs.writeFileSync(templatePath, enDocument, 'utf-8')

// 2. Pre-render dedicated Japanese canonical page (/jp/)
const jpHtml = render('jp')
const jpTitle =
  'ハーディク・チェンブルカル (Hardik Chemburkar) — AI・MLエンジニア・データサイエンティスト 公式ポートフォリオ'
const jpDesc =
  'ハーディク・チェンブルカル（Hardik Chemburkar）公式ポートフォリオ。米国アリゾナ大学大学院データサイエンス修士（GPA 3.88）・OCI 2025認定。Coral TPUエッジAI、49万件論文RAG検索、16件の実務・研究プロジェクトと履歴書・職務経歴書を公開。日本就職・ビザ取得対応。'
const jpOgDesc =
  'アリゾナ大学大学院データサイエンス修士（GPA 3.88）・OCI 2025認定。Coral TPUオフラインエッジAI・49万件論文RAG基盤・16件のSTARプロジェクト。履歴書・職務経歴書ダウンロード可。'

let jpDocument = template
  .replace('<html lang="en" data-mode="en">', '<html lang="ja" data-mode="jp">')
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${jpTitle}</title>`)
  .replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${jpDesc}" />`,
  )
  .replace(
    '<link rel="canonical" href="https://hardikchemburkar.com/" />',
    '<link rel="canonical" href="https://hardikchemburkar.com/jp/" />',
  )
  .replace(
    '<meta property="og:url" content="https://hardikchemburkar.com/" />',
    '<meta property="og:url" content="https://hardikchemburkar.com/jp/" />',
  )
  .replace(
    '<meta property="og:locale" content="en_US" />',
    '<meta property="og:locale" content="ja_JP" />',
  )
  .replace(
    '<meta property="og:locale:alternate" content="ja_JP" />',
    '<meta property="og:locale:alternate" content="en_US" />',
  )
  .replace(
    /<meta property="og:title" content="[\s\S]*?" \/>/,
    `<meta property="og:title" content="${jpTitle}" />`,
  )
  .replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${jpOgDesc}" />`,
  )
  .replace(
    /<meta name="twitter:title" content="[\s\S]*?" \/>/,
    `<meta name="twitter:title" content="${jpTitle}" />`,
  )
  .replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${jpOgDesc}" />`,
  )
  .replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (_, open, jsonText, close) => {
      const ld = JSON.parse(jsonText)
      const profilePage = ld['@graph']?.find((n) => n['@type'] === 'ProfilePage')
      if (profilePage) {
        profilePage['@id'] = 'https://hardikchemburkar.com/jp/#profilepage'
        profilePage.url = 'https://hardikchemburkar.com/jp/'
        profilePage.name = jpTitle
        profilePage.inLanguage = 'ja'
      }
      return `${open}\n${JSON.stringify(ld, null, 2)}\n${close}`
    },
  )
  .replace(ROOT_DIV, `<div id="root" data-ssr-lang="jp">${jpHtml}</div>`)

const jpDir = path.join(distDir, 'jp')
fs.mkdirSync(jpDir, { recursive: true })
fs.writeFileSync(path.join(jpDir, 'index.html'), jpDocument, 'utf-8')

console.log(
  `Pre-rendered dist/index.html (${enHtml.length} chars EN) and dist/jp/index.html (${jpHtml.length} chars JP)`,
)
