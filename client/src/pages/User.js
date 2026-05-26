import React, { useEffect, useState } from "react";
import axios from "axios";

function User() {
  const API = "http://localhost:5000/api/forms";

  const [formData, setFormData] = useState({
    id: "",
    amount: "",
    plant: "",
  });

  const [forms, setForms] = useState([]);
  const [search, setSearch] = useState("");

  // Submit Form
  const submitForm = async () => {
    try {
      await axios.post(API, formData);

      alert("Submitted Successfully");

      fetchForms();

      // Clear form
      setFormData({
        id: "",
        amount: "",
        plant: "",
      });
    } catch (error) {
      console.error("Submit Error:", error);
    }
  };

  // Fetch ALL Forms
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
    <div className="page">
      {/* LEFT SIDE */}
      <div className="left">
        <h2>User Dashboard</h2>

        <input
          placeholder="User ID"
          value={formData.id}
          onChange={(e) =>
            setFormData({
              ...formData,
              id: e.target.value,
            })
          }
        />

        <input
          placeholder="Amount"
          type="number"
          value={formData.amount}
          onChange={(e) =>
            setFormData({
              ...formData,
              amount: e.target.value,
            })
          }
        />

        <input
          placeholder="Plant"
          value={formData.plant}
          onChange={(e) =>
            setFormData({
              ...formData,
              plant: e.target.value,
            })
          }
        />

        <button onClick={submitForm}>
          Submit Form
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <div className="tableHeader">
          <h2>All Stored Forms</h2>

          <input
            className="search"
            type="text"
            placeholder="Search ID or Plant"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Plant</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Time</th>
            
              <th>Approved</th>
            </tr>
          </thead>

          <tbody>
            {filteredForms.length > 0 ? (
              filteredForms.map((f) => (
                <tr key={f.id}>
                  <td>{f.id}</td>
                  <td>{f.plant}</td>
                  <td>{f.amount}</td>
                  <td>{f.status}</td>
                  <td>{f.created_date}</td>
                  <td>{f.created_time}</td>
                  <td>{f.approved_at || "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  style={{ textAlign: "center" }}
                >
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default User;