import { useEffect, useState, useRef } from "react";
import { getProducts } from "./services/products";
import type{ Product } from "./types/Product";
import Header from "./components/Header/Header"

import { ProductCard } from "./components/ProductCard";
import { ProductModal } from "./components/ProductModal";
import "./styles/global.scss";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  useEffect(() => {
    async function load() {
      const data = await getProducts();
      setProducts(data);
    }

    load();
  }, []);

const carouselRef1 = useRef<HTMLDivElement>(null);
const carouselRef2 = useRef<HTMLDivElement>(null);
const carouselRef3 = useRef<HTMLDivElement>(null);
const scroll = (
  direction: "left" | "right", 
  ref: React.RefObject<HTMLDivElement | null>
) => {
  if (ref.current) {
    const scrollAmount = 300;
    ref.current.scrollLeft += direction === "left" ? -scrollAmount : scrollAmount;
  }
};

  return (
    <div className="container">
    <Header />    

<div className="promo-banner">
  <img src="/assets/images/Rectangle250.png" alt="Promoção" className="promo-img" />
  <div className="promo-content">
    <h2 className="promo-title">Venha conhecer nossas</h2>
    <p className="promo-title-2">promoções</p> 
   <p className="promo-subtitle">
  <span className="bold">50% Off</span> 
  <span>nos produtos</span>
</p>
    <button className="promo-button">Ver Produto</button>
  </div>
</div>
<div className="products-section">
  <div className="categories-section">
  <div className="category-item">
    <div className="category-block technology">
      <img src="/assets/icons/image.png" alt="Tecnologia" />
    </div>
    <p>Tecnologia</p>
  </div>

  <div className="category-item">
    <div className="category-block">
      <img src="/assets/icons/supermercados.png" alt="Supermercado" />
    </div>
    <p>Supermercado</p>
  </div>

  <div className="category-item">
    <div className="category-block">
      <img src="/assets/icons/whiskey.png" alt="Bebidas" />
    </div>
    <p>Bebidas</p>
  </div>

  <div className="category-item">
    <div className="category-block">
      <img src="/assets/icons/ferramentas.png" alt="Ferramentas" />
    </div>
    <p>Ferramentas</p>
  </div>

  <div className="category-item">
    <div className="category-block">
      <img src="/assets/icons/cuidados-de-saude.png" alt="Saúde" />
    </div>
    <p>Saúde</p>
  </div>

  <div className="category-item">
    <div className="category-block">
      <img src="/assets/icons/corrida.png" alt="Esportes/Fitness" />
    </div>
    <p>Esportes/Fitness</p>
  </div>

  <div className="category-item">
    <div className="category-block">
      <img src="/assets/icons/moda.png" alt="Moda" />
    </div>
    <p>Moda</p>
  </div>
</div>
</div>

<div className="related-title-wrapper">
  <hr className="line" />
  <h2 className="related-title">PRODUTOS RELACIONADOS</h2>
  <hr className="line" />
</div>

<div className="product-filter">
  <div className="filter-item active">Celular</div>
  <div className="filter-item">Acessórios</div>
  <div className="filter-item">Tablets</div>
  <div className="filter-item">Notebooks</div>
  <div className="filter-item">TVs</div>
  <div className="filter-item">Ver todos</div>
</div>

  <div className="carousel-wrapper">
  <button className="nav left" onClick={() => scroll("left", carouselRef1)}>‹</button>

  <div className="carousel" ref={carouselRef1}>
    {products.map((product, index) => (
      <ProductCard key={index} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>

  <button className="nav right" onClick={() => scroll("right", carouselRef1)}>›</button>
</div>

<div className="double-banner">
  <div className="banner-item">
    <img src="/assets/images/banner1.png" alt="Banner 1" />
  </div>

  <div className="banner-item">
    <img src="/assets/images/banner1.png" alt="Banner 2" />
  </div>
</div>

<div className="related-section">
  <div className="related-title-wrapper">
    <hr className="line" />
    <h2 className="related-title">PRODUTOS RELACIONADOS</h2>
    <hr className="line" />
  </div>

  <span className="related-view-all">Ver todos</span>
</div>

<div className="carousel-wrapper">
  <button className="nav left" onClick={() => scroll("left", carouselRef3)}>‹</button>

  <div className="carousel" ref={carouselRef3}>
    {products.map((product, index) => (
      <ProductCard key={index} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>

  <button className="nav right" onClick={() => scroll("right", carouselRef3)}>›</button>
</div>
<div className="double-banner">
  <div className="banner-item">
    <img src="/assets/images/banner1.png" alt="Banner 1" />
  </div>

  <div className="banner-item">
    <img src="/assets/images/banner1.png" alt="Banner 2" />
  </div>
</div>

<div className="brands-title">
  NAVEGUE POR MARCAS
</div>

<div className="brands-container">
  <div className="brand-item">
    <img src="/assets/images/Group35.png" alt="Marca 1" />
  </div>

  <div className="brand-item">
    <img src="/assets/images/Group35.png" alt="Marca 2" />
  </div>

  <div className="brand-item">
    <img src="/assets/images/Group35.png" alt="Marca 3" />
  </div>

  <div className="brand-item">
    <img src="/assets/images/Group35.png" alt="Marca 4" />
  </div>

  <div className="brand-item">
    <img src="/assets/images/Group35.png" alt="Marca 5" />
  </div>
</div>
<div className="related-section">
  <div className="related-title-wrapper">
    <hr className="line" />
    <h2 className="related-title">PRODUTOS RELACIONADOS</h2>
    <hr className="line" />
  </div>

  <span className="related-view-all">Ver todos</span>
</div>
<div className="carousel-wrapper">
  <button className="nav left" onClick={() => scroll("left", carouselRef2)}>‹</button>

  <div className="carousel" ref={carouselRef2}>
    {products.map((product, index) => (
      <ProductCard key={index} product={product} onClick={() => setSelectedProduct(product)} />
    ))}
  </div>

  <button className="nav right" onClick={() => scroll("right", carouselRef2)}>›</button>
</div>

<div className="newsletter">
  <div className="newsletter-content">
    <h2 className="newsletter-title">
      Inscreva-se na newsletter
    </h2>

    <p className="newsletter-subtitle">
      Assine a nossa newsletter e receba as novidades e conteúdos exclusivos <br />
      do Econverse.
    </p>
  </div>

   <div className="newsletter-form-horizontal">
    <div className="form-inputs">
      <div className="input-wrapper">
        <input type="text" placeholder="Digite seu nome" />
        <div className="checkbox-wrapper">
          <input type="checkbox" id="terms" />
          <label htmlFor="terms">Aceito termos e condições</label>
        </div>
      </div>

      <input type="email" placeholder="Digite seu e-mail" />
    </div>

    <button type="submit">Inscrever</button>
  </div>
</div>
<div className="custom-block">
  <div className="left-content">
    <img src="/assets/images/Group35.png" alt="Imagem" className="left-image" />
    
    <p className="left-text">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </p>

    <div className="icons-row">
      <img src="/assets/icons/instagram.png" alt="Icon 1" />
      <img src="/assets/icons/facebook.png" alt="Icon 2" />
      <img src="/assets/icons/linkedin.png" alt="Icon 3" />
    </div>
  </div>
  <div className="divider"></div>

  <div className="right-content">
    <div className="column">
      <h4>Institucional</h4>
      <ul>
        <li>Sobre nós</li>
        <li>Movimento</li>
        <li>Trabalhe conosco</li>
      </ul>
    </div>

    <div className="column">
      <h4>Ajuda</h4>
      <ul>
        <li>Suporte</li>
        <li>Fale conosco</li>
        <li>Perguntas frequentes</li>
      </ul>
    </div>

    <div className="column">
      <h4>Termos</h4>
      <ul>
        <li>Termos e condições</li>
        <li>Política de privacidade</li>
        <li>Troco e devolução</li>
      </ul>
    </div>
  </div>
</div>
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;