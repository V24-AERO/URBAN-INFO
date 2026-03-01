import React, { useState } from 'react';

const EvidenceForm = ({ token, projectId }) => {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('file', file);
    await fetch(`http://localhost:8000/projects/${projectId}/evidence`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="d-inline ms-2">
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        required
        className="form-control form-control-sm d-inline w-auto"
      />
      <button className="btn btn-secondary btn-sm ms-1" type="submit">
        Upload
      </button>
    </form>
  );
};

export default EvidenceForm;