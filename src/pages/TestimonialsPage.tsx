import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';
import Hero from '../components/Hero';

interface Review {
  name: string;
  rating: number;
  review: string;
  date: string;
}

const TestimonialsPage: React.FC = () => {
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({
    name: '',
    review: ''
  });

  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;

    const review: Review = {
      name: newReview.name,
      rating,
      review: newReview.review,
      date: new Date().toLocaleDateString()
    };

    setReviews([review, ...reviews]);
    setRating(0);
    setNewReview({ name: '', review: '' });
  };

  return (
    <div className="pt-16">
      <Hero 
        title="Testimonials"
        subtitle="What our clients say about us"
      />
      
      <section 
        ref={ref}
        className={`py-20 px-4 transition-all duration-1000 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto max-w-4xl">
          <div className="bg-[var(--card-bg-color)] p-8 rounded-lg mb-12">
            <h2 className="text-2xl font-bold mb-6 orbitron-font text-center">Share Your Experience</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="form-input-minimal"
                  required
                />
              </div>
              
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={32}
                    className={`cursor-pointer transition-colors duration-200 ${
                      (hoveredRating || rating) >= star
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
              
              <div>
                <textarea
                  placeholder="Share your experience with us..."
                  value={newReview.review}
                  onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
                  className="form-input-minimal"
                  rows={4}
                  required
                />
              </div>
              
              <div className="text-center">
                <button type="submit" className="btn btn-solid">
                  Submit Review
                </button>
              </div>
            </form>
          </div>
          
          <div className="space-y-6">
            {reviews.map((review, index) => (
              <div key={index} className="bg-[var(--card-bg-color)] p-6 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">{review.name}</h3>
                  <span className="text-sm">{review.date}</span>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <p>{review.review}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;