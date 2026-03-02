import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"];

export default function ThreatDistribution({ data }) {

  const formatted = data.map(item => ({
    name: item._id,
    value: item.count
  }));

  const total = formatted.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-800">

      <h2 className="text-xl font-semibold mb-6">
        Threat Distribution
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={formatted}
            dataKey="value"
            innerRadius={70}
            outerRadius={110}
          >
            {formatted.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div className="text-center mt-6">
        <p className="text-3xl font-bold">{total}</p>
        <p className="text-gray-400 text-sm">Total Threats</p>
      </div>

    </div>
  );
}
