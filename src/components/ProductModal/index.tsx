import type { Product } from "../../types/Product";
import { useState } from "react";
import "./styles.scss";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: Props) {

  const [quantity, setQuantity] = useState(1);
  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => Math.max(prev - 1, 1));

  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>X</button>

        <div className="modal-body">
          {/* Imagem à esquerda */}
          <div className="modal-image">
            <img src={product.photo} alt={product.productName} />
          </div>

          {/* Conteúdo à direita */}
          <div className="modal-info">
            <h2>{product.productName}</h2>
            <p className="price">
              {product.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>

            <p className="description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <p className="more-details">Veja mais detalhes do produto </p>

      <div className="modal-buttons">
      <div className="quantity-selector">
        <button className="quantity-btn minus" onClick={() => decreaseQuantity()}>−</button>
        <span className="quantity-number">{quantity}</span>
        <button className="quantity-btn plus" onClick={() => increaseQuantity()}>+</button>
      </div>

          <button className="buy">Comprar</button>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
}