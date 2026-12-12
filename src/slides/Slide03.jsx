
import MagicRings from '../MagicRings'
import SplitText from '../SplitText'

const Slide03 = () => (
  <section
    className="wrapped-slide slide-03"
    style={{
      position: 'relative',
      minHeight: '100vh',
      width: '100%',
      display: 'grid',
      placeItems: 'center',
      overflow: 'hidden',
      isolation: 'isolate',
    }}
  >
    {/* Background */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <MagicRings
        className="slide-rings"
        ringCount={6}
        color="#F97316"
        colorTwo="#FDBA74"
        motion="pulse"
      />
    </div>

    {/* Centered Content */}
    <div
      style={{
        position: 'relative',
        zIndex: 2,
        width: '90%',
        maxWidth: '1000px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '28px',
        margin: '0 auto',
      }}
    >
      <SplitText
        text="Your first commit of the year"
        tag="h1"
        effect="rise"
        splitType="chars"
        delay={35}
        duration={1.2}
        staggerFrom="start"
        trigger="view"
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
      />

      <SplitText
        text="The first commit you authored in 2026"
        tag="h3"
        effect="rise"
        splitType="chars"
        delay={45}
        duration={1.2}
        staggerFrom="start"
        trigger="view"
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        color="#FDBA74"
      />

      <SplitText
        text="January 03 · 09:42 AM"
        tag="p"
        className="slide-kicker"
        effect="fade"
        splitType="words"
        delay={100}
        duration={1}
        staggerFrom="start"
        trigger="view"
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
      />

      {/* Commit Card */}
      <div
        style={{
          padding: '18px 32px',
          borderRadius: '14px',
          background: 'rgba(249, 115, 22, 0.10)',
          border: '1px solid rgba(249, 115, 22, 0.35)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          maxWidth: '90%',
        }}
      >
        <SplitText
          text="feat:"
          tag="span"
          effect="rise"
          splitType="chars"
          delay={40}
          duration={1}
          trigger="view"
          textAlign="center"
          color="#FDBA74"
        />

        <SplitText
          text="began something new"
          tag="span"
          effect="rise"
          splitType="chars"
          delay={40}
          duration={1}
          trigger="view"
          textAlign="center"
        />
      </div>
    </div>
  </section>
)

export default Slide03
