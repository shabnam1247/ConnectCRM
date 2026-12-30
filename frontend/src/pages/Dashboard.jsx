
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import api from "../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/reports/dashboard/");
        setStats(response.data.data);
      } catch (err) {
        setError("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const cards = stats
    ? [
        {
          title: "Total Customers",
          value: stats.total_customers,
          color: "bg-blue-100 text-blue-700",
        },
        {
          title: "Total Leads",
          value: stats.total_leads,
          color: "bg-purple-100 text-purple-700",
        },
        {
          title: "Sales Opportunities",
          value: stats.total_sales,
          color: "bg-orange-100 text-orange-700",
        },
        {
          title: "Won Revenue",
          value: `₹${Number(stats.total_revenue).toLocaleString("en-IN")}`,
          color: "bg-green-100 text-green-700",
        },
        {
          title: "Pending Tasks",
          value: stats.pending_tasks,
          color: "bg-yellow-100 text-yellow-700",
        },
        {
          title: "Completed Tasks",
          value: stats.completed_tasks,
          color: "bg-teal-100 text-teal-700",
        },
      ]
    : [];

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500">
          Overview of your CRM business activities.
        </p>
      </div>

      {/* Statistics cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl bg-white p-6 shadow"
          >
            <p className="text-sm text-gray-500">{card.title}</p>
            <h2
              className={`mt-3 inline-block rounded-lg px-3 py-2 text-2xl font-bold ${card.color}`}
            >
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Sales pipeline chart */}
      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-5 text-lg font-semibold">
          Sales Pipeline
        </h2>

        {stats.sales_pipeline.length === 0 ? (
          <p className="text-gray-500">No sales data available.</p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={stats.sales_pipeline}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" name="Opportunities" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Pipeline values */}
      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">
          Sales Pipeline Details
        </h2>

        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Stage</th>
              <th className="p-3">Opportunities</th>
              <th className="p-3">Deal Value</th>
            </tr>
          </thead>

          <tbody>
            {stats.sales_pipeline.map((item) => (
              <tr key={item.stage} className="border-b">
                <td className="p-3">{item.stage}</td>
                <td className="p-3">{item.count}</td>
                <td className="p-3">
                  ₹{Number(item.amount || 0).toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
