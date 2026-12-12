import MagicRings from '../MagicRings'

const Slide08 = () => (
  <section className="wrapped-slide slide-08">
    <MagicRings className="slide-rings" ringCount={5} color="#60A5FA" colorTwo="#C084FC" />
    <div className="slide-content">
      <p className="slide-kicker">Top languages</p>
      <ol className="rank-list"><li><b>01</b> TypeScript</li><li><b>02</b> JavaScript</li><li><b>03</b> Python</li><li><b>04</b> CSS</li><li><b>05</b> Go</li></ol>
    </div>
  </section>
)

export default Slide08
