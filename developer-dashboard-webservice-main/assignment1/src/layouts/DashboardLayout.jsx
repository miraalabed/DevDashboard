import Sidebar from '../components/Sidebar'

function DashboardLayout({ children }) {
  return (
    <div className="app-shell">
      
      <div className="app-body">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout
