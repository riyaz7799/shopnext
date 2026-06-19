// ============================================================
// SHOPNEXT — ProductReviews Component
// ============================================================

"use client";

import React, { useState, useEffect } from "react";
import { Star, ThumbsUp, CheckCircle2, PenLine } from "lucide-react";
import { cn, timeAgo } from "@/lib/utils";
import { Review, ProductRating } from "@/types";
import { reviewsAPI } from "@/lib/api";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface ProductReviewsProps {
  productId: number;
  rating: ProductRating;
}

function RatingBar({ star, count, total }: { star: number; count: number; total: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-neutral-500 w-3">{star}</span>
      <Star size={10} className="text-amber-400 fill-amber-400 shrink-0" aria-hidden="true" />
      <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${count} ${star}-star reviews`}>
        <div className="h-full bg-amber-400 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-neutral-400 w-6 text-right">{count}</span>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="py-5 border-b border-neutral-100 last:border-0" aria-label={`Review by ${review.userName}`}>
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0" aria-hidden="true">
          {review.userName.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-neutral-900">{review.userName}</span>
            {review.verified && (
              <Badge variant="success" size="sm">
                <CheckCircle2 size={10} aria-hidden="true" /> Verified Purchase
              </Badge>
            )}
            <time className="text-xs text-neutral-400 ml-auto" dateTime={review.createdAt}>
              {timeAgo(review.createdAt)}
            </time>
          </div>
          <Rating value={review.rating} size="sm" className="mb-2" />
          <h4 className="text-sm font-semibold text-neutral-900 mb-1">{review.title}</h4>
          <p className="text-sm text-neutral-600 leading-relaxed">{review.body}</p>
        </div>
      </div>
    </article>
  );
}

function ReviewForm({ productId, onSubmit }: { productId: number; onSubmit: (review: Review) => void }) {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (rating === 0) e.rating = "Please select a rating";
    if (!title.trim()) e.title = "Review title is required";
    if (!body.trim() || body.length < 20) e.body = "Review must be at least 20 characters";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    const review = reviewsAPI.addReview(productId, { rating, title, body });
    onSubmit(review);
    setRating(0); setTitle(""); setBody("");
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-neutral-50 rounded-2xl p-5 mt-6" noValidate aria-label="Write a review">
      <h4 className="text-base font-semibold text-neutral-900 mb-4 flex items-center gap-2">
        <PenLine size={16} className="text-indigo-600" aria-hidden="true" />
        Write a Review
      </h4>

      {/* Star Rating */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-neutral-700 mb-2">
          Your Rating <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <Rating value={rating} interactive onChange={setRating} size="lg" />
        {errors.rating && <p className="text-xs text-red-500 mt-1" role="alert">{errors.rating}</p>}
      </div>

      {/* Title */}
      <div className="mb-4">
        <label htmlFor="review-title" className="block text-sm font-medium text-neutral-700 mb-1.5">
          Review Title <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="review-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Summarize your experience..."
          maxLength={100}
          aria-required="true"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "title-error" : undefined}
          className={cn("form-input", errors.title && "border-red-400 focus:ring-red-400")}
        />
        {errors.title && <p id="title-error" className="text-xs text-red-500 mt-1" role="alert">{errors.title}</p>}
      </div>

      {/* Body */}
      <div className="mb-5">
        <label htmlFor="review-body" className="block text-sm font-medium text-neutral-700 mb-1.5">
          Review <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="review-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Tell us what you liked or disliked, and how you used this product..."
          rows={4}
          maxLength={1000}
          aria-required="true"
          aria-invalid={!!errors.body}
          aria-describedby={errors.body ? "body-error" : "body-hint"}
          className={cn("form-input resize-none", errors.body && "border-red-400 focus:ring-red-400")}
        />
        <div className="flex justify-between mt-1">
          {errors.body
            ? <p id="body-error" className="text-xs text-red-500" role="alert">{errors.body}</p>
            : <p id="body-hint" className="text-xs text-neutral-400">Minimum 20 characters</p>}
          <span className="text-xs text-neutral-400">{body.length}/1000</span>
        </div>
      </div>

      <Button type="submit" loading={submitting} size="md">
        Submit Review
      </Button>
    </form>
  );
}

export function ProductReviews({ productId, rating }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setReviews(reviewsAPI.getByProductId(productId));
  }, [productId]);

  // Compute distribution
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  const handleNewReview = (review: Review) => {
    setReviews((prev) => [review, ...prev]);
    setShowForm(false);
  };

  return (
    <section aria-labelledby="reviews-heading" className="mt-12">
      <h2 id="reviews-heading" className="text-2xl font-bold text-neutral-900 mb-6">Customer Reviews</h2>

      {/* Summary */}
      <div className="bg-neutral-50 rounded-2xl p-6 mb-6 flex flex-col sm:flex-row gap-6">
        <div className="flex flex-col items-center justify-center sm:pr-6 sm:border-r border-neutral-200">
          <span className="text-5xl font-bold text-neutral-900">{rating.rate.toFixed(1)}</span>
          <Rating value={rating.rate} size="md" className="mt-2" />
          <span className="text-sm text-neutral-500 mt-1">{rating.count} reviews</span>
        </div>
        <div className="flex-1 space-y-2">
          {distribution.map(({ star, count }) => (
            <RatingBar key={star} star={star} count={count} total={reviews.length} />
          ))}
        </div>
      </div>

      {/* Write Review Toggle */}
      {!showForm && (
        <Button variant="outline" onClick={() => setShowForm(true)} leftIcon={<PenLine size={14} />} className="mb-6">
          Write a Review
        </Button>
      )}

      {showForm && (
        <ReviewForm productId={productId} onSubmit={handleNewReview} />
      )}

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <div role="list" aria-label="Customer reviews">
          {reviews.map((review) => (
            <div key={review.id} role="listitem">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-neutral-400">
          <ThumbsUp size={32} className="mx-auto mb-3 opacity-30" aria-hidden="true" />
          <p className="text-sm">No reviews yet. Be the first to review this product!</p>
        </div>
      )}
    </section>
  );
}

export default ProductReviews;
