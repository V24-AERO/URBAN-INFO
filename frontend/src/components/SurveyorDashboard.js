import React, { useState, useEffect } from 'react';

const SurveyorDashboard = ({ token }) => {
  const [infra, setInfra] = useState([]);

  const fetchInfra = async () => {
    const res = await fetch('http://localhost:8000/infrastructure/', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setInfra(data);
  };

  useEffect(() => {
    fetchInfra();
  }, []);

  const updateCondition = async (id, cond) => {
    await fetch(`http://localhost:8000/infrastructure/${id}?condition=${cond}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchInfra();
  };

  return (
    <div className="container mt-3" id="infrastructure">
      <h2>Surveyor Dashboard</h2>
      <ul className="list-group">
        {infra.map((i) => (
          <li key={i.id} className="list-group-item">
            {i.name} - {i.condition}
            <select
              className="form-select form-select-sm d-inline w-auto ms-2"
              onChange={(e) => updateCondition(i.id, e.target.value)}
            >
              <option>Good</option>
              <option>Moderate</option>
              <option>Critical</option>
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SurveyorDashboard;