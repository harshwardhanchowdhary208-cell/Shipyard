"use client";

type Review = {
  name: string;
  stars: number;
  text: string;
};

const reviewSamples = [
  { name: "Jordan Lee", text: "Comfortable, thoughtfully made, and easy to recommend." },
  { name: "Casey Morgan", text: "Exactly what I needed for my everyday routine." },
  { name: "Riley Chen", text: "A great balance of quality and practical design." },
  { name: "Taylor Brooks", text: "Works reliably and feels like it will last." },
  { name: "Avery Patel", text: "The details are well considered and it is simple to use." },
  { name: "Sam Rivera", text: "Very happy with this purchase. It has been a solid upgrade." },
];

function getReviews(productId: string): Review[] {
  const seed = Array.from(productId).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );

  return reviewSamples.map((review, index) => ({
    ...review,
    stars: ((seed + index * 13) % 3) + 3,
  }));
}

function StarDisplay({ stars }: { stars: number }) {
  return (
    <span className="reviews-stars" aria-label={`${stars} out of 5 stars`}>
      {"★".repeat(stars)}
      {"☆".repeat(5 - stars)}
    </span>
  );
}

export default function Reviews({ productId }: { productId: string }) {
  const reviews = getReviews(productId);
  const ratingCounts = Array.from({ length: 5 }, (_, index) => {
    const stars = 5 - index;
    return {
      stars,
      count: reviews.filter((review) => review.stars === stars).length,
    };
  });
  const average =
    reviews.reduce((total, review) => total + review.stars, 0) / reviews.length;

  return (
    <section className="reviews-panel" aria-labelledby="reviews-title">
      <div className="section-head">
        <h2 className="reviews-title" id="reviews-title">
          Customer reviews
        </h2>
      </div>

      <div className="reviews-summary">
        <div className="reviews-overall">
          <span className="reviews-rating">{average.toFixed(1)}</span>
          <StarDisplay stars={Math.round(average)} />
          <span className="reviews-count">
            Based on {reviews.length} reviews
          </span>
        </div>

        <div className="reviews-breakdown" aria-label="Rating breakdown">
          {ratingCounts.map(({ stars, count }) => (
            <div className="reviews-breakdown-row" key={stars}>
              <span>{stars} stars</span>
              <div
                className="reviews-bar"
                role="meter"
                aria-label={`${stars} star reviews`}
                aria-valuemin={0}
                aria-valuemax={reviews.length}
                aria-valuenow={count}
              >
                <div
                  className="reviews-bar-fill"
                  style={{ width: `${(count / reviews.length) * 100}%` }}
                />
              </div>
              <span className="reviews-breakdown-count">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="reviews-list">
        {reviews.map((review) => (
          <article className="reviews-card" key={review.name}>
            <div className="reviews-card-head">
              <h3 className="reviews-name">{review.name}</h3>
              <StarDisplay stars={review.stars} />
            </div>
            <p className="reviews-text">{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}