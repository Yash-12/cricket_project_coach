import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SplashScreen from './components/Auth/SplashScreen'
import Registration from './components/Auth/Registration'
import SportsSelection from './components/SportsSelection'
import ExperienceSelection from './components/ExperienceSelection'
import PhoneVerification from './components/Auth/PhoneVerification'
import Home from './components/Dashboard/Home'
import ClassesTraining from './components/Dashboard/ClassesTraining'
import QuickMatch from './components/Dashboard/QuickMatch'
import MyMatches from './components/Dashboard/MyMatches'
import MatchHistory from './components/Dashboard/MatchHistory'
import JoinRequests from './components/Dashboard/JoinRequests'
import Profile from './components/Dashboard/Profile'
import Navbar from './components/common/Navbar'

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="main-content">
          <Routes>
            {/* Auth Flow */}
            <Route path="/" element={<SplashScreen />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/select-sport" element={<SportsSelection />} />
            <Route path="/select-experience" element={<ExperienceSelection />} />
            <Route path="/verify-phone" element={<PhoneVerification />} />
            
            {/* Main App */}
            <Route path="/home" element={<Home />} />
            <Route path="/classes" element={<ClassesTraining />} />
            <Route path="/quick-matches" element={<QuickMatch />} />
            <Route path="/my-matches" element={<MyMatches />} />
            <Route path="/match-history" element={<MatchHistory />} />
            <Route path="/join-requests" element={<JoinRequests />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
        
        {/* Show navbar only for main app routes */}
        <Routes>
          <Route path="/home" element={<Navbar />} />
          <Route path="/classes" element={<Navbar />} />
          <Route path="/quick-matches" element={<Navbar />} />
          <Route path="/my-matches" element={<Navbar />} />
          <Route path="/match-history" element={<Navbar />} />
          <Route path="/join-requests" element={<Navbar />} />
          <Route path="/profile" element={<Navbar />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App