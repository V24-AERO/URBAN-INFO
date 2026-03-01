import React, { useState, useEffect } from 'react';
import ProjectForm from './ProjectForm';

const MunicipalDashboard = ({ token }) => {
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
    <div className="container mt-3" id="municipal">
      <h2>Municipal Dashboard</h2>
      <ProjectForm token={token} onCreate={fetchProjects} />
      <h3 className="mt-4">Projects</h3>
      <ul className="list-group">
        {projects.map((p) => (
          <li key={p.id} className="list-group-item">
            {p.title} - {p.status}
            <div className="mt-1">
              <input
                type="number"
                placeholder="Contractor ID"
                className="form-control form-control-sm w-auto d-inline"
                onKeyDown={async (e) => {
                  if (e.key === 'Enter') {
                    const contractor_id = e.target.value;
                    await fetch(`http://localhost:8000/projects/${p.id}/assign?contractor_id=${contractor_id}`, {
                      method: 'PUT',
                      headers: { Authorization: `Bearer ${token}` },
                    });
                    fetchProjects();
                  }
                }}
              />
              <small className="text-muted ms-2">hit enter to assign</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MunicipalDashboard;