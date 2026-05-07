import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png' 

import { RouterProvider } from 'react-router-dom'
import { router } from './routes/routes.jsx';


function App() {
  return (
    <RouterProvider router={router} />
  )
}


export default App
