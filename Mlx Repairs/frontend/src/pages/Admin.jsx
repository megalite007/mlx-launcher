import React, { useState } from 'react';

const Admin = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (!user || user.role !== 'admin') return <div>Access denied</div>;

  const [offer, setOffer] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:8000/add_offer.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offer, token: user.token })
    });
    const data = await response.json();
    if (data.success) alert('Offer added');
  };

  return (
    <div>
      <h1>Admin Panel</h1>
      <form onSubmit={handleSubmit}>
        <input value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="New Offer" required />
        <button type="submit">Add Offer</button>
      </form>
    </div>
  );
};

export default Admin;