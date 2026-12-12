import MagicRings from '../MagicRings'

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
    {/* Background */}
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

    {/* Content */}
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
      <p>The people</p>
      <p>8.4M</p>
      <h2>developers opened their wrapped this year</h2>
    </div>
  </section>
)

export default Slide02