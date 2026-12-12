
import './Slide04.css'
import MagicRings from '../MagicRings'
import TextType from '../TextType'

const Slide04 = () => (
  <section
    className="wrapped-slide slide-04"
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

    {/* Magic Rings Background */}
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
        ringCount={5}
        color="#EC4899"
        colorTwo="#8B5CF6"
        motion="breathe"
      />
    </div>

    {/* Slide Content */}
    <div
      className="slide-04-content"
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
        gap: '24px',
        margin: '0 auto',
      }}
    >

      <p className="slide-kicker">
        A productive year
      </p>

      <TextType
        as="h1"
        className="slide-04-title"
        text={[
          "committed.",
          "opened PRs.",
          "resolved issues.",
          "pushed code.",
        ]}
        prefix="You "
        typingSpeed={75}
        deletingSpeed={35}
        pauseDuration={1200}
        loop={true}
        showCursor={true}
        cursorStyle="bar"
        cursorCharacter="_"
        cursorColor="#EC4899"
        cursorBlinkDuration={0.5}
        cursorGlide={true}
        typeEffect="fade"
        mistakes={0}
      />

      <p className="slide-subtitle">
        The numbers are lining up.
      </p>

    </div>
  </section>
)

export default Slide04
