import { CodeOutlined, ExportOutlined, GithubOutlined } from '@ant-design/icons'
import Reveal from '../components/Reveal'
import todo from '../assets/todo.png'
import health from '../assets/hv.png'
import quetta from '../assets/qc.png'
const projects = [
  {
    title: 'Quetta Cafe App',
    description:
      'Responsive storefront with category filtering, Menu and optimized checkout flow.',
    tags: ['React', 'Tailwind CSS', 'Ant Design'],
    accent: 'from-emerald-400/20 via-teal-300/20 to-sky-400/20',
    github: 'https://github.com/Assassin0588/Quetta-cafe',
    demo: 'https://quetta-cafe-two.vercel.app/',
    image: quetta,
    t:"q"
  },
  {
    title: 'Todos App',
    description:
      'A simple Todo app with CRUD operations.',
    tags: ['React', 'Tailwind CSS', 'Ant Design'],
    accent: 'from-sky-400/20 via-indigo-300/20 to-emerald-400/20',
    github: 'https://github.com/Assassin0588/React-todo',
    demo: 'https://todo-iota-lilac.vercel.app/',
    image: todo,
    t:"t"
  },
  {
    title: 'Health Vanta',
    description:
      'Responsive storefront with category filtering, cart drawer, and optimized checkout flow.',
    tags: ['React', 'Tailwind CSS', 'Ant Design'],
    accent: 'from-emerald-400/20 via-teal-300/20 to-sky-400/20',
    github: 'https://github.com/Assassin0588/Health-vanta',
    demo: 'https://health-vanta.vercel.app/',
    image: health,
    t: "h"
  },
]

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-20 py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Projects
            </h2>
            <p className="text-slate-600 mt-3 text-base sm:text-lg">
              A few highlights showcasing full stack engineering, UI polish, and quality-first execution.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 110}>
              <article className="group h-full flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-xl hover:border-emerald-200 hover:-translate-y-1.5 transition-all duration-300">
                <div
                  className={`relative h-44 bg-linear-to-br ${project.accent} flex items-center justify-center overflow-hidden border-b border-slate-100`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.t}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-white/90 shadow-sm flex items-center justify-center text-emerald-600 text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <CodeOutlined />
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mt-2.5">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-slate-100 text-sm font-medium">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-950 transition-colors"
                      >
                        <GithubOutlined />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700 transition-colors"
                      >
                        <ExportOutlined />
                        Live Preview
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
