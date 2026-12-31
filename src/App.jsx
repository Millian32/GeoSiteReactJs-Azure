import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router'
import Menu from './components/Menu.jsx'
import { galleries } from './data/galleries.js'
import { jobCategories } from './data/jobs.js'
import Contact from './pages/Contact.jsx'
import FlushPurge from './pages/FlushPurge.jsx'
import Gallery from './pages/Gallery.jsx'
import Home from './pages/Home.jsx'
import Jobs from './pages/Jobs.jsx'
import NotFound from './pages/NotFound.jsx'
import WhatIsGeothermal from './pages/WhatIsGeothermal.jsx'
import WhatWeDo from './pages/WhatWeDo.jsx'

// Keeps bookmarks and search results from the old ASP.NET site working.
const legacyPages = {
  '/Home': '/',
  '/Home/Index': '/',
  '/Home/Contact': '/contact',
  '/Home/FlushPurge': '/flushing-purging',
  '/Home/WhatWeDo': '/what-we-do',
  '/Home/WhatIsGeothermal': '/what-is-geothermal',
  ...Object.fromEntries(jobCategories.map((c) => [`/Home/${c.legacyPage}`, `/jobs/${c.slug}`])),
}

function LegacyGallery() {
  const [params] = useSearchParams()
  const gallery = galleries.find((g) => g.legacyKey === params.get('menuSelected'))
  return <Navigate to={gallery ? `/photos/${gallery.slug}` : '/'} replace />
}

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.scrollTop = 0
  }, [pathname])

  return (
    <>
      <header>
        <div className="content-wrapper header-content">
          <div className="title">
            <h1>Bruns Headering Inc.</h1>
            <h3>COMMERCIAL GEOTHERMAL SYSTEMS</h3>
          </div>
          <Menu />
        </div>
      </header>

      <div id="body">
        <main className={pathname === '/' ? 'home-main' : 'content-wrapper main-content'}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs/:category" element={<Jobs />} />
            <Route path="/flushing-purging" element={<FlushPurge />} />
            <Route path="/photos/:slug" element={<Gallery />} />
            <Route path="/what-is-geothermal" element={<WhatIsGeothermal />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/Home/PicsListView" element={<LegacyGallery />} />
            {Object.entries(legacyPages).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>

      <footer>
        <div className="content-wrapper">
          <p>&copy; {new Date().getFullYear()} - MDW</p>
        </div>
      </footer>
    </>
  )
}
