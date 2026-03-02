import { useEffect, useState } from "react";

import RiskOverview from "../components/RiskOverview";
import ThreatDistribution from "../components/ThreatDistribution";
import TrendChart from "../components/TrendChart";
import AlertsPanel from "../components/AlertsPanel";
import AIInsights from "../components/AIInsights";
import VulnerabilityPanel from "../components/VulnerabilityPanel";
import WeeklySecurityReport from "../components/WeeklySecurityReport";
import dashboardBg from "../assets/dashboard-bg.png";

import {
  getOverview,
  getCategory,
  getTrend,
  getAlerts
} from "../api/dashboardApi";

export default function Dashboard() {
  const userId = "vivek123";

  const [overview, setOverview] = useState(null);
  const [category, setCategory] = useState([]);
  const [trend, setTrend] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    getOverview(userId).then(res => setOverview(res.data));
    getCategory(userId).then(res => setCategory(res.data));
    getTrend(userId).then(res => setTrend(res.data));
    getAlerts(userId).then(res => setAlerts(res.data));
  }, []);

  if (!overview) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400 bg-[#0F1419]">
        Loading GuardLY Dashboard...
      </div>
    );
  }

  return (
    /* Background Image Wrapper */
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${dashboardBg})`
  }}
    >
      {/* Dark Overlay */}
      <div className="min-h-screen bg-black/70 backdrop-blur-sm px-20 py-16 text-white">

        {/* Header */}
        <div className="mb-14">
          <h1 className="text-4xl font-bold">Security Dashboard</h1>
          <p className="text-gray-300 mt-2">
            AI-powered personal cybersecurity insights
          </p>
        </div>

        {/* ================= TOP STATS ================= */}
        <RiskOverview data={overview} />

        {/* ================= ANALYTICS ================= */}
        <div className="grid grid-cols-12 gap-10 mt-14">

          {/* Weekly Trend */}
          <div className="col-span-8">
            <TrendChart data={trend} />
          </div>

          {/* Threat Category */}
          <div className="col-span-4">
            <ThreatDistribution data={category} />
          </div>

        </div>

        {/* ================= INTELLIGENCE ================= */}
        <div className="grid grid-cols-12 gap-10 mt-14">

          {/* Vulnerabilities */}
          <div className="col-span-6">
            <VulnerabilityPanel />
          </div>

          {/* AI Insights */}
          <div className="col-span-6">
            <AIInsights />
          </div>

        </div>

        {/* ================= ALERTS ================= */}
        <div className="mt-14">
          <AlertsPanel alerts={alerts} />
        </div>

        {/* ================= WEEKLY REPORT ================= */}
        <div className="mt-14">
          <WeeklySecurityReport userId={userId} />
        </div>

      </div>
    </div>
  );
}