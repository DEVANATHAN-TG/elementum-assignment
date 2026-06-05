import './Testimonial.css';

export default function Testimonial() {
  return (
    <section className="testimonials">
      <div className="container testimonials-container">
        <h2 className="testimonials-title">
          The simpler thing about elementum <br />
          is that it is <span className="highlight-green">just a home</span>
        </h2>

        <div className="testimonials-spray">
          <div className="center-circle">
            <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80" alt="Center" />
          </div>
          <div className="spray-circle s1">
             <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80" alt="User 1" />
          </div>
          <div className="spray-circle s2">
             <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80" alt="User 2" />
          </div>
          <div className="spray-circle s3">
             <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" alt="User 3" />
          </div>
          <div className="spray-circle s4">
             <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80" alt="User 4" />
          </div>
          <div className="spray-circle s5">
             <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80" alt="User 5" />
          </div>
        </div>
      </div>
    </section>
  );
}
