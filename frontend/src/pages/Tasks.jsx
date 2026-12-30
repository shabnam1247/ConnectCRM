
import { useEffect, useState } from "react";
import api from "../api/axios";

const initialForm = {
  title: "",
  description: "",
  customer: "",
  priority: "MEDIUM",
  status: "TODO",
  due_date: "",
};

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setError("");

      const [taskResponse, customerResponse] = await Promise.all([
        api.get("/tasks/"),
        api.get("/customers/"),
      ]);

      setTasks(taskResponse.data.results || taskResponse.data);
      setCustomers(
        customerResponse.data.results || customerResponse.data
      );
    } catch (err) {
      setError("Unable to load tasks. Please check your login and API.");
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
        customer: form.customer ? Number(form.customer) : null,
        due_date: form.due_date || null,
      };

      if (editingId) {
        await api.patch(`/tasks/${editingId}/`, payload);
      } else {
        await api.post("/tasks/", payload);
      }

      setForm(initialForm);
      setEditingId(null);
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Unable to save task."
      );
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);

    setForm({
      title: task.title || "",
      description: task.description || "",
      customer: task.customer ? String(task.customer) : "",
      priority: task.priority || "MEDIUM",
      status: task.status || "TODO",
      due_date: task.due_date || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await api.delete(`/tasks/${id}/`);
      await fetchData();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Task Management
        </h1>
        <p className="text-gray-500">
          Manage daily activities and customer follow-ups.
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
          {editingId ? "Edit Task" : "Create New Task"}
        </h2>

        <input
          className="rounded-lg border p-3"
          name="title"
          placeholder="Task title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <select
          className="rounded-lg border p-3"
          name="customer"
          value={form.customer}
          onChange={handleChange}
        >
          <option value="">No customer selected</option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.company_name}
            </option>
          ))}
        </select>

        <select
          className="rounded-lg border p-3"
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="URGENT">Urgent</option>
        </select>

        <select
          className="rounded-lg border p-3"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        <input
          className="rounded-lg border p-3"
          type="date"
          name="due_date"
          value={form.due_date}
          onChange={handleChange}
        />

        <textarea
          className="rounded-lg border p-3 md:col-span-2"
          name="description"
          placeholder="Task description"
          value={form.description}
          onChange={handleChange}
        />

        <div className="flex gap-3 md:col-span-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            {editingId ? "Update Task" : "Create Task"}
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
        <h2 className="mb-4 text-lg font-semibold">All Tasks</h2>

        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-gray-500">No tasks found.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Status</th>
                <th className="p-3">Due Date</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b">
                  <td className="p-3">{task.title}</td>
                  <td className="p-3">
                    {task.customer_name || "-"}
                  </td>
                  <td className="p-3">{task.priority}</td>
                  <td className="p-3">{task.status}</td>
                  <td className="p-3">{task.due_date || "-"}</td>
                  <td className="space-x-2 p-3">
                    <button
                      onClick={() => handleEdit(task)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(task.id)}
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
