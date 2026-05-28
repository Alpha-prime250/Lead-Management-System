import React, { useEffect, useState } from "react";

import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import Dashboard from "./components/Dashboard";

function App() {

  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/leads"
      );

      const data = await response.json();

      setLeads(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100">
      
      {/* Navbar */}
      <div className="bg-indigo-600 text-white py-4 shadow-lg">
        <h1 className="text-3xl font-bold text-center">
          Lead Management System
        </h1>
      </div>

      <div className="max-w-6xl mx-auto p-6">

        {/* Dashboard */}
        <Dashboard leads={leads} />

        {/* Form */}
        <LeadForm fetchLeads={fetchLeads} />

        {/* Lead List */}
        <LeadList
          leads={leads}
          fetchLeads={fetchLeads}
        />
      </div>
    </div>
  );
}

export default App;