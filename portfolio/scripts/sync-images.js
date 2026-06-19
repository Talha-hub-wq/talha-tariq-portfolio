const fs = require('fs')
const path = require('path')

const sourceDir = path.join(__dirname, '../../image')
const destDir = path.join(__dirname, '../public/images')
const manifestPath = path.join(__dirname, '../data/imageManifest.json')

function slugify(name) {
  return name
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
}

if (!fs.existsSync(sourceDir)) {
  console.log('No image/ folder found at workspace root — skipping sync.')
  process.exit(0)
}

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true })
}

const files = fs.readdirSync(sourceDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
const manifest = []

files.forEach((file) => {
  const slug = slugify(path.parse(file).name)
  const ext = path.extname(file).toLowerCase()
  const publicPath = `/images/${slug}${ext}`
  const dest = path.join(destDir, `${slug}${ext}`)

  fs.copyFileSync(path.join(sourceDir, file), dest)
  manifest.push({ original: file, path: publicPath })
  console.log(`Synced: ${file} → ${slug}${ext}`)
})

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2))
console.log(`\nDone — ${files.length} image(s) synced. Manifest written to data/imageManifest.json`)
