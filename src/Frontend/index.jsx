import Header from '../components/Header'
import About from './About'
import Contact from './Contact'
import Hero from './Hero'
import Journey from './Journey'
import Projects from './Projects'

const Frontend = () => {
  const year = new Date().getFullYear()
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <footer className="border-t border-slate-100 flex items-center justify-center gap-1 bg-slate-50/50 py-6 text-center text-sm text-slate-500">
        © {year} . All right reserved by <p className='text-emerald-600'>Muhammad Awais</p>.
      </footer>
    </div>
  )
}

export default Frontend
