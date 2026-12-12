
import MagicRings from '../MagicRings'
import SplitText from '../SplitText'

const Slide01 = ({ username, onUsernameChange }) => {
  return (
    <section
      className="wrapped-slide slide-01"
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
          tilt={58}
          spin={0.6}
          dispersion={0.12}
        />
      </div>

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
          gap: '24px',
          margin: '0 auto',
        }}
      >

        <h1
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            margin: 0,
            fontSize: 'clamp(36px, 6vw, 76px)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-2px',
          }}
        >
          <SplitText
            text="Put your seatbelts on,"
            className=""
            tag="span"
            effect="rise"
            splitType="chars"
            delay={35}
            duration={1.1}
            staggerFrom="start"
            trigger="view"
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          />

          <span
            style={{
              display: 'inline-block',
              color: '#fefefe',
              textShadow: `
                0 0 10px rgba(168,85,247,0.8),
                0 0 25px rgba(147,51,234,0.65),
                0 0 50px rgba(126,34,206,0.45)
              `,
            }}
          >
            <SplitText
              text={username || 'developer'}
              className=""
              tag="span"
              effect="rise"
              splitType="chars"
              delay={65}
              duration={1.3}
              staggerFrom="start"
              trigger="view"
              hoverEffect="lift"
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />
          </span>
        </h1>

        <label
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            marginTop: '12px',
            color: 'rgba(255,255,255,0.75)',
            fontSize: '13px',
          }}
        >
        </label>
      </div>
    </section>
  )
}

export default Slide01
