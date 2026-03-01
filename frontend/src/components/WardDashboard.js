import React, { useState, useEffect } from 'react';

const WardDashboard = ({ token }) => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    const res = await fetch('http://localhost:8000/projects/', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setProjects(data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleApproval = async (id, approve) => {
    await fetch(`http://localhost:8000/projects/${id}/approve?approve=${approve}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchProjects();
  };

  return (
    <div className="container mt-3" id="approval">
      <h2>Ward Dashboard</h2>
      <ul className="list-group">
        {projects
          .filter((p) => p.status === 'completed')
          .map((p) => (
            <li key={p.id} className="list-group-item">
              {p.title}
              <button
                className="btn btn-success btn-sm ms-2"
                onClick={() => handleApproval(p.id, true)}
              >
                Approve
              </button>
              <button
                className="btn btn-danger btn-sm ms-2"
                onClick={() => handleApproval(p.id, false)}
              >
                Reject
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default WardDashboard;