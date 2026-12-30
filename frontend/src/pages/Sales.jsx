
import { useEffect, useState } from "react";
import api from "../api/axios";

const initialForm = {
  title: "",
  customer: "",
  amount: "",
  stage: "PROSPECTING",
  expected_close_date: "",
  notes: "",
};

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setError("");
      const [salesResponse, customerResponse] = await Promise.all([
        api.get("/sales/"),
        api.get("/customers/"),
      ]);

      setSales(salesResponse.data.results || salesResponse.data);
      setCustomers(
        customerResponse.data.results || customerResponse.data
      );
    } catch (err) {
      setError("Unable to load sales or customers. Check your login and API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        customer: Number(form.customer),
        amount: Number(form.amount).toFixed(2),
        expected_close_date: form.expected_close_date || null,
      };

      if (editingId) {
        await api.patch(`/sales/${editingId}/`, payload);
      } else {
        await api.post("/sales/", payload);
      }

      setForm(initialForm);
      setEditingId(null);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Unable to save sale."
      );
    }
  };

  const handleEdit = (sale) => {
    setEditingId(sale.id);
    setForm({
      title: sale.title || "",
      customer: String(sale.customer || ""),
      amount: sale.amount || "",
      stage: sale.stage || "PROSPECTING",
      expected_close_date: sale.expected_close_date || "",
      notes: sale.notes || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this sales opportunity?")) return;

    try {
      await api.delete(`/sales/${id}/`);
      await fetchData();
    } catch (err) {
      setError("Unable to delete sale.");
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Sales Management
        </h1>
        <p className="text-gray-500">
          Track opportunities, deal values and sales progress.
        </p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 rounded-xl bg-white p-6 shadow md:grid-cols-2"
      >
        <h2 className="text-lg font-semibold md:col-span-2">
          {editingId ? "Edit Opportunity" : "Add Sales Opportunity"}
        </h2>

        <input
          className="rounded-lg border p-3"
          name="title"
          placeholder="Opportunity title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <select
          className="rounded-lg border p-3"
          name="customer"
          value={form.customer}
          onChange={handleChange}
          required
        >
          <option value="">Select Customer</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.company_name}
            </option>
          ))}
        </select>

        <input
          className="rounded-lg border p-3"
          type="number"
          min="0.01"
          step="0.01"
          name="amount"
          placeholder="Deal amount"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <select
          className="rounded-lg border p-3"
          name="stage"
          value={form.stage}
          onChange={handleChange}
        >
          <option value="PROSPECTING">Prospecting</option>
          <option value="QUALIFICATION">Qualification</option>
          <option value="PROPOSAL">Proposal</option>
          <option value="NEGOTIATION">Negotiation</option>
          <option value="WON">Won</option>
          <option value="LOST">Lost</option>
        </select>

        <input
          className="rounded-lg border p-3"
          type="date"
          name="expected_close_date"
          value={form.expected_close_date}
          onChange={handleChange}
        />

        <textarea
          className="rounded-lg border p-3 md:col-span-2"
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />

        <div className="flex gap-3 md:col-span-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            {editingId ? "Update Sale" : "Add Sale"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
              className="rounded-lg bg-gray-200 px-5 py-2"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">
          Sales Opportunities
        </h2>

        {loading ? (
          <p>Loading sales...</p>
        ) : sales.length === 0 ? (
          <p className="text-gray-500">No sales opportunities found.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Stage</th>
                <th className="p-3">Expected Close</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {sales.map((sale) => (
                <tr key={sale.id} className="border-b">
                  <td className="p-3">{sale.title}</td>
                  <td className="p-3">
                    {sale.customer_name || sale.customer}
                  </td>
                  <td className="p-3">₹{sale.amount}</td>
                  <td className="p-3">{sale.stage}</td>
                  <td className="p-3">
                    {sale.expected_close_date || "-"}
                  </td>
                  <td className="space-x-2 p-3">
                    <button
                      onClick={() => handleEdit(sale)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(sale.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
