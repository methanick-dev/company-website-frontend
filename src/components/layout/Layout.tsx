import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { useUIStore } from '@/store/uiStore'
import { useEffect } from 'react'

export default function Layout() {
  const { darkMode } = useUIStore()

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}