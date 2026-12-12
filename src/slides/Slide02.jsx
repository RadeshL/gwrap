import MagicRings from '../MagicRings'

const Slide02 = () => (
  <section className="wrapped-slide slide-02">
    <MagicRings className="slide-rings" ringCount={4} color="#22C55E" colorTwo="#A855F7" motion="ripple" />
    <div className="slide-content">
      <p className="slide-kicker">The people</p>
      <p className="slide-stat">8.4M</p>
      <h2>developers opened their wrapped this year</h2>
    </div>
  </section>
)

export default Slide02
