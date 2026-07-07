import { Outlet } from 'react-router-dom'
import { NavBar } from './NavBar'
import './Layout.css'

export function Layout() {
  return (
    <>
      <NavBar />
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <div className="container">MediBook — demo app, no real appointments are booked.</div>
      </footer>
    </>
  )
}
