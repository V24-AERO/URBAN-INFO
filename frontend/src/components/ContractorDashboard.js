import React, { useState, useEffect } from 'react';
import EvidenceForm from './EvidenceForm';

const ContractorDashboard = ({ token }) => {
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

  return (
    <div className="container mt-3" id="contractor">
      <h2>Contractor Dashboard</h2>
      <h3>Assigned Projects</h3>
      <ul className="list-group">
        {projects.map((p) => (
          <li key={p.id} className="list-group-item">
            {p.title} - {p.status}
            <EvidenceForm token={token} projectId={p.id} />
            {p.status !== 'completed' && (
              <button
                className="btn btn-success btn-sm ms-2"
                onClick={async () => {
                  await fetch(`http://localhost:8000/projects/${p.id}/complete`, {
                    method: 'PUT',
                    headers: { Authorization: `Bearer ${token}` },
                  });
                  fetchProjects();
                }}
              >
                Mark Completed
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContractorDashboard;