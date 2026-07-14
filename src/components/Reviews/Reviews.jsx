import "./Reviews.css";

const reviews = [
  {
    id: 1,
    name: "Sai Arvindh",
    rating: "★★★★★",
    comment:
      "Amazing quality and super fast delivery. Highly recommended!"
  },
  {
    id: 2,
    name: "Keerthana Arunkumar",
    rating: "★★★★★",
    comment:
      "The shopping experience was smooth and the products were exactly as shown."
  },
  {
    id: 3,
    name: "Priya Nair",
    rating: "★★★★☆",
    comment:
      "Excellent customer support and premium product quality."
  }
];

function Reviews() {
  return (
    <section className="reviews">

      <h2>What Our Customers Say</h2>

      <div className="review-grid">

        {reviews.map((review) => (

          <div className="review-card" key={review.id}>

            <h3>{review.name}</h3>

            <p className="rating">{review.rating}</p>

            <p>{review.comment}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Reviews;