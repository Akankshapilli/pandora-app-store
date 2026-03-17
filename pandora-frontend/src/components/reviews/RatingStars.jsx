import { FaStar } from "react-icons/fa";

export default function RatingStars({ rating }) {
  return (
    <div className="flex gap-1 text-sm">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={star <= rating ? "text-yellow-400" : "text-slate-300"}
        />
      ))}
    </div>
  );
}
