import MagicRings from '../MagicRings'
import { NumberTicker } from './be-ui-number-animation.jsx'

const Slide02 = () => (
  <section
    className="wrapped-slide slide-02"
    style={{
      position: 'relative',
      minHeight: '100vh',
      width: '100%',
      display: 'grid',
      placeItems: 'center',
      overflow: 'hidden',
      isolation: 'isolate',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <MagicRings
        className="slide-rings"
        ringCount={4}
        color="#22C55E"
        colorTwo="#A855F7"
        motion="ripple"
      />
    </div>

    <div
      style={{
        position: 'relative',
        zIndex: 2,
        width: '90%',
        maxWidth: '1000px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '24px',
        margin: '0 auto',
      }}
    >
      <NumberTicker
        value={402134}
        startOnView={true}
        duration={1.5}
        stagger={0.08}
        className="text-1xl font-semibold tracking-tight tabular-nums"
        format={(n) => `${(n)}`}
        style={{ fontSize: '130px' }}
      />

      <h1 style={{ lineHeight: 1.5 }}>Developers opened their <br/>wrapped this year</h1>
    </div>
  </section>
)

export default Slide02