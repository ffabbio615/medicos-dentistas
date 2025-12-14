
import { Route, Routes } from 'react-router-dom'
import './App.scss'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home/Home'
import BeAVolunteer from './pages/BeAVolunteer/BeAVolunteer'

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/be-a-volunteer" element={<BeAVolunteer />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
