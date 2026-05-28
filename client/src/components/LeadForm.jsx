import React, { useState } from "react";

const LeadForm = ({ fetchLeads }) => {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    source: "Call",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      await fetch(
        "http://localhost:5000/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      setFormData({
        name: "",
        phone: "",
        source: "Call",
      });

      fetchLeads();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mb-8">

      <h2 className="text-2xl font-bold mb-4 text-indigo-600">
        Add New Lead
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-4 gap-4"
      >

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          name="source"
          value={formData.source}
          onChange={handleChange}
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="Call">
            Call
          </option>

          <option value="WhatsApp">
            WhatsApp
          </option>

          <option value="Field">
            Field
          </option>
        </select>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-3 transition"
        >
          Add Lead
        </button>

      </form>
    </div>
  );
};

export default LeadForm;