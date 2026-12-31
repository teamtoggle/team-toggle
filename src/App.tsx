import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import IntroPage from './pages/Intro/IntroPage'
import TeamPage from './pages/Team/TeamPage'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<IntroPage />} />
        <Route path="/team" element={<TeamPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
