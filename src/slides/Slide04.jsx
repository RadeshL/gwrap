import MagicRings from '../MagicRings'

const Slide04 = () => (
  <section className="wrapped-slide slide-04">
    <MagicRings className="slide-rings" ringCount={5} color="#EC4899" colorTwo="#8B5CF6" motion="breathe" />
    <div className="slide-content slide-content--center">
      <p className="slide-kicker">A productive year</p>
      <h1>You committed, pulled, and resolved a lot.</h1>
      <p className="slide-subtitle">The numbers are lining up.</p>
    </div>
  </section>
)

export default Slide04
