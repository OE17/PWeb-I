import React from 'react';
import { useParams } from 'react-router-dom';
import Gallery from '../components/Gallery';
import BuyBox from '../components/BuyBox';
import ProductOptions from '../components/ProductOptions';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import { productsData } from '../mockData';
import './ProductViewPage.css';

/**
 * ProductViewPage — Rota: /product/:id
 * Página de detalhes do produto com galeria, BuyBox e recomendações.
 */
export default function ProductViewPage() {
  const { id } = useParams();
  const product = productsData.find((p) => p.id === Number(id)) || productsData[0];

  // 4 produtos recomendados (excluindo o atual)
  const recommendedProducts = productsData
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-view" id="product-view-page">
      {/* Top section: Gallery + BuyBox */}
      <div className="product-view__top container">
        <div className="product-view__gallery">
          <Gallery
            images={product.galleryImages}
            showThumbs={true}
            width="700px"
            height="570px"
            radius="4px"
          />
        </div>
        <div className="product-view__info">
          <BuyBox
            product={product}
            name={product.name}
            reference={product.reference}
            stars={product.rating}
            rating={product.ratingCount}
            price={product.price}
            priceDiscount={product.priceDiscount}
            description={product.description}
          >
            <div className="product-view__option-group">
              <span className="product-view__option-label">Tamanho</span>
              <ProductOptions
                options={product.sizes}
                shape="square"
                type="text"
              />
            </div>
            <div className="product-view__option-group">
              <span className="product-view__option-label">Cor</span>
              <ProductOptions
                options={product.colors}
                shape="circle"
                type="color"
              />
            </div>
          </BuyBox>
        </div>
      </div>

      {/* Recommended Products */}
      <Section
        title="Produtos Recomendados"
        link={{ text: 'Ver todos', href: '/produtos' }}
      >
        <ProductListing products={recommendedProducts} />
      </Section>
    </div>
  );
}
