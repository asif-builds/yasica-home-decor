import { useNavigate } from "react-router-dom";

export const ProductCard = ({ productName, Image, slug }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${slug}`);
  };

  return (
    <div className="product-card" onClick={handleClick}>
      <img src={Image} alt={productName} className="product-card-img" />

      <div className="product-card-overlay">
        <div className="product-card-border">
          <h3 className="product-card-title">{productName}</h3>

          {/* keep button look exactly same */}
          <button
            className="product-card-btn"
            onClick={(e) => {
              e.stopPropagation(); // prevent double trigger
              handleClick();
            }}
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};
