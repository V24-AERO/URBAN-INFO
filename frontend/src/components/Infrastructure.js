import React, { useState, useEffect } from 'react';

const Infrastructure = ({ token }) => {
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

  return (
    <div className="container mt-3" id="infrastructure">
      <h3>Infrastructure Overview</h3>
      <ul className="list-group">
        {infra.map((i) => (
          <li key={i.id} className="list-group-item">
            {i.name} - {i.condition}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Infrastructure;