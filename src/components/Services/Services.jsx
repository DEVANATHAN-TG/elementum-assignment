import OfferCard from './OfferCard';
import './Services.css';

export default function Services() {
  const services = [
    {
      smallText: 'Office of multiple interest content',
      title: 'Collaborative & partnership'
    },
    {
      smallText: 'The hanger US Air force digital experimental',
      title: 'We talk about our weight'
    },
    {
      smallText: 'Delta faucet content, social, digital',
      title: 'Piloting digital confidence'
    }
  ];

  return (
    <section className="services">
      <div className="container">
        <h2 className="services-title">
          What we <span className="highlight-green">can</span> <br />
          <span className="underline-orange">offer you!</span>
        </h2>

        <div className="services-list">
          {services.map((service, index) => (
            <OfferCard
              key={index}
              smallText={service.smallText}
              title={service.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
