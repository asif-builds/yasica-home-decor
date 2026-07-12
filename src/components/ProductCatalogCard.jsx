import { useNavigate } from "react-router-dom";

export const ProductCatalogCard = ({
  number,
  title,
  image,
  description,
  tags = [],
  category,
}) => {
  const navigate = useNavigate();

  return (
    <article className="catalog-card">
      <div className="catalog-image-wrapper">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="catalog-image"
        />
      </div>

      <span className="catalog-number">{String(number).padStart(2, "0")}</span>

      <h3 className="catalog-title">{title}</h3>

      <p className="catalog-description">{description}</p>

      <div className="catalog-tags">
        {tags.map((tag) => (
          <span key={tag} className="catalog-tag">
            {tag}
          </span>
        ))}
      </div>

      {/* <button
        className="catalog-btn"
        onClick={() => navigate(`/book?category=${category}`)}
      >
        View Catalog
      </button> */}
    </article>
  );
};
