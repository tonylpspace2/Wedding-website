// src/App.jsx
import HeroSection from './components/HeroSection'
import HomeSection from './components/HomeSection'
import NewRegistration from './components/NewRegistration'
import ScrollLine from './components/ScrollLine'

function App() {
  return (
    <main className="bg-[#EBE7DF] relative min-h-screen no-scrollbar overflow-y-auto">
      {/* THE CONNECTING LINE */}
      
      <HeroSection />
      <HomeSection />
      <NewRegistration />
    </main>
  )
}
export default App