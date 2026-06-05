import './Progress.css';

export default function Progress() {
  return (
    <section className="progress">
      <div className="container progress-container">
        <div className="progress-image-area">
          <div className="main-circle">
            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80" alt="Work" />
          </div>
          <div className="decor-circle-pink"></div>
          <div className="decor-triangle-red"></div>
        </div>

        <div className="progress-text-area">
          <h2 className="progress-heading">
            Progress of our <br />
            services
          </h2>
          <p className="progress-text">
            The simple thing about Elementum is that it is just a home. 
            We provide the best services for you to make your stay special 
            and even more memorable.
          </p>
          
          <div className="progress-bars">
            <div className="progress-item">
              <div className="p-header">
                 <span>Experience</span>
                 <span>80%</span>
              </div>
              <div className="p-bar"><div className="p-fill" style={{width: '80%'}}></div></div>
            </div>
            <div className="progress-item">
              <div className="p-header">
                 <span>Quality</span>
                 <span>95%</span>
              </div>
              <div className="p-bar"><div className="p-fill" style={{width: '95%'}}></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
