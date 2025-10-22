import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import { Routes,Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Footer from './components/Footer'
import ResumeGenerator from './pages/ResumeGenerator'
import Form from './components/Form'
import History1 from './pages/History1'
import PageNotFound from './pages/PageNotFound'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Routes>
      <Route path='/' element={<Landing/>}></Route>
      <Route path='/resumeGenerator' element={<ResumeGenerator/>}></Route>
      <Route path='/form' element={<Form/>}></Route>
      <Route path='/history' element={<History1/>}></Route>
      <Route path='*' element={<PageNotFound/>}></Route>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
