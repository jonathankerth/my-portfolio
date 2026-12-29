import Head from 'next/head'
import Image from 'next/image'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import SPALayout from '../components/SPALayout'
import Section from '../components/Section'
import SectionDivider from '../components/SectionDivider'
import AnimatedText from '../components/AnimatedText'
import FeaturedProject from '../components/FeaturedProject'
import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaDownload,
} from 'react-icons/fa'
import { FaMeta, FaSquareXTwitter } from 'react-icons/fa6'
import resumePreview from '../../public/resume-2026-11-28.png'

// resumePreview is a picture of this PDF. When the PDF changes, re-export the
// image under a new dated filename and bump ?v= here.
const resumePdf =
  'https://jonathankerth-resume.s3.us-west-2.amazonaws.com/Jonathan-Gallardo-Kerth-Resume.pdf?v=2026-11-28'

// Shown in search results and link previews
const siteDescription =
  'Full-stack developer in Portland, Oregon, building web apps with React, Next.js, TypeScript, Python and AWS. Currently at Portland General Electric.'

const previewImage = 'https://www.jonathankerth.com/og-image.png'

const ImageCarousel = dynamic(() => import('../components/ImageCarousel'), {
  ssr: false,
  loading: () => (
    <div
      className="w-full bg-white/40 dark:bg-white/[0.04] rounded-2xl border border-black/10 dark:border-white/10"
      style={{ aspectRatio: '4 / 3' }}
      aria-label="Loading photo carousel"
      role="status"
    />
  ),
})

const catIconPath = '/white_cat_favicon.png'

const featuredProject = {
  id: 15,
  title: 'Toffee Links',
  role: 'Co-owner & lead developer',
  description:
    'An Everton transfer-rumour tracker, with AI built into the whole product. A Python pipeline pulls posts from X, and Claude reads each one, scores how reliable it is and picks out the players involved. The app adds player stats, then an admin approves each rumour before it goes public. I designed and built it solo.',
  stack: [
    'Next.js 15',
    'TypeScript',
    'Python',
    'Firebase / Firestore',
    'Stripe',
    'SportMonks v3 API',
    'Anthropic API',
    'Vercel & GCP',
  ],
  highlights: [
    {
      label: 'Claude as the filter',
      text: 'Scores every post from 1 to 5 for reliability and returns structured data. 7,000+ posts since August 2026.',
    },
    {
      label: 'AI for fans',
      text: 'Claude grades a fan\u2019s transfer plans like a sporting director, and fans can argue back over several rounds.',
    },
    {
      label: 'Built to be trusted',
      text: '4,500+ automated tests, including replays of past admin decisions through the AI pipeline.',
    },
    {
      label: 'In real use',
      text: '100 to 200 daily users in transfer windows, 16,000+ fan votes, and premium features for members through Stripe.',
    },
  ],
  link2: 'https://www.toffeelinks.app/',
  image: '/toffeelinks-preview.png',
}

