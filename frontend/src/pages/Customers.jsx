
import { useEffect, useState } from "react";
import api from "../api/axios";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await api.get("/customers/");
        setCustomers(response.data.results || response.data);
      } catch (err) {
        console.error("Customer API error:", err);
        setError("Unable to load customers.");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  if (loading) {
    return <p className="p-6">Loading customers...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-2 text-2xl font-bold">
        Customer Management
      </h1>

      <p className="mb-6 text-gray-500">
        Manage your CRM customers.
      </p>

      {error && (
        <p className="mb-4 text-red-600">{error}</p>
      )}

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Company</th>
              <th className="p-4">Contact Person</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {customers.length > 0 ? (
              customers.map((customer) => (
                <tr key={customer.id} className="border-t">
                  <td className="p-4">
                    {customer.company_name}
                  </td>
                  <td className="p-4">
                    {customer.contact_person}
                  </td>
                  <td className="p-4">{customer.email}</td>
                  <td className="p-4">{customer.phone}</td>
                  <td className="p-4">
                    <span className="rounded bg-blue-100 px-3 py-1 text-blue-700">
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-6 text-center">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;
