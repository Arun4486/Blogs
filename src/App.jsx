import { useState } from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom'
import { routes } from './Routes/Routing'
import { Toaster } from 'react-hot-toast'

function App() {

  return (
    <>
      <RouterProvider router = {routes}/>
      <Toaster/>
    </>
  )
}

export default App
