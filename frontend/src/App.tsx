
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '../src/assets/css/projects.css'
import '../src/assets/css/admin.css'
import '../src/assets/css/Account.css'
import Header from './components/common/header'
import Hero from './components/sections/hero'
import About from './components/sections/about'
import Skills from './components/sections/skills'
import Projects from './components/sections/projects'
import Contact from './components/sections/Contact'
import Footer from './components/common/Footer'
import LoginForm from './components/account/LoginForm'
import AdminDashboard from './components/admin/Dashboard/Dashboard'
import ProtectedRoute from './components/common/ProtectedRoute'

function App() {
  return (
    <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginForm />} />
          {/* Main website routes */}
          <Route path="/" element={
            <>
             <Header/>
              <Hero/> 
              <About/>
              <Skills/>
              <Projects/>
              <Contact/>
              <Footer/>
            </>
          } />
          
          {/* Admin routes */}
          <Route path="/admin" element={
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
        </Routes>
    </Router>
  )
}

export default App
