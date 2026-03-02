export default function RiskOverview({ data }) {

  return (
    <div className="grid grid-cols-4 gap-8">

      <div className="bg-[#1A1F26] border border-[#262C35] rounded-xl p-8">
        <p className="text-gray-400 text-sm">Risk Score</p>
        <h2 className="text-5xl font-bold mt-3 text-[#F97316]">
          {data.riskScore}
        </h2>
      </div>

      <div className="bg-[#1A1F26] border border-[#262C35] rounded-xl p-8">
        <p className="text-gray-400 text-sm">Security Health</p>
        <h2 className="text-5xl font-bold mt-3 text-green-400">
          {data.securityHealth}%
        </h2>
      </div>

      <div className="bg-[#1A1F26] border border-[#262C35] rounded-xl p-8">
        <p className="text-gray-400 text-sm">Active Threats</p>
        <h2 className="text-5xl font-bold mt-3 text-red-400">
          {data.recentEvents?.length || 0}
        </h2>
      </div>

      <div className="bg-[#1A1F26] border border-[#262C35] rounded-xl p-8">
        <p className="text-gray-400 text-sm">Alerts</p>
        <h2 className="text-5xl font-bold mt-3 text-yellow-400">
          {data.alerts?.length || 0}
        </h2>
      </div>

    </div>
  );
}
