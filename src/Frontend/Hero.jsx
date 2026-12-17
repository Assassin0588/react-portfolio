import { ArrowRightOutlined } from '@ant-design/icons'

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      {/* Subtle decorative background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-2xl rounded-full bg-emerald-100/60 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-10 h-44 w-44 rounded-full bg-sky-100/60 blur-3xl animate-float-slow"
        style={{ animationDelay: '1.5s' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div
          className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs sm:text-sm font-medium mb-6"
          style={{ animationDelay: '0ms' }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for new projects
        </div>

        <h1
          className="animate-fade-up text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 text-balance"
          style={{ animationDelay: '100ms' }}
        >
          Muhammad Awais
          <span className="block bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent mt-3">
            Full Stack Web Developer &amp; SQA Engineer
          </span>
        </h1>

        <p
          className="animate-fade-up text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed text-balance"
          style={{ animationDelay: '200ms' }}
        >
          Building dynamic, feature-rich, and scalable web applications with clean code,
          reliable quality assurance, and thoughtful user experiences.
        </p>

        <div
          className="animate-fade-up flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: '300ms' }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('projects')
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-400 hover:bg-emerald-500 text-slate-950 font-semibold text-sm sm:text-base shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
          >
            View Projects
            <ArrowRightOutlined />
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('about')
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base border border-slate-200 hover:border-slate-300 transition-all duration-200 hover:-translate-y-0.5"
          >
            About Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
