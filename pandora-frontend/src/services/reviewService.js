import API from "./api";

// Get reviews by app
export const getReviewsByApp = async (appId) => {
  const res = await API.get(`/reviews/app/${appId}`);
  return res.data;
};

// Get reviews by user (optional)
export const getUserReviews = async (userId) => {
  const res = await API.get(`/reviews/user/${userId}`);
  return res.data;
};
