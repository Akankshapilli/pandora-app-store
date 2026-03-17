import { useState } from "react";
import { FaStar } from "react-icons/fa";

export default function ReviewForm({ onSubmit }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0 || comment.trim() === "") {
      alert("Please provide a rating and review.");
      return;
    }

    const review = {
      rating,
      comment,
      date: new Date().toISOString(),
    };

    if (onSubmit) {
      onSubmit(review);
    }

    setRating(0);
    setComment("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 rounded-2xl space-y-4"
      style={{
        background: "#f5f3ff",
        border: "1.5px solid #e0d9f7",
      }}
    >
      <h3 className="text-lg font-semibold text-slate-800">Write a Review</h3>

      {/* Star Rating */}
      <div className="flex gap-2 text-xl">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={`cursor-pointer transition ${
              star <= (hover || rating) ? "text-yellow-400" : "text-slate-300"
            }`}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
          />
        ))}
      </div>

      {/* Comment */}
      <textarea
        placeholder="Share your experience..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full rounded-xl p-3 text-sm text-slate-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300 transition resize-none"
        style={{
          background: "#ffffff",
          border: "1.5px solid #e0d9f7",
        }}
        rows="4"
      />

      {/* Submit */}
      <button
        type="submit"
        className="px-6 py-2 rounded-xl text-sm font-semibold text-white transition"
        style={{
          background: "linear-gradient(135deg, #7c3aed, #6366f1)",
          boxShadow: "0 4px 12px rgba(124,58,237,0.3)",
        }}
      >
        Submit Review
      </button>
    </form>
  );
}
