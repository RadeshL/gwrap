import { useEffect, useState } from 'react'
import GhostFibers from './GhostFibers'
import './App.css'
import Slide01 from './slides/Slide01'
import Slide02 from './slides/Slide02'
import Slide03 from './slides/Slide03'
import Slide04 from './slides/Slide04'
import Slide05 from './slides/Slide05'
import Slide06 from './slides/Slide06'
import Slide07 from './slides/Slide07'
import Slide08 from './slides/Slide08'
import Slide09 from './slides/Slide09'
import Slide10 from './slides/Slide10'
import Slide11 from './slides/Slide11'
import Slide12 from './slides/Slide12'
import Slide13 from './slides/Slide13'
import Slide14 from './slides/Slide14'
import Slide15 from './slides/Slide15'
import Slide16 from './slides/Slide16'
import Slide17 from './slides/Slide17'
import Slide18 from './slides/Slide18'
import Slide19 from './slides/Slide19'
import Slide20 from './slides/Slide20'

const slides = [Slide01, Slide02, Slide03, Slide04, Slide05, Slide06, Slide07, Slide08, Slide09, Slide10, Slide11, Slide12, Slide13, Slide14, Slide15, Slide16, Slide17, Slide18, Slide19, Slide20]

function App() {
  const [activePage, setActivePage] = useState(0)
  const [username, setUsername] = useState('')

  const canMoveNext = activePage === 0
    ? username.trim().length > 0
    : activePage < slides.length

  const canMovePrevious = activePage > 0

  const goNext = () => {
    if (canMoveNext) setActivePage(current => current + 1)
  }

  const goPrevious = () => {
    if (canMovePrevious) setActivePage(current => current - 1)
  }

  useEffect(() => {
    const handleKeyDown = event => {
      if (event.key === 'ArrowRight') goNext()
      if (event.key === 'ArrowLeft') goPrevious()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activePage, username])

  const ActiveSlide = activePage > 0 ? slides[activePage - 1] : null

  return (
    <main className="github-wrapped">
      {activePage === 0 ? (
        <main className="showcase">
          <GhostFibers
            className="showcase__fibers"
            glowColor="#8b5cf6"
            layers={3}
            twist={0.8}
            threads={102}
            fiberStyle="dots"
            depthOfField={1}
            hoverEffect="focus"
            intro
            mouseInteraction
            lineColor="#dfd1fc"
            secondaryColor="#6f4ac5"
            gradient="depth"
            waves={1}
            volume={0.7}
            spread={1}
            scale={1}
            rotation={18}
            perspective={0.65}
            density={1.4}
            thickness={1}
            tips={0.3}
            foldGlow={1}
            speed={0.5}
            flow={0.4}
            rollSpeed={0.15}
            focusDepth={0}
            particles={0.3}
            sparkle={0.5}
            glow={1}
            brightness={1}
            vignette={0.3}
            grain={0.06}
            mouseStrength={1}
            pulseOnClick
          />
          <section className="showcase__copy" id="home">
            <h1>Git Wrapped</h1>
            <p className="description">A wrapped for your github activity in the past year</p>
            <input
              placeholder="Enter your Github username....."
              className="input"
              name="text"
              type="text"
              value={username}
              onChange={event => setUsername(event.target.value)}
            />
          </section>
        </main>
      ) : (
        <div className="slide-viewport">
          <ActiveSlide username={username} />
        </div>
      )}

      {activePage > 0 && (
        <button className="nav-arrow nav-arrow--left" type="button" onClick={goPrevious} aria-label="Previous slide">
          <span aria-hidden="true">←</span>
        </button>
      )}
      {activePage < slides.length && (
        <button className="nav-arrow nav-arrow--right" type="button" onClick={goNext} disabled={!canMoveNext} aria-label="Next slide">
          <span aria-hidden="true">→</span>
        </button>
      )}

      {activePage > 0 && (
        <div className="slide-progress" aria-label={`Slide ${activePage} of ${slides.length}`}>
          <span>{String(activePage).padStart(2, '0')}</span>
          <div><i style={{ width: `${(activePage / slides.length) * 100}%` }} /></div>
          <span>{String(slides.length).padStart(2, '0')}</span>
        </div>
      )}
    </main>
  )
}

export default App
