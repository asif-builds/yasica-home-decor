import { ProductCard } from "../components/ProductCard";
import { cards } from "../data/cards.js";

export const ProductsSection = () => {
  return (
    <div className="products-grid">
      {cards.map((card, index) => (
        <ProductCard key={index} {...card} />
      ))}
    </div>
  );
};
