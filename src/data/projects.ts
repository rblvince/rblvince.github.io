// Every number here was checked by running the project's own test suite (see README).
export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  slug: string
  title: string
  logline: string
  proves: string[]
  cast: string[]
  tests: string
  banner: string
  links: ProjectLink[]
}

const GH = 'https://github.com/rblvince'

export const projects: Project[] = [
  {
    slug: 'martini-shot',
    title: 'Martini Shot',
    logline:
      'Paste a screenplay and get the production paperwork: free AI models propose the props, costumes and vehicles of each scene, a person approves them, then a draggable stripboard and a printable call sheet.',
    proves: [
      'A Fountain parser with golden files, and AI output forced into a JSON schema',
      'A chain of free models with fallback, timeouts and a daily cap, so nothing is paid',
      'AWS CDK: a container Lambda, S3 + CloudFront, deploys over GitHub OIDC with no stored keys',
    ],
    cast: ['React 19', 'Express 5', 'Prisma', 'PostgreSQL', 'AWS CDK', 'Playwright'],
    tests: '197 tests, axe on desktop and mobile',
    banner: '/brand/banner_martini-shot.png',
    links: [
      { label: 'Live demo', href: 'https://d27fclo86wvduf.cloudfront.net' },
      { label: 'Code', href: `${GH}/martini-shot` },
    ],
  },
  {
    slug: 'lendloop',
    title: 'LendLoop',
    logline:
      'Neighbours lend each other tools. The server decides who may approve, return or cancel a loan, and n8n sends the notifications and the overdue reminders.',
    proves: [
      'Role checks inside every backend function: the UI hides, the server decides',
      'One loan state machine, no overlapping loans, dates validated on the server',
      'HMAC-signed webhooks in both directions, retries that never send a duplicate',
    ],
    cast: ['Next.js 16', 'TypeScript', 'Convex', 'Clerk', 'n8n', 'Playwright'],
    tests: '89 tests in 11 files',
    banner: '/brand/banner_lendloop.png',
    links: [{ label: 'Code', href: `${GH}/lendloop` }],
  },
  {
    slug: 'la-redazione',
    title: 'La Redazione',
    logline:
      'A small editorial room: a team proposes a topic, debates it, checks sources and legal risks, votes and decides whether to publish. The database enforces the rules, not only the interface.',
    proves: [
      'Row-level security and PL/pgSQL workflow functions in Postgres',
      'Database tests on PGlite, no live Supabase needed',
      'CI on GitHub Actions, Dependabot, Playwright end to end',
    ],
    cast: ['Next.js 16', 'React 19', 'Supabase', 'PostgreSQL', 'Vitest', 'Playwright'],
    tests: '278 tests in 37 files',
    banner: '/brand/banner_la-redazione.png',
    links: [{ label: 'Code', href: `${GH}/la-redazione` }],
  },
  {
    slug: 'cineteca',
    title: 'Cineteca',
    logline:
      'An archive of 50 scenes from 11 landmark films, broken down shot by shot, with every claim tied to its source. AI agents search it through an MCP server.',
    proves: [
      'An MCP server with tool inputs validated by Zod',
      'Semantic search with pgvector and embeddings computed locally',
      'Model-drafted cards always marked as model output',
    ],
    cast: ['MCP', 'Node.js', 'PGlite', 'pgvector', 'Transformers.js', 'Zod'],
    tests: '74 unit tests',
    banner: '/brand/banner_cineteca.png',
    links: [{ label: 'Code', href: `${GH}/cineteca` }],
  },
  {
    slug: 'moviola',
    title: 'Moviola',
    logline:
      "Cineteca's Python twin: a REST API that searches the same film archive and lets Claude answer questions about it, citing only the scenes it retrieved.",
    proves: [
      'Retrieval-augmented answers with structured output and citations checked against the retrieved set',
      'FastAPI, SQLAlchemy and Alembic over Postgres + pgvector, typed end to end with strict pyright',
      'A non-root Docker image built in CI, with errors mapped to clear 502 and 503 responses',
    ],
    cast: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Claude API', 'Docker'],
    tests: '41 tests against a real pgvector database',
    banner: '/brand/banner_moviola.png',
    links: [{ label: 'Code', href: `${GH}/moviola` }],
  },
  {
    slug: 'picco',
    title: 'Picco',
    logline:
      "Reads a Twitch stream's chat replay, finds the moments it explodes and cuts them into vertical clips, downloading only the minutes it needs.",
    proves: [
      'Pure TypeScript functions for parsing, signals and peak detection',
      'An Express 5 API with a job queue for analyses and re-renders',
      'ffmpeg filter graphs tested against a real ffmpeg, 80% coverage threshold',
    ],
    cast: ['React 19', 'Vite', 'Express 5', 'TypeScript', 'ffmpeg', 'Vitest'],
    tests: '1,159 tests in 100 files',
    banner: '/brand/banner_picco.png',
    links: [{ label: 'Code', href: `${GH}/picco` }],
  },
  {
    slug: 'shot-atlas',
    title: 'Shot Atlas',
    logline:
      'A catalogue of 50 film shots, from the extreme long shot to the dolly zoom, each with its frame, the feeling it gives and how to film it with a phone.',
    proves: [
      'A React front end and a REST API built as two separate projects',
      'Auth0 sign-in, with writes allowed to the owner only',
      'Express 5 and Prisma over MySQL; filters and pagination kept in the URL',
    ],
    cast: ['React 19', 'Vite', 'Express 5', 'Prisma', 'MySQL', 'Auth0'],
    tests: '188 + 61 tests, 4 Playwright journeys',
    banner: '/brand/banner_shot-atlas.png',
    links: [
      { label: 'Front end', href: `${GH}/shot-atlas-react` },
      { label: 'API', href: `${GH}/shot-atlas-express` },
    ],
  },
  {
    slug: 'baracca-ultron',
    title: 'La Baracca di Ultron',
    logline:
      'Turns the real events of an AI coding session (a file read, a test run, a sub-agent sent off) into a pixel-art base where a crew moves through the rooms as it happens.',
    proves: [
      'Eight Claude Code hooks feeding a small Python server',
      'Live updates with Server-Sent Events, polling as a fallback',
      'A dependency-free canvas scene plus a React island for the history',
    ],
    cast: ['Canvas', 'JavaScript', 'Python', 'SSE', 'React 19', 'Supabase'],
    tests: '13 suites in one command',
    banner: '/brand/banner_baracca-ultron.png',
    links: [{ label: 'Code', href: `${GH}/baracca-ultron` }],
  },
]
