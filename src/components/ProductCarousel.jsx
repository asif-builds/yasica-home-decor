import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { ProductCatalogCard } from "./ProductCatalogCard";

import "swiper/css";
import "swiper/css/pagination";

export const ProductCarousel = ({ product, slug }) => {
  return (
    <section className="catalog-section">
      <div className="catalog-container">
        <div className="catalog-heading">
          <p className="catalog-subtitle">OUR COLLECTION</p>

          <h1 className="section-title">{product.title}</h1>

          <p className="catalog-description-top">{product.description}</p>
        </div>

        <Swiper
          modules={[Pagination]}
          pagination={{
            clickable: true,
            el: ".catalog-pagination",
          }}
          spaceBetween={32}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
          className="catalog-swiper"
        >
          {product.catalog.map((item) => (
            <SwiperSlide key={item.number}>
              <ProductCatalogCard {...item} category={slug} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="catalog-pagination" />
      </div>
    </section>
  );
};
