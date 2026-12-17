import Reveal from '../components/Reveal'

const milestones = [
  {
    role: 'Full Stack Web Developer & SQA Engineer',
    org: 'Freelance & Product Teams',
    summary:
      'Building modern React applications with Tailwind CSS and Ant Design while designing end-to-end test plans to catch regressions early.',
  },
  {
    role: 'Frontend Developer',
    org: 'Web Applications',
    summary:
      'Developed responsive single-page interfaces, reusable component libraries, and accessible user flows with React and Vite.',
  },
  {
    role: 'Software Quality Assurance',
    org: 'Web & API Testing',
    summary:
      'Executed functional, regression, and cross-browser testing across web platforms to ensure reliable production releases.',
  },
]

const Journey = () => {
  return (
    <section id="journey" className="scroll-mt-20 py-24 bg-slate-50/70 border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Journey
            </h2>
            <p className="text-slate-600 mt-3 text-base sm:text-lg">
              My path across web engineering and software quality assurance.
            </p>
          </div>
        </Reveal>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-8">
          {milestones.map((item, index) => (
            <Reveal key={item.period} delay={index * 120}>
              <div className="group relative rounded-2xl bg-white p-6 border border-slate-200 shadow-2xs hover:shadow-md hover:border-emerald-200 transition-all duration-300">
                <span
                  aria-hidden="true"
                  className="absolute -left-33px sm:-left-41px top-9.5 h-4 w-4  rounded-full bg-white border-4 border-emerald-400 transition-transform duration-300 group-hover:scale-125"
                />
                <h3 className="inline-block text-lg  sm:text-xl font-semibold text-slate-900  bg-emerald-50 px-6 py-2 mb-2 rounded-full ">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-slate-500 mt-0.5">{item.org}</p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
                  {item.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Journey
