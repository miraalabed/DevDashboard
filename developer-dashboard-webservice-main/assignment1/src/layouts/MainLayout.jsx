import Navbar from '../components/Navbar'

function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="public-main">{children}</main>
    </div>
  )
}

export default MainLayout
