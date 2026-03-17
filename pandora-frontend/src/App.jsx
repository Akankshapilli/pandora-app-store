import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/guest/Login";
import Register from "./pages/guest/Register";

import AppLayout from "./components/layout/AppLayout";

import Home from "./pages/generic/Home";
import Categories from "./pages/generic/Categories";
import AppDetails from "./pages/generic/AppDetails";
import Profile from "./pages/generic/Profile";
import UploadApp from "./pages/generic/UploadApp";
import Apps from "./pages/generic/Apps";
import EditApp from "./pages/developer/EditApp";
import DeleteApp from "./pages/developer/DeleteApp";
import DeveloperMyApps from "./pages/developer/MyApps";
import DeveloperDashboard from "./pages/developer/Dashboard";
import Downloads from "./pages/generic/Downloads";
import Notifications from "./pages/generic/Notifications";
import Settings from "./pages/generic/Settings";
import MyReviews from "./pages/generic/Reviews";
import TrendingApps from "./pages/generic/TrendingApps";
import TopApps from "./pages/generic/TopApps";
import NewApps from "./pages/generic/NewApps";
import Logout from "./pages/generic/Logout";
import AppAnalytics from "./pages/developer/AppAnalytics";
import SearchResults from "./pages/generic/SearchResults";
import AllApps from "./pages/generic/AllApps";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Layout */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/app/:id" element={<AppDetails />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/upload" element={<UploadApp />} />
          <Route path="/apps/:category" element={<Apps />} />
          <Route path="/developer/edit/:id" element={<EditApp />} />
          <Route path="/developer/delete/:id" element={<DeleteApp />} />
          <Route path="/developer/my-apps" element={<DeveloperMyApps />} />
          <Route path="/developer/dashboard" element={<DeveloperDashboard />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/reviews" element={<MyReviews />} />
          <Route path="/trending" element={<TrendingApps />} />
          <Route path="/top-apps" element={<TopApps />} />
          <Route path="/new-apps" element={<NewApps />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/developer/analytics/:id" element={<AppAnalytics />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/apps" element={<AllApps />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
