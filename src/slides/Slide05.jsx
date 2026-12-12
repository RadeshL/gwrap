
import MagicRings from '../MagicRings'
import CountUp from '../CountUp'

const Slide05 = () => (
  <section
    className="wrapped-slide slide-05"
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
        ringCount={7}
        color="#06B6D4"
        colorTwo="#3B82F6"
      />
    </div>

    {/* Slide content */}
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '20px',
        width: '90%',
      }}
    >
      <p className="slide-kicker">Commit activity</p>

      <CountUp
        from={0}
        to={1248}
        mode="count"
        easing="linear"
        format="standard"
        separator=","
        prefix=""
        suffix=""
        direction="up"
        duration={1.4}
        delay={0}
        trigger="view"
        className="count-up-text slide-stat"
        style={{
          fontSize: '4rem',
          fontWeight: 700,
        }}
      />

      <h2>
        That is officially <span>WOAH</span> territory.
      </h2>
    </div>
  </section>
)

export default Slide05
