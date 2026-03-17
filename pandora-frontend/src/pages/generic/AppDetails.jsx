import { FaStar, FaCheck } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRole } from "../../services/getRole";
import NotificationsCard from "../../components/generic/NotificationsCard";
import ReviewForm from "../../components/reviews/ReviewForm";
import ReviewList from "../../components/reviews/ReviewList";
import AppCard from "../../components/generic/AppCard";
import { getReviewsByApp } from "../../services/reviewService";
import { getAppDetails, getAppsByCategory } from "../../services/appService";

export default function AppDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [app, setApp] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [notification, setNotification] = useState("");
  const [recommendedApps, setRecommendedApps] = useState([]);

  const [installing, setInstalling] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [progress, setProgress] = useState(0);

  const role = getRole();

  useEffect(() => {
    const fetchApp = async () => {
      try {
        const data = await getAppDetails(id);
        console.log("APP DATA:", data);
        setApp(data);
      } catch (err) {
        console.error("Failed to load app", err);
      }
    };
    fetchApp();
  }, [id]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await getReviewsByApp(id);
        setReviews(data);
      } catch (err) {
        console.error("Error fetching reviews", err);
      }
    };
    fetchReviews();
  }, [id]);

  const handleAddReview = (review) => {
    setReviews([
      {
        id: Date.now(),
        stars: review.rating,
        comment: review.comment,
        createdAt: new Date().toISOString(),
      },
      ...reviews,
    ]);
  };

  useEffect(() => {
    const fetchRecommended = async () => {
      if (!app) return;
      try {
        const data = await getAppsByCategory(app.category);
        const filtered = data.filter((a) => a.id !== app.id);
        setRecommendedApps(filtered.slice(0, 6));
      } catch (err) {
        console.error("Error fetching recommended apps", err);
      }
    };
    fetchRecommended();
  }, [app]);

  const handleInstall = (e) => {
    e.stopPropagation();
    if (role === "guest") {
      navigate("/login");
      return;
    }
    if (installed) return;
    setInstalling(true);
    setNotification("Download started");
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setInstalling(false);
        setInstalled(true);
        setNotification("Installed successfully");
      }
    }, 25);
  };

  if (!app) {
    return (
      <div className="flex justify-center mt-20 text-slate-400">
        Loading app details...
      </div>
    );
  }

  return (
    <>
      {notification && (
        <NotificationsCard
          message={notification}
          onClose={() => setNotification("")}
        />
      )}

      <div className="flex justify-center">
        <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-12">
          {/* HEADER */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <img
                src={app.icon || app.iconUrl}
                alt={app.name}
                className="w-20 h-20 rounded-2xl shadow-md"
              />
              <div>
                <h1 className="text-3xl font-bold text-slate-800">
                  {app.name}
                </h1>
                <p className="text-slate-400">{app.category}</p>
                <p className="text-sm text-slate-400">
                  Free · In-App Purchases
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center w-20 h-12">
              {!installing && !installed && (
                <button
                  onClick={handleInstall}
                  className="px-5 py-2 text-sm rounded-full text-white font-semibold transition"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #6366f1)",
                    boxShadow: "0 4px 14px rgba(124,58,237,0.3)",
                  }}
                >
                  Install
                </button>
              )}
              {installed && (
                <span className="text-emerald-500 flex items-center gap-1 font-medium">
                  <FaCheck /> Installed
                </span>
              )}
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              {
                label: "Rating",
                value: (
                  <span className="flex items-center justify-center gap-1">
                    <FaStar className="text-yellow-400" />
                    {app.rating || "4.5"}
                  </span>
                ),
              },
              { label: "Installs", value: app.installs || "10K+" },
              { label: "Size", value: app.size || "25MB" },
              { label: "Category", value: app.category },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl p-4"
                style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
              >
                <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                <p className="font-semibold text-slate-700">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* PREVIEW */}
          <div>
            <h2 className="text-xl font-semibold text-slate-800 mb-4">
              Preview
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {app.screenshots?.length > 0 ? (
                app.screenshots.map((screenshot, index) => (
                  <img
                    key={index}
                    src={`http://localhost:8082${screenshot}`}
                    alt="preview"
                    className="h-[350px] rounded-xl object-cover flex-shrink-0"
                  />
                ))
              ) : (
                <p className="text-slate-400">No screenshots available</p>
              )}
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="text-slate-600 leading-relaxed">
            {app.description || "No description available."}
          </div>

          {/* REVIEWS */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-800">
              Ratings & Reviews
            </h2>
            <ReviewList reviews={reviews} />
            {role !== "guest" && installed ? (
              <ReviewForm onSubmit={handleAddReview} />
            ) : (
              <p className="text-slate-400 text-sm">
                Install this app and login to write a review.
              </p>
            )}
          </div>

          {/* RECOMMENDED APPS */}
          <div>
            <h2 className="text-xl font-semibold text-slate-800 mb-4">
              Recommended for you
            </h2>
            <div className="grid grid-cols-3 gap-6">
              {recommendedApps.map((a) => (
                <AppCard key={a.id} app={a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
