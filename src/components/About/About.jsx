import './About.css';

export default function About() {
  return (
    <section className="about">
      <div className="container about-container">
        <div className="about-content">
          <h2 className="about-title">
            <span className="underline-orange">Tomorrow should</span> <br />
            be better than <span className="highlight-green">today</span>
          </h2>
          <p className="about-description">
            We are a team of strategists, designers, communicators, researchers. 
            Together, we believe that progress only happens when you refuse 
            to play things safe.
          </p>
          <a href="#" className="read-more">Read more →</a>
        </div>

        <div className="about-image-wrapper">
          <div className="circular-img">
            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=800&fit=crop" alt="Meeting" />
          </div>
          <div className="side-box"></div>
        </div>
      </div>
    </section>
  );
}
