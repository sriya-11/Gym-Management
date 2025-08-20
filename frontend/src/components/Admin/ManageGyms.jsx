import React, { useState, useEffect } from 'react';

const ManageGyms = () => {
  const [gyms, setGyms] = useState([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Dummy fetch logic, replace with API call
  useEffect(() => {
    // Simulate fetching initial data
    setGyms([
      { id: 1, name: 'Gold Gym', location: 'Mumbai' },
      { id: 2, name: 'FitZone', location: 'Delhi' },
    ]);
  }, []);

  const handleAddOrUpdate = () => {
    if (!name || !location) return;

    if (editingId !== null) {
      // Edit existing gym
      const updatedGyms = gyms.map((gym) =>
        gym.id === editingId ? { ...gym, name, location } : gym
      );
      setGyms(updatedGyms);
      setEditingId(null);
    } else {
      // Add new gym
      const newGym = {
        id: Date.now(),
        name,
        location,
      };
      setGyms([...gyms, newGym]);
    }

    setName('');
    setLocation('');
  };

  const handleEdit = (gym) => {
    setEditingId(gym.id);
    setName(gym.name);
    setLocation(gym.location);
  };

  const handleDelete = (id) => {
    const filtered = gyms.filter((gym) => gym.id !== id);
    setGyms(filtered);
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2 className="text-xl font-bold mb-4">Manage Gyms</h2>

      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Gym Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: '0.5rem' }}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ marginRight: '0.5rem' }}
        />
        <button onClick={handleAddOrUpdate}>
          {editingId ? 'Update' : 'Add'} Gym
        </button>
      </div>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Gym Name</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {gyms.map((gym) => (
            <tr key={gym.id}>
              <td>{gym.name}</td>
              <td>{gym.location}</td>
              <td>
                <button onClick={() => handleEdit(gym)}>Edit</button>{' '}
                <button onClick={() => handleDelete(gym.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {gyms.length === 0 && (
            <tr>
              <td colSpan="3">No gyms found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageGyms;
