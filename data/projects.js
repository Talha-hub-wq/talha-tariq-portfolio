import { matchProjectImages } from '@/lib/projectImages'

const projectsData = [
  {
    featured: true,
    category: 'AI / RAG Systems',
    period: '2025 – Present',
    title: 'Multi-LLM RAG Embedding Evaluation System',
    description:
      'Built a RAG evaluation platform that ingests documents, generates embeddings with five models, and compares retrieval quality side-by-side using hybrid search, RRF ranking, and optional cross-encoder reranking on PostgreSQL pgvector.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'OpenAI API', 'Gemini API', 'Docker'],
    github: 'https://github.com/Talha-hub-wq',
    demo: null,
    highlights: ['5-way parallel retrieval', 'Hybrid semantic + keyword search', 'Multi-provider embedding registry'],
  },
  {
    featured: true,
    category: 'Computer Vision / AI',
    period: '2025',
    title: 'MediaPipe Face & Body Landmark Detection',
    description:
      'Real-time computer vision service extracting 478-point 3D facial landmarks, body pose, and hand landmarks via dual REST + WebSocket architecture with facial-state inference and browser-based webcam demos.',
    tech: ['Python', 'FastAPI', 'MediaPipe', 'OpenCV', 'WebSocket', 'NumPy'],
    github: 'https://github.com/Talha-hub-wq',
    demo: null,
    highlights: ['478-point 3D landmarks', 'Real-time WebSocket streaming', 'Facial state inference'],
  },
  {
    featured: true,
    category: 'AI Agents / MCP',
    period: '2025',
    title: 'MCP Desktop Assistant',
    description:
      'Production-grade Model Context Protocol server enabling Claude Desktop and OpenAI interfaces to safely interact with local systems through 15+ tools, dual-LLM architecture, and multi-layer security validation.',
    tech: ['Python', 'FastMCP', 'OpenAI API', 'PostgreSQL', 'Model Context Protocol'],
    github: 'https://github.com/Talha-hub-wq',
    demo: null,
    highlights: ['15+ production tools', 'Dual-LLM architecture', 'Multi-layer security'],
  },
  {
    featured: false,
    category: 'AI Automation',
    period: '2025',
    title: 'AI News Automation Platform',
    description:
      'Intelligent news aggregation platform fetching from 4 sources, AI-powered summarization via GPT, automated daily delivery through GitHub Actions, and production Flask API on Render.',
    tech: ['Python', 'Flask', 'OpenAI API', 'GitHub Actions', 'Render', 'SMTP'],
    github: 'https://github.com/Talha-hub-wq',
    demo: null,
    highlights: ['Multi-source aggregation', 'AI summarization', 'Scheduled delivery'],
  },
  {
    featured: false,
    category: 'EdTech / AI',
    period: 'NTDP Project',
    title: 'Student Career & Job Recommendation System',
    description:
      'End-to-end AI-driven platform guiding students through career counseling, automated course assignment, AI interviews, dynamic resume creation, and recruiter-driven job matching.',
    tech: ['Python', 'FastAPI', 'Machine Learning', 'NLP', 'LLMs', 'SQL'],
    github: 'https://github.com/Talha-hub-wq',
    demo: null,
    highlights: ['Career path AI', 'Automated interviews', 'Job matching engine'],
  },
  {
    featured: false,
    category: 'Test Automation / AI',
    period: '2024 – 2025',
    title: 'BDD Test Scenario Generator',
    description:
      'Automated solution converting manual Excel test cases into reusable BDD scenarios using Azure AI Search and GPT, accelerating test automation readiness with step definition reuse.',
    tech: ['Python', 'Azure AI Search', 'GPT', 'Automation Frameworks'],
    github: 'https://github.com/Talha-hub-wq',
    demo: null,
    highlights: ['Excel to Gherkin conversion', 'Step definition reuse', 'Reduced manual QA effort'],
  },
]

export const projects = projectsData.map((project) => ({
  ...project,
  images: matchProjectImages(project.title),
}))
