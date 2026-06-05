import './Services.css';

export default function OfferCard({ smallText, title }) {
  return (
    <div className="offer-card">
      <div className="card-content">
        <p className="card-small-text">{smallText}</p>
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-arrow">→</div>
    </div>
  );
}