const techStackSections = [
  {
    title: 'Frontend',
    items: [
      { name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
      {
        name: 'JavaScript',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
      },
      { name: 'React', url: 'https://react.dev/' },
      { name: 'Next.js', url: 'https://nextjs.org/' },
      { name: 'React Native', url: 'https://reactnative.dev/' },
      { name: 'Vite', url: 'https://vitejs.dev/' },
      { name: 'Redux Toolkit', url: 'https://redux-toolkit.js.org/' },
      { name: 'Tailwind CSS', url: 'https://tailwindcss.com/' },
      { name: 'Material UI', url: 'https://mui.com/' },
      { name: 'Figma', url: 'https://www.figma.com/' },
    ],
  },
  {
    title: 'Backend & APIs',
    items: [
      { name: 'Node.js', url: 'https://nodejs.org/' },
      { name: 'Express', url: 'https://expressjs.com/' },
      { name: 'Python', url: 'https://www.python.org/' },
      { name: 'Firebase', url: 'https://firebase.google.com/' },
      { name: 'OAuth', url: 'https://oauth.net/2/' },
      { name: 'Stripe', url: 'https://stripe.com/docs' },
      {
        name: 'Spotify API',
        url: 'https://developer.spotify.com/documentation/web-api',
      },
      {
        name: 'Discord API',
        url: 'https://discord.com/developers/docs/intro',
      },
    ],
  },
  {
    title: 'AI & LLM',
    items: [
      { name: 'Anthropic API', url: 'https://docs.claude.com/' },
      { name: 'Claude Code', url: 'https://claude.com/claude-code' },
      { name: 'OpenAI API', url: 'https://platform.openai.com/docs' },
      { name: 'MCP', url: 'https://modelcontextprotocol.io/' },
      { name: 'Ollama', url: 'https://ollama.com/' },
      { name: 'Kiro', url: 'https://kiro.dev/' },
    ],
  },
  {
    title: 'Cloud & Data',
    items: [
      { name: 'AWS', url: 'https://aws.amazon.com/' },
      { name: 'GCP', url: 'https://cloud.google.com/' },
      { name: 'AWS Lambda', url: 'https://aws.amazon.com/lambda/' },
      { name: 'API Gateway', url: 'https://aws.amazon.com/api-gateway/' },
      { name: 'Cognito', url: 'https://aws.amazon.com/cognito/' },
      { name: 'S3', url: 'https://aws.amazon.com/s3/' },
      { name: 'DynamoDB', url: 'https://aws.amazon.com/dynamodb/' },
      { name: 'RDS', url: 'https://aws.amazon.com/rds/' },
      { name: 'PostgreSQL', url: 'https://www.postgresql.org/' },
      { name: 'Snowflake', url: 'https://www.snowflake.com/' },
      { name: 'MongoDB', url: 'https://www.mongodb.com/' },
      { name: 'Docker', url: 'https://www.docker.com/' },
      { name: 'Terraform', url: 'https://www.terraform.io/' },
    ],
  },
  {
    title: 'DevOps & Tooling',
    items: [
      { name: 'Vercel', url: 'https://vercel.com/' },
      { name: 'Jenkins', url: 'https://www.jenkins.io/' },
      { name: 'GitHub Actions', url: 'https://github.com/features/actions' },
      { name: 'Playwright', url: 'https://playwright.dev/' },
      { name: 'Vitest', url: 'https://vitest.dev/' },
      { name: 'Jest', url: 'https://jestjs.io/' },
      { name: 'Lighthouse CI', url: 'https://github.com/GoogleChrome/lighthouse-ci' },
      { name: 'Cucumber', url: 'https://cucumber.io/' },
      { name: 'Jira', url: 'https://www.atlassian.com/software/jira' },
    ],
  },
]

const SocialLink = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="group p-3 rounded-full bg-white/70 dark:bg-white/[0.06] border border-black/10 dark:border-white/10 hover:bg-white dark:hover:bg-white/[0.12] hover:border-black/20 dark:hover:border-white/20 transition-colors duration-300"
  >
    <Icon className="text-2xl text-black/80 dark:text-white/80 group-hover:text-black dark:group-hover:text-white transition-colors duration-300" aria-hidden="true" />
  </a>
)

