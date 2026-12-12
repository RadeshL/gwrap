import MagicRings from '../MagicRings'

const Slide06 = () => (
  <section className="wrapped-slide slide-06">
    <MagicRings className="slide-rings" ringCount={5} color="#EAB308" colorTwo="#FB7185" motion="ripple" />
    <div className="slide-content slide-content--center">
      <p className="slide-kicker">Our prediction</p>
      <p className="slide-stat">Night Owl</p>
      <h2>You probably should have gone to bed by 2 AM.</h2>
      <p className="slide-subtitle">The code can tell. It knows the pattern.</p>
    </div>
  </section>
)

export default Slide06
