import RatingStars from "./RatingStars";

export default function ReviewCard({ review }) {
  return (
    <div
      className="p-4 rounded-2xl space-y-2"
      style={{
        background: "#ffffff",
        border: "1.5px solid #e0d9f7",
        boxShadow: "0 2px 10px rgba(124,58,237,0.06)",
      }}
    >
      <div className="flex justify-between items-center">
        <h4 className="font-semibold text-sm text-slate-800">{review.user}</h4>
        <span className="text-xs text-slate-400">{review.date}</span>
      </div>
      <RatingStars rating={review.rating} />
      <p className="text-sm text-slate-500">{review.comment}</p>
    </div>
  );
}
