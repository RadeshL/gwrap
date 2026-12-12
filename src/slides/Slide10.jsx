import MagicRings from '../MagicRings'

const Slide10 = () => (
  <section className="wrapped-slide slide-10">
    <MagicRings className="slide-rings" ringCount={6} color="#FBBF24" colorTwo="#F97316" />
    <div className="slide-content">
      <p className="slide-kicker">Badge unlocked</p>
      <div className="badge-grid"><article>Late-night coder</article><article>Open-source heart</article><article>Fixer upper</article><article>Merge master</article><article>Bug hunter</article><article>Ship it</article></div>
    </div>
  </section>
)

export default Slide10
