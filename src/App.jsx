import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        <Routes>
          <Route path="/" element={<h1 className="text-3xl font-bold text-center pt-20">HourHero</h1>} />
        </Routes>
      </main>
    </div>
  )
}

export default App