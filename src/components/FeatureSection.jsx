import "./FeatureSection.css";

function FeatureSection({ image, label, title, description, isReverse }) {
  return (
    <section className={isReverse ? "feature reverse" : "feature"}>
      <img src={image} alt="" className="feature-img" />
      <div className="feature-text">
        <p className="feature-label">{label}</p>
        <h2 className="feature-title">{title}</h2>
        <p className="feature-desc">{description}</p>
      </div>
    </section>
  );
}

export default FeatureSection;
