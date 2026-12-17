import profile from '../assets/portfolio img.jpeg'
import Reveal from '../components/Reveal'

// const skills = [
//   'React & Vite',
//   'Tailwind CSS',
//   'Ant Design',
//   'JavaScript (ES6+)',
//   'Node.js & Express',
//   'Manual & Automated QA',
// ]

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 py-24 bg-slate-50/70 border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Introduction
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 mt-2">
              About Me
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <Reveal delay={100}>
            <div className="group relative max-w-md mx-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl bg-linear-to-tr from-emerald-200/60 to-sky-200/60 blur-lg opacity-60 group-hover:opacity-90 transition-opacity duration-500"
              />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <img
                  src={profile}
                  alt="Muhammad Awais profile"
                  className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="text-center md:text-left space-y-5">
              
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-justify">
               I'm a passionate Full Stack Web Developer & SQA Engineer specializing in creating dynamic, feature-rich, and scalable websites. I transform ideas into functional digital experiences, delivering custom portfolios and web solutions tailored to client needs.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-justify">
                With extensive experience in both development and quality assurance, I bring a unique perspective to building robust applications. My SQA background ensures that every project I deliver is thoroughly tested, reliable, and meets high-quality standards. I've successfully delivered multiple projects ranging from e-commerce platforms to custom web applications.
              </p>

             
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-justify">
                  I'm passionate about creating responsive designs, implementing modern frameworks, conducting comprehensive testing, and solving complex technical challenges. Whether it's building a portfolio from scratch, developing a full-stack application, performing quality assurance testing, or optimizing website performance, I bring dedication and attention to detail to every project.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2.5">
                  {/* {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white text-slate-700 border border-slate-200 shadow-2xs hover:border-emerald-300 hover:text-emerald-700 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))} */}
                </div>
              
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
