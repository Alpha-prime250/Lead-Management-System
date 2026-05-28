import React from "react";

const LeadList = ({
  leads,
  fetchLeads,
}) => {

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      await fetch(
        `http://localhost:5000/api/leads/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      fetchLeads();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteLead = async (id) => {
    try {
      await fetch(
        `http://localhost:5000/api/leads/${id}`,
        {
          method: "DELETE",
        }
      );

      fetchLeads();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      <h2 className="text-2xl font-bold mb-6 text-indigo-600">
        All Leads
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        {
          leads.map((lead) => (
            <div
              key={lead.id}
              className="border rounded-xl p-5 hover:shadow-lg transition"
            >

              <h3 className="text-xl font-bold">
                {lead.name}
              </h3>

              <p className="text-gray-600 mt-2">
                📞 {lead.phone}
              </p>

              <p className="text-gray-600">
                📍 {lead.source}
              </p>

              <div className="mt-4 flex gap-3">

                <select
                  value={lead.status}
                  onChange={(e) =>
                    updateStatus(
                      lead.id,
                      e.target.value
                    )
                  }
                  className="border rounded-lg px-3 py-2"
                >
                  <option>
                    Interested
                  </option>

                  <option>
                    Not Interested
                  </option>

                  <option>
                    Converted
                  </option>
                </select>

                <button
                  onClick={() =>
                    deleteLead(lead.id)
                  }
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        }

      </div>
    </div>
  );
};

export default LeadList;