import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            The <span className="underline-orange">thinkers and</span><br />
            doers were <span className="highlight-pink">changing</span><br />
            the <span className="highlight-green">status</span> Quo with
          </h1>
          <p className="hero-description">
            We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
          </p>
        </div>

        <div className="hero-images-spread">
          <div className="hero-img-orb img1">
            <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop" alt="User" />
          </div>
          <div className="hero-img-orb img2">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop" alt="User" />
          </div>
          <div className="hero-img-orb img3">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="User" />
          </div>
          <div className="hero-img-orb img4">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" alt="User" />
          </div>
          <div className="hero-img-orb img5">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop" alt="User" />
          </div>
          <div className="hero-img-orb img6">
            <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&h=200&fit=crop" alt="User" />
          </div>
          <div className="hero-img-orb img7">
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop" alt="User" />
          </div>
        </div>

        <div className="hero-bottom-shape">
            <div className="purple-blob"></div>
        </div>
      </div>
    </section>
  );
}
