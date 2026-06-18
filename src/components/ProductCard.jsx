import { Link } from "react-router-dom";

export const ProductCard = ({ productName, Image, slug }) => {
  return (
    <Link
      to={`/product/${slug}`}
      className="product-card"
      aria-label={`View ${productName} details`}
    >
      <img
        src={Image}
        alt={productName}
        width="800"
        height="533"
        loading="lazy"
        decoding="async"
        className="product-card-img"
      />

      <div className="product-card-overlay">
        <div className="product-card-border">
          <h3 className="product-card-title">{productName}</h3>

          <span className="product-card-btn">Details</span>
        </div>
      </div>
    </Link>
  );
};
