import React from "react";
import {
  FaUsers,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";

const Dashboard = ({ leads }) => {

  const total = leads.length;

  const converted = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;

  const interested = leads.filter(
    (lead) => lead.status === "Interested"
  ).length;

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-8">

      <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
        <FaUsers className="text-4xl text-indigo-600" />

        <div>
          <h2 className="text-gray-500">
            Total Leads
          </h2>

          <p className="text-3xl font-bold">
            {total}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
        <FaStar className="text-4xl text-yellow-500" />

        <div>
          <h2 className="text-gray-500">
            Interested
          </h2>

          <p className="text-3xl font-bold">
            {interested}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
        <FaCheckCircle className="text-4xl text-green-600" />

        <div>
          <h2 className="text-gray-500">
            Converted
          </h2>

          <p className="text-3xl font-bold">
            {converted}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;