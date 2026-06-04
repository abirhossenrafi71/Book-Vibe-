import React from 'react'
import Navbar from '../component/shared/navbar/Navbar'
import { Outlet } from 'react-router'
import Footer from '../component/shared/footer/Footer'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="grow">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
