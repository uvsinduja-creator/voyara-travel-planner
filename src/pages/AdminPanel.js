import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [dests, setDests] = useState([]);
  const [trips, setTrips] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({ name: '', country: '', desc: '' });

  useEffect(() => {
    if (!localStorage.getItem('voyara_admin')) setTimeout(() => navigate('/'), 1500);
    const d = localStorage.getItem('voyara_destinations');
    const t = localStorage.getItem('voyara_all_trips');
    const b = localStorage.getItem('voyara_budget_simple');
    if (d) setDests(JSON.parse(d));
    if (t) setTrips(JSON.parse(t));
    if (b) setBudgets([JSON.parse(b)]);
  }, [navigate]);

  const saveDests = (updated) => {
    setDests(updated);
    localStorage.setItem('voyara_destinations', JSON.stringify(updated));
  };

  const addDest = (e) => {
    e.preventDefault();
    if (!form.name || !form.country) return alert('Fill all fields');
    saveDests([...dests, { id: Date.now(), ...form, fav: false }]);
    setForm({ name: '', country: '', desc: '' });
  };

  const delDest = (id) => saveDests(dests.filter(d => d.id !== id));
  const togFav = (id) => saveDests(dests.map(d => d.id === id ? { ...d, fav: !d.fav } : d));

  const totBudget = () => budgets.reduce((s, b) => s + (b?.totalBudget || 0), 0);
  const totSpent = () => budgets.reduce((s, b) => s + ((b?.expenses || []).reduce((e, x) => e + x.amount, 0)), 0);
  const avgTrips = () => trips.length > 0 ? (trips.length / Math.max(1, budgets.length)).toFixed(1) : 0;

  const favs = dests.filter(d => d.fav);

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage destinations, track analytics, monitor users</p>
      </div>

      <div className="analytics-grid">
        <div className="card"><div>Total Users</div><div className="val">{budgets.length}</div></div>
        <div className="card"><div>Total Trips</div><div className="val">{trips.length}</div></div>
        <div className="card"><div>Budget</div><div className="val">₹{totBudget().toLocaleString()}</div></div>
        <div className="card"><div>Spent</div><div className="val">₹{totSpent().toLocaleString()}</div></div>
        <div className="card"><div>Avg Trips</div><div className="val">{avgTrips()}</div></div>
        <div className="card"><div>Destinations</div><div className="val">{dests.length}</div></div>
      </div>

      <div className="section">
        <h2>Add Destination</h2>
        <form onSubmit={addDest} className="form">
          <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input type="text" placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} required />
          <input type="text" placeholder="Description" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
          <button type="submit">➕ Add</button>
        </form>
      </div>

      <div className="section">
        <h2>⭐ Favorites ({favs.length})</h2>
        {favs.length > 0 ? (
          <div className="grid">
            {favs.map(d => (
              <div key={d.id} className="dest-card fav">
                <div className="name">{d.name}</div>
                <div className="country">🌍 {d.country}</div>
                <div className="desc">{d.desc}</div>
                <div className="actions">
                  <button onClick={() => togFav(d.id)}>❤️ Unfav</button>
                  <button className="danger" onClick={() => delDest(d.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty">No favorites</p>
        )}
      </div>

      <div className="section">
        <h2>All Destinations ({dests.length})</h2>
        {dests.length > 0 ? (
          <div className="grid">
            {dests.map(d => (
              <div key={d.id} className="dest-card">
                <div className="name">{d.name}</div>
                <div className="country">🌍 {d.country}</div>
                <div className="desc">{d.desc}</div>
                <div className="actions">
                  <button onClick={() => togFav(d.id)}>{d.fav ? '❤️' : '🤍'}</button>
                  <button className="danger" onClick={() => delDest(d.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty">No destinations</p>
        )}
      </div>

      <div className="section">
        <h2>Recent Trips ({trips.length})</h2>
        {trips.length > 0 ? (
          <div className="table">
            <div className="thead">
              <div>Destination</div><div>From</div><div>Travelers</div><div>Budget</div><div>Date</div>
            </div>
            {trips.slice(-10).reverse().map(t => (
              <div key={t.id} className="tr">
                <div><strong>{t.to}</strong></div><div>{t.from}</div><div>{t.travelers || 1}</div><div>₹{(t.budget || 0).toLocaleString()}</div><div>{new Date(t.startDate).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty">No trips</p>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
