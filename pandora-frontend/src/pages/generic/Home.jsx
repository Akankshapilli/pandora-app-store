import { useState, useEffect } from "react";
import { getAllApps } from "../../services/appService";

import HeroBanner from "../../components/discovery/HeroBanner";
import AppCard from "../../components/generic/AppCard";
import SectionContainer from "../../components/generic/SectionContainer";

export default function Home() {
  const [apps, setApps] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  /*
  Fetch apps from backend
  */
  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await getAllApps();
        setApps(data);
      } catch (error) {
        console.error("Error loading apps", error);
      }
    };

    fetchApps();
  }, []);

  /*
  Filter apps based on category
  */
  const filterApps = (appsList) => {
    if (selectedCategory === "All") return appsList;
    return appsList.filter((app) => app.category === selectedCategory);
  };

  /*
  Top Apps → highest rating
  */
  const topApps = [...apps].sort((a, b) => b.rating - a.rating).slice(0, 3);

  /*
  Trending Apps → highest downloads
  */
  const trendingApps = [...apps]
    .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
    .slice(0, 3);

  /*
  New Apps → newest uploaded
  */
  const newApps = [...apps].sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Top Apps */}
      <SectionContainer title="Top Apps">
        {filterApps(topApps).map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </SectionContainer>

      {/* Trending Apps */}
      <SectionContainer title="Trending Apps">
        {filterApps(trendingApps).map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </SectionContainer>

      {/* New Apps */}
      <SectionContainer title="New Apps">
        {filterApps(newApps).map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </SectionContainer>
    </div>
  );
}
