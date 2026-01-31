import { useState } from 'react'
import Nav from './Nav'
import SideBar from './SideBar'
import Footer from './Footer'

export default function Layout({ children, navVariant = 'default', isTransparent = false, showFooter = false }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="relative">
      <Nav
        variant={navVariant}
        isSidebarOpen={sidebarOpen}
        onMenuClick={() => setSidebarOpen((o) => !o)}
        onClose={() => setSidebarOpen(false)}
        isTransparent={isTransparent}
      />
      <SideBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {children}
      {showFooter && <Footer />}
    </div>
  )
}
