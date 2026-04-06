import { StarRating } from './StarRating';
import type { Product } from '../products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="card-image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
        {product.badge && (
          <span className="card-badge">{product.badge}</span>
        )}
      </div>

      <div className="card-body">
        <span className="card-category">{product.category}</span>

        <h3 className="card-title">{product.title}</h3>

        <div className="card-meta">
          <span className="card-price">{product.price}</span>
          {product.originalPrice && (
            <span style={{ fontSize: '0.8rem', color: '#999', textDecoration: 'line-through' }}>
              {product.originalPrice}
            </span>
          )}
        </div>

        <div className="card-rating">
          <StarRating rating={product.rating} />
          <span className="rating-value">{product.rating.toFixed(1)}</span>
          <span className="rating-reviews">({product.reviews} reviews)</span>
        </div>

        <ul className="card-benefits">
          {product.benefits.map((benefit, idx) => (
            <li key={idx} className="card-benefit">
              <span className="benefit-icon">✓</span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="card-cta">
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="btn-buy"
            aria-label={`Buy ${product.title} on Amazon`}
          >
            Buy Now on Amazon →
          </a>
        </div>
      </div>
    </div>
  );
}
