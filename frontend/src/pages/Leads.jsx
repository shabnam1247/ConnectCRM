
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: "",
    source: "WEBSITE",
    status: "NEW",
    notes: "",
  });

  const [editingId, setEditingId] = useState(null);

  // Get all leads
  const fetchLeads = async () => {
    try {
      setError("");
      const response = await api.get("/leads/");
      setLeads(response.data.results || response.data);
    } catch (err) {
      setError("Unable to load leads. Please check your login.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or update lead
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.patch(`/leads/${editingId}/`, form);
      } else {
        await api.post("/leads/", form);
      }

      setForm({
        company_name: "",
        contact_person: "",
        email: "",
        phone: "",
        source: "WEBSITE",
        status: "NEW",
        notes: "",
      });

      setEditingId(null);
      fetchLeads();
    } catch (err) {
      setError(
        "Unable to save lead. Please check the entered details and permissions."
      );
    }
  };

  // Edit lead
  const handleEdit = (lead) => {
    setForm({
      company_name: lead.company_name || "",
      contact_person: lead.contact_person || "",
      email: lead.email || "",
      phone: lead.phone || "",
      source: lead.source || "OTHER",
      status: lead.status || "NEW",
      notes: lead.notes || "",
    });
    setEditingId(lead.id);
  };

  // Delete lead
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;

    try {
      await api.delete(`/leads/${id}/`);
      fetchLeads();
    } catch (err) {
      setError("Unable to delete lead.");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Lead Management
        </h1>
        <p className="text-gray-500">
          Manage and track your business leads.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      {/* Lead Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 rounded-xl bg-white p-6 shadow md:grid-cols-2"
      >
        <h2 className="text-lg font-semibold md:col-span-2">
          {editingId ? "Edit Lead" : "Add New Lead"}
        </h2>

        <input
          className="rounded-lg border p-3"
          name="company_name"
          placeholder="Company Name"
          value={form.company_name}
          onChange={handleChange}
          required
        />

        <input
          className="rounded-lg border p-3"
          name="contact_person"
          placeholder="Contact Person"
          value={form.contact_person}
          onChange={handleChange}
          required
        />

        <input
          className="rounded-lg border p-3"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          className="rounded-lg border p-3"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <select
          className="rounded-lg border p-3"
          name="source"
          value={form.source}
          onChange={handleChange}
        >
          <option value="WEBSITE">Website</option>
          <option value="REFERRAL">Referral</option>
          <option value="SOCIAL_MEDIA">Social Media</option>
          <option value="COLD_CALL">Cold Call</option>
          <option value="OTHER">Other</option>
        </select>

        <select
          className="rounded-lg border p-3"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="NEW">New</option>
          <option value="CONTACTED">Contacted</option>
          <option value="QUALIFIED">Qualified</option>
          <option value="LOST">Lost</option>
          <option value="CONVERTED">Converted</option>
        </select>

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
            {editingId ? "Update Lead" : "Add Lead"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({
                  company_name: "",
                  contact_person: "",
                  email: "",
                  phone: "",
                  source: "WEBSITE",
                  status: "NEW",
                  notes: "",
                });
              }}
              className="rounded-lg bg-gray-200 px-5 py-2"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Lead Table */}
      <div className="overflow-x-auto rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">All Leads</h2>

        {loading ? (
          <p>Loading leads...</p>
        ) : leads.length === 0 ? (
          <p className="text-gray-500">No leads found.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Company</th>
                <th className="p-3">Contact Person</th>
                <th className="p-3">Email</th>
                <th className="p-3">Source</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b">
                  <td className="p-3">{lead.company_name}</td>
                  <td className="p-3">{lead.contact_person}</td>
                  <td className="p-3">{lead.email || "-"}</td>
                  <td className="p-3">{lead.source}</td>
                  <td className="p-3">{lead.status}</td>
                  <td className="space-x-2 p-3">
                    <button
                      onClick={() => handleEdit(lead)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(lead.id)}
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
