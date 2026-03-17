import { useState, useEffect } from "react";
import { FaStar, FaEdit, FaTrash } from "react-icons/fa";
import { getUserReviews } from "../../services/reviewService";

export default function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await getUserReviews(userId);
        setReviews(data);
      } catch (err) {
        console.error("Error fetching reviews", err);
      }
    };
    fetchReviews();
  }, []);

  const deleteReview = (id) => {
    setReviews(reviews.filter((review) => review.id !== id));
  };

  const renderStars = (rating) => {
    return [...Array(rating)].map((_, i) => (
      <FaStar key={i} className="text-yellow-400 text-sm" />
    ));
  };

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-5xl rounded-3xl p-10 space-y-8">
        <h1 className="text-3xl font-bold text-slate-800">My Reviews</h1>

        {reviews.length === 0 && (
          <div
            className="p-10 text-center rounded-2xl"
            style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
          >
            <p className="text-slate-400">
              You haven't written any reviews yet.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-5 rounded-2xl flex justify-between items-start transition"
              style={{
                background: "#ffffff",
                border: "1.5px solid #e0d9f7",
                boxShadow: "0 2px 10px rgba(124,58,237,0.06)",
              }}
            >
              <div className="space-y-2">
                <h3 className="font-semibold text-slate-700">
                  App ID: {review.appId}
                </h3>
                <div className="flex gap-1">{renderStars(review.rating)}</div>
                <p className="text-slate-500 text-sm">{review.comment}</p>
              </div>

              <div className="flex gap-3">
                <button className="text-purple-400 hover:text-purple-600 transition">
                  <FaEdit />
                </button>
                <button
                  onClick={() => deleteReview(review.id)}
                  className="text-red-400 hover:text-red-500 transition"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
