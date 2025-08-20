import React, { useState } from 'react';
import API from '../../services/api';

const ProgramForm = () => {
  const [form, setForm] = useState({ name: '', description: '', duration: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/programs', form);
      alert('Program created');
    } catch {
      alert('Error adding program');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Program</h2>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Duration (weeks)"
        value={form.duration}
        onChange={e => setForm({ ...form, duration: e.target.value })}
        required
      />
      <button type="submit">Add Program</button>
    </form>
  );
};

export default ProgramForm;
