import { FaStar } from "react-icons/fa";

export default function ReviewList({ reviews }) {
  if (!reviews || reviews.length === 0) {
    return (
      <p className="text-slate-400 text-sm">
        No reviews yet. Be the first to review!
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="p-4 rounded-2xl"
          style={{
            background: "#ffffff",
            border: "1.5px solid #e0d9f7",
            boxShadow: "0 2px 10px rgba(124,58,237,0.06)",
          }}
        >
          {/* STARS */}
          <div className="flex gap-1">
            {[...Array(review.stars)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 text-sm" />
            ))}
          </div>

          {/* COMMENT */}
          <p className="text-slate-500 text-sm mt-2">{review.comment}</p>

          {/* DATE */}
          <p className="text-xs text-slate-400 mt-2">
            {new Date(review.createdAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}
