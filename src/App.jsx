import { Routes, Route, Link } from 'react-router-dom'
import ProfilePage from './pages/Profile.jsx'

function App() {
  return (
    <div className="min-h-screen bg-earth-100">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-primary-200 shadow-sm">
        <div className="max-w-content mx-auto px-6 md:px-12 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-h4 text-primary-600 font-semibold no-underline">
            <span className="text-2xl">🌱</span>
            HourHero
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/profile"
              className="text-body-sm text-primary-500 font-medium hover:text-primary-400 transition-colors duration-fast no-underline"
            >
              Profile
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Routes>
          <Route path="/" element={
            <div className="max-w-content mx-auto px-6 md:px-12 py-20 text-center">
              <h1 className="text-display text-primary-700 mb-4">HourHero</h1>
              <p className="text-body-lg text-neutral-500 max-w-2xl mx-auto">
                Impact tracking made simple. Log your volunteer hours, track your goals,
                and celebrate your community impact.
              </p>
              <Link
                to="/profile"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-button bg-primary-500 text-white text-body font-medium hover:bg-primary-400 active:bg-primary-600 transition-all duration-fast no-underline"
              >
                View Profile
              </Link>
            </div>
          } />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App