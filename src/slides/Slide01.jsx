import MagicRings from '../MagicRings'

const Slide01 = ({ username, onUsernameChange }) => (
  <section className="wrapped-slide slide-01">
    <MagicRings className="slide-rings" ringCount={5} tilt={58} spin={0.6} dispersion={0.12} />
    <div className="slide-content slide-content--center">
      <p className="slide-kicker">GitHub Wrapped 2026</p>
      <h1>Fasten your seat belts, <span>{username || 'developer'}</span></h1>
      <p className="slide-subtitle">Your year on GitHub is ready to unfold.</p>
      <label className="username-field">
        <span>GitHub username</span>
        <input
          className="input"
          name="githubUsername"
          type="text"
          value={username}
          onChange={event => onUsernameChange(event.target.value)}
          placeholder="Enter your GitHub username"
          autoComplete="username"
        />
      </label>
    </div>
  </section>
)

export default Slide01
