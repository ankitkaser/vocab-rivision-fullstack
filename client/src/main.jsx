import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import MatchMeaningPage from './components/MatchMeaningPage.jsx'
import InputFilePage from './components/InputFilePage.jsx'
import { FileCardProvider} from './context/FileCardContext.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: (<InputFilePage/>),
  },
  {
    path: "/uploadfiles",
    element:(<MatchMeaningPage/>)
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FileCardProvider>
      <RouterProvider router={router}/>
    </FileCardProvider>   
  </StrictMode>,
)
