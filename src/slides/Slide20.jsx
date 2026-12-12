import MagicRings from '../MagicRings'

const Slide20 = ({ username }) => (
  <section className="wrapped-slide slide-20">
    <MagicRings className="slide-rings" ringCount={8} color="#A855F7" colorTwo="#6366F1" motion="breathe" dispersion={0.25} />
    <div className="slide-content slide-content--center end-card"><p className="slide-kicker">GitHub Wrapped · {username || 'developer'}</p><h2>That was your year.</h2><div className="end-stats"><span><b>1,248</b> commits</span><span><b>321</b> PRs</span><span><b>96</b> issues</span><span><b>24</b> repos</span></div><button type="button" className="share-button">Share wrapped</button></div>
  </section>
)

export default Slide20
