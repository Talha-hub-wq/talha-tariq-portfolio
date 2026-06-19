import imageManifest from '@/data/imageManifest.json'

/**
 * Maps project titles to image filename keywords.
 * Only images that exist in imageManifest.json (synced from /image/) are returned.
 */
const PROJECT_IMAGE_RULES = [
  {
    titleKeywords: ['multi-llm', 'rag embedding'],
    fileKeywords: ['multi-llm', 'rag embedding', 'multiple embedding', 'embedding model', 'embedding evaluation'],
  },
  {
    titleKeywords: ['student career', 'job recommendation'],
    fileKeywords: ['student career', 'job recommendation', 'ntdb', 'ntdp', 'student development'],
  },
  {
    titleKeywords: ['ai news', 'news automation'],
    fileKeywords: ['ai news', 'global ai', 'news'],
  },
  {
    titleKeywords: ['mcp', 'desktop assistant'],
    fileKeywords: ['mcp'],
  },
  {
    titleKeywords: ['mediapipe', 'landmark detection'],
    fileKeywords: ['media pipeline', 'face detection', 'mediapipe', 'landmark'],
  },
  {
    titleKeywords: ['bdd', 'test scenario'],
    fileKeywords: ['bdd', 'test generation', 'test scenario'],
  },
]

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1677442d019cecf8d1b94b565277f855bb2e8f8?w=800&h=500&fit=crop'

const syncedPaths = new Set(imageManifest.map((entry) => entry.path))

function fileMatchesKeywords(originalName, keywords) {
  const normalized = originalName.toLowerCase()
  return keywords.some((kw) => normalized.includes(kw))
}

export function matchProjectImages(title) {
  const titleNormalized = title.toLowerCase()

  const rule = PROJECT_IMAGE_RULES.find((entry) =>
    entry.titleKeywords.some((kw) => titleNormalized.includes(kw))
  )

  if (!rule) {
    return [FALLBACK_IMAGE]
  }

  const matched = imageManifest
    .filter((entry) => fileMatchesKeywords(entry.original, rule.fileKeywords))
    .map((entry) => entry.path)
    .filter((imgPath) => syncedPaths.has(imgPath))

  return matched.length > 0 ? matched : [FALLBACK_IMAGE]
}

export function matchProjectImage(title) {
  return matchProjectImages(title)[0]
}

export function isLocalImage(src) {
  return src?.startsWith('/')
}
