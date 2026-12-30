// Turns public/resume/index.html into the PDF people download and the preview
// image on the homepage. The pre-commit hook runs it whenever the resume changes.
//   npm run resume          rebuild both files
//   npm run resume:check    fail if they are out of date (runs before every build)
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const at = (...p) => path.join(root, ...p)
const sources = ['public/resume/index.html', 'public/resume/styles.css']
const pdf = at('public/Jonathan-Gallardo-Kerth-Resume.pdf')
const preview = at('public/resume/preview.png')
const hashFile = at('scripts/resume.hash')

const hash = createHash('sha256')
for (const f of sources) {
  hash.update(fs.readFileSync(at(f), 'utf8').replace(/\r\n/g, '\n'))
}
const current = hash.digest('hex')

function stop(message) {
  console.error(`\nResume: ${message}\n`)
  process.exit(1)
}

if (process.argv.includes('--check')) {
  const built = fs.existsSync(hashFile)
    ? fs.readFileSync(hashFile, 'utf8').trim()
    : ''
  if (built !== current || !fs.existsSync(pdf) || !fs.existsSync(preview)) {
    stop(
      'the PDF and preview are out of date. Run npm run resume, then commit.'
    )
  }
  console.log('Resume: PDF and preview match index.html')
  process.exit(0)
}

const chrome =
  process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
if (process.platform !== 'darwin' || !fs.existsSync(chrome)) {
  stop('building the PDF needs a Mac with Google Chrome installed.')
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'resume-'))
try {
  const newPdf = path.join(tmp, 'resume.pdf')
  execFileSync(
    chrome,
    [
      '--headless',
      '--no-pdf-header-footer',
      `--user-data-dir=${path.join(tmp, 'profile')}`,
      `--print-to-pdf=${newPdf}`,
      pathToFileURL(at(sources[0])).href,
    ],
    { stdio: 'ignore', timeout: 60_000 }
  )

  const raw = fs.readFileSync(newPdf, 'latin1')
  const pages = (raw.match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length
  if (pages !== 1) {
    stop(
      `it must fit on one page, but it came out as ${pages}. Nothing was changed.`
    )
  }
  if (!/\/FontName\s*\/[A-Z]+\+Inter/.test(raw)) {
    stop(
      'the Inter font did not load. Check your internet connection and try again.'
    )
  }

  const big = path.join(tmp, 'preview.png')
  execFileSync(
    'sips',
    ['-s', 'format', 'png', '-z', '2588', '1999', newPdf, '--out', big],
    { stdio: 'ignore' }
  )
  const { default: sharp } = await import('sharp')
  const image = await sharp(big)
    .flatten({ background: '#ffffff' })
    .png({ palette: true, colours: 64, dither: 0, compressionLevel: 9 })
    .toBuffer()

  fs.copyFileSync(newPdf, pdf)
  fs.writeFileSync(preview, image)
  fs.writeFileSync(hashFile, `${current}\n`)
  console.log(
    `Resume: built a one-page PDF and preview (${Math.round(image.length / 1024)} KB)`
  )
} finally {
  fs.rmSync(tmp, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 200,
  })
}
