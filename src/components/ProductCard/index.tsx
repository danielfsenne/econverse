import type { Product } from "../../types/Product";
import "./styles.scss";

interface Props {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: Props) {
  return (
    <div className="product-card" onClick={onClick}>
      <img src={product.photo} alt={product.productName} />

      <h3>{product.productName}</h3>

      <p className="price">
        {product.price.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>

      <button>Comprar</button>
    </div>
  );
}