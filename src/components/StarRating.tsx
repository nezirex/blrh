interface StarRatingProps {
  rating: number;
}

export function StarRating({ rating }: StarRatingProps) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<span key={i} className="star">★</span>);
    } else if (i === Math.ceil(rating) && rating % 1 >= 0.5) {
      stars.push(<span key={i} className="star">★</span>);
    } else {
      stars.push(<span key={i} className="star" style={{ color: '#DDD' }}>★</span>);
    }
  }
  return <div className="stars">{stars}</div>;
}
