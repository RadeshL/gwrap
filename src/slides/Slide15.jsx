import MagicRings from '../MagicRings'

const Slide15 = () => (
  <section className="wrapped-slide slide-15">
    <MagicRings className="slide-rings" ringCount={5} color="#2DD4BF" colorTwo="#22D3EE" motion="breathe" />
    <div className="slide-content"><p className="slide-kicker">Top repositories</p><ol className="rank-list repo-rank"><li><b>01</b> github-wrapped</li><li><b>02</b> cosmic-ui</li><li><b>03</b> toolkit-core</li><li><b>04</b> portfoli-o</li><li><b>05</b> api-notes</li></ol></div>
  </section>
)

export default Slide15
