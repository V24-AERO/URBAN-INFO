import React, { useState } from 'react';

const ProjectForm = ({ token, onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [area, setArea] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:8000/projects/', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: new URLSearchParams({ title, description, area }),
    });
    setTitle('');
    setDescription('');
    setArea('');
    onCreate();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          type="text"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Description</label>
        <input
          type="text"
          className="form-control"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Area</label>
        <input
          type="text"
          className="form-control"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit">
        Create Project
      </button>
    </form>
  );
};

export default ProjectForm;