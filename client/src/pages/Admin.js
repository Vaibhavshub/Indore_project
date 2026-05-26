import React, { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const API = "http://localhost:5000/api/forms";

  const [forms, setForms] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch Forms
  const fetchForms = async () => {
    try {
      const res = await axios.get(API);
      setForms(res.data);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  // Update Status
  const updateStatus = async (form_id, status) => {
    try {
      const res = await axios.put(
        `${API}/${form_id}`,
        { status }
      );

      alert(res.data.message);

      fetchForms();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // Search Filter
  const filteredForms = forms.filter((f) => {
    const idMatch = String(f.id || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const plantMatch = String(f.plant || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    return idMatch || plantMatch;
  });

  return (
    <div className="adminPage">
      <div className="adminTop">
        <h1>Admin Dashboard</h1>

        <input
          className="search"
          type="text"
          placeholder="Search by ID or Plant"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Form ID</th>
            <th>User ID</th>
            <th>Plant</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Created Date</th>
            <th>Created Time</th>
            <th>Approved At</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredForms.length > 0 ? (
            filteredForms.map((f) => {
              const isFinal =
                f.status === "Approved" ||
                f.status === "Rejected";

              return (
                <tr key={f.form_id}>
                  <td>{f.form_id}</td>
                  <td>{f.id}</td>
                  <td>{f.plant}</td>
                  <td>{f.amount}</td>
                  <td>{f.status}</td>
                  <td>{f.created_date}</td>
                  <td>{f.created_time}</td>
                  <td>{f.approved_at || "-"}</td>

                  <td>
                    {Number(f.amount) <= 5000 ? (
                      <>
                        <button
                          className="approve"
                          onClick={() =>
                            updateStatus(
                              f.form_id,
                              "Approved"
                            )
                          }
                          disabled={isFinal}
                          style={{
                            opacity: isFinal ? 0.5 : 1,
                            cursor: isFinal
                              ? "not-allowed"
                              : "pointer",
                          }}
                        >
                          Approve
                        </button>

                        <button
                          className="reject"
                          onClick={() =>
                            updateStatus(
                              f.form_id,
                              "Rejected"
                            )
                          }
                          disabled={isFinal}
                          style={{
                            opacity: isFinal ? 0.5 : 1,
                            cursor: isFinal
                              ? "not-allowed"
                              : "pointer",
                          }}
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="blocked">
                        Blocked
                      </span>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="9"
                style={{ textAlign: "center" }}
              >
                No forms found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;