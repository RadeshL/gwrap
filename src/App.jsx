import GhostFibers from './GhostFibers'
import './App.css'

function App() {
  return (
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
          class="input"
          name="text"
          type="text"
        />

      </section>
    </main>
  )
}

export default App
