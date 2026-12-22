import { AuthScreen } from "../components";

const Landing = () => {
  return (
    <main className="auth-page">
      <section className="auth-story">
        <div className="hero-art auth-story-art" />
        <div className="auth-story-tint" />
        <div className="auth-brand">
          <span>🌱</span>
          <div>
            <strong>TodoMate</strong>
            <small>YOUR LITTLE TASK GARDEN</small>
          </div>
        </div>
        <div className="auth-story-message">
          <span className="auth-kicker">A CALMER WAY TO GET THINGS DONE</span>
          <h1>
            Make space for
            <br />
            <em>little wins.</em>
          </h1>
          <p>
            Gather your thoughts, grow your plans, and celebrate every small
            step along the way.
          </p>
          <div className="auth-story-chips">
            <span>🌼 Gentle planning</span>
            <span>🍃 Little progress</span>
            <span>☁ Your own pace</span>
          </div>
        </div>
        <div className="auth-story-footer">
          “Little by little, a little becomes a lot.”
        </div>
      </section>
      <AuthScreen />
    </main>
  );
};

export default Landing;
