export const StepCard = ({ number, title, image, text }) => {
  return (
    <div className="step-card">
      <img
        src={image}
        alt={title}
        width="800"
        height="436"
        loading="lazy"
        decoding="async"
        className="step-img"
      />
      <div className="step-content">
        {/* The Number */}
        <span className="step-number">{number}</span>

        {/* The Text Group (Title + Subtext) */}
        <div className="step-text-group">
          <h4 className="step-title">{title}</h4>
          <p className="step-text">
            {text || "Your vision, our expertise lets start with a chat"}
          </p>
        </div>
      </div>
    </div>
  );
};
