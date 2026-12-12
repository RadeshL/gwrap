import MagicRings from '../MagicRings'

const Slide03 = () => (
  <section className="wrapped-slide slide-03">
    <MagicRings className="slide-rings" ringCount={6} color="#F97316" colorTwo="#FDBA74" motion="pulse" />
    <div className="slide-content">
      <p className="slide-kicker">January 03 · 09:42 AM</p>
      <h2>Your first commit of the year</h2>
      <div className="commit-card"><span>feat:</span> began something new</div>
    </div>
  </section>
)

export default Slide03