export default function Home() {
  return (
    <SPALayout>
      <Head>
        <title>Jonathan Gallardo-Kerth | Full-Stack Developer Portfolio</title>
        <meta
          name="description"
          content={siteDescription}
        />
        <link rel="icon" href={catIconPath} />
        <link rel="apple-touch-icon" href={catIconPath} />
        <meta name="theme-color" content="#000000" />

        {/* SEO: Canonical URL */}
        <link rel="canonical" href="https://jonathankerth.com" />

        {/* SEO: Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Jonathan Gallardo-Kerth | Full-Stack Developer" />
        <meta property="og:description" content={siteDescription} />
        <meta property="og:image" content={previewImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Jonathan Gallardo-Kerth, Full-Stack Developer" />
        <meta property="og:url" content="https://jonathankerth.com" />
        <meta property="og:site_name" content="Jonathan Gallardo-Kerth Portfolio" />
        <meta property="og:locale" content="en_US" />

        {/* SEO: Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Jonathan Gallardo-Kerth | Full-Stack Developer" />
        <meta name="twitter:description" content={siteDescription} />
        <meta name="twitter:image" content={previewImage} />
        <meta name="twitter:creator" content="@jonathankerth" />

        {/* SEO: Additional meta */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Jonathan Gallardo-Kerth" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Jonathan Gallardo-Kerth',
              url: 'https://jonathankerth.com',
              jobTitle: 'Full-Stack Developer',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Portland',
                addressRegion: 'OR',
                addressCountry: 'US',
              },
              sameAs: [
                'https://www.linkedin.com/in/jonathankerth',
                'https://github.com/jonathankerth',
                'https://twitter.com/jonathankerth',
              ],
            }),
          }}
        />
      </Head>

      {/* Hero Section */}
      <Section id="home" variant="hero">
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <h1 className="sr-only">Jonathan Gallardo-Kerth - Full-Stack Developer Portfolio</h1>
          <AnimatedText
            text="Welcome, I'm Jonathan Gallardo-Kerth"
            className="text-5xl md:text-6xl font-bold mb-8 text-black dark:text-white"
          />
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl text-black/70 dark:text-white/70 max-w-3xl mx-auto leading-relaxed"
          >
            Full-Stack Developer and co-owner of Toffee Links
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-sm md:text-base text-black/60 dark:text-white/60 max-w-3xl mx-auto tracking-wide"
          >
            Portland, Oregon, USA
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-6 mt-12"
          >
            <SocialLink
              href="mailto:jonathanpkerth@gmail.com"
              icon={FaEnvelope}
              label="Email"
            />
            <SocialLink
              href="https://www.linkedin.com/in/jonathankerth"
              icon={FaLinkedin}
              label="LinkedIn"
            />
            <SocialLink
              href="https://github.com/jonathankerth"
              icon={FaGithub}
              label="GitHub"
            />
            <SocialLink
              href="https://twitter.com/jonathankerth"
              icon={FaSquareXTwitter}
              label="Twitter"
            />
            <SocialLink
              href="https://www.threads.net/@jonathankerth"
              icon={FaMeta}
              label="Threads"
            />
          </motion.div>
        </motion.div>
      </Section>

      <SectionDivider />

      {/* About Section */}
      <Section id="about">
        <div className="text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-8">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="bg-white/70 dark:bg-white/[0.04] rounded-2xl p-6 border border-black/10 dark:border-white/10">
                <p className="text-lg text-black/70 dark:text-white/70 leading-relaxed">
                  I&apos;m a full-stack developer based in Portland, Oregon,
                  working mostly in JavaScript and Python. At Portland General
                  Electric, I build internal tools that track, build, and
                  predict the crews needed for ongoing grid maintenance and
                  outage support, including storm resource prediction. Outside of work,
                  my main focus is Toffee Links, an Everton transfer-rumours
                  site I co&#8209;own.
                </p>
              </div>
              <div className="bg-white/70 dark:bg-white/[0.04] rounded-2xl p-6 border border-black/10 dark:border-white/10">
                <p className="text-lg text-black/70 dark:text-white/70 leading-relaxed">
                  Outside of software engineering, I&apos;m a home lab
                  enthusiast, 3D printer tinkerer, runner, general nerd, home
                  chef, pet parent, and traveler who has been to all seven
                  continents. My home lab runs two NAS servers, one for photo
                  backups and one that keeps my security camera footage stored
                  locally.
                </p>
              </div>
            </div>
            <div>
              <ImageCarousel />
            </div>
          </div>
        </div>
      </Section>

      <SectionDivider />

      {/* Resume Section */}
      <Section id="resume" variant="fullWidth">
        <div className="text-center space-y-8">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white text-center">
              Resume
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-black/85 dark:hover:bg-white/90 shadow-md hover:shadow-lg"
                download
                aria-label="Download Jonathan Gallardo-Kerth's resume as PDF"
              >
                <FaDownload className="text-sm" aria-hidden="true" />
                <span>Download (PDF)</span>
              </a>
              {/* Mobile-only inline view link — the preview is too small to read on phones */}
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="md:hidden inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/70 dark:bg-white/[0.06] border border-black/10 dark:border-white/10 text-sm font-medium text-black dark:text-white transition-all duration-300 hover:bg-white dark:hover:bg-white/[0.12]"
                aria-label="Open résumé in a new tab"
              >
                <span>View Resume</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          {/* Inline résumé — desktop/tablet only. Mobile gets the View Résumé link above. */}
          <div className="hidden md:block bg-white/70 dark:bg-white/[0.04] rounded-2xl p-4 border border-black/10 dark:border-white/10 shadow-lg max-w-4xl mx-auto relative">
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Jonathan Gallardo-Kerth's resume PDF in a new tab"
              className="block"
            >
              <Image
                src={resumePreview}
                alt="Preview of Jonathan Gallardo-Kerth's one-page resume"
                className="w-full h-auto rounded-xl shadow-lg"
                sizes="(max-width: 960px) 100vw, 864px"
              />
            </a>
          </div>
        </div>
      </Section>

      <SectionDivider />

      {/* Featured Work — single flagship product */}
      <section id="projects" className="py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-12 space-y-10">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white">
              Toffee Links
            </h2>
          </div>

          <FeaturedProject project={featuredProject} />
        </div>
      </section>

      <SectionDivider />

      {/* Tech Stack Section */}
      <Section id="tech-stack" variant="compact">
        <div className="text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-8">
            Tech Stack
          </h2>
          <div className="space-y-8">
            {techStackSections.map((section, sectionIndex) => (
              <div
                key={section.title}
                className="space-y-3"
              >
                <h3 className="text-sm font-semibold tracking-widest uppercase text-black/60 dark:text-white/60 text-left">
                  {section.title}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {section.items.map((tech) => (
                    <a
                      key={`${section.title}-${tech.name}`}
                      href={tech.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white/70 dark:bg-white/[0.04] rounded-xl px-4 py-3 border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all duration-300 hover:bg-white dark:hover:bg-white/[0.08] h-16 flex items-center justify-center"
                    >
                      <div className="text-black/80 dark:text-white/80 font-medium text-sm group-hover:text-black dark:group-hover:text-white transition-colors duration-300 text-center leading-snug">
                        {tech.name}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

    </SPALayout>
  )
}
