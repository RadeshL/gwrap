import MagicRings from '../MagicRings'

const Slide07 = () => (
  <section className="wrapped-slide slide-07">
    <MagicRings className="slide-rings" ringCount={6} color="#14B8A6" colorTwo="#6366F1" motion="breathe" />
    <div className="slide-content">
      <p className="slide-kicker">Passport stamp</p>
      <h2>You jumped through <span>9</span> coding languages</h2>
      <div className="language-orbit" aria-label="Languages"><i>JS</i><i>TS</i><i>PY</i><i>GO</i><i>RS</i></div>
    </div>
  </section>
)

export default Slide07
