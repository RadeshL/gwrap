import MagicRings from '../MagicRings'

const Slide03 = () => (
  <section className="wrapped-slide slide-03">
    <MagicRings className="slide-rings" ringCount={6} color="#F97316" colorTwo="#FDBA74" motion="pulse" />
    <div style={{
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
        }}>
      <h2>Your first commit of the year</h2>
      <h3>(feat: initial commit)</h3>
      <p className="slide-kicker">January 03 · 09:42 AM</p>
      <div className="commit-card"><span>feat:</span> began something new</div>
    </div>
  </section>
)

export default Slide03
