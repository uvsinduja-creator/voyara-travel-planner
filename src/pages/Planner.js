import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Planner.css';

const Planner = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    from: "", to: "", startDate: "", endDate: "", travelers: 1, budget: 0, notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create a unique trip with ID
    const newTrip = {
      id: Date.now().toString(), // Unique ID based on timestamp
      ...form,
      travelers: parseInt(form.travelers) || 1,
      budget: parseFloat(form.budget) || 0,
      createdAt: new Date().toISOString()
    };

    // Save as current trip
    localStorage.setItem("voyara_trip", JSON.stringify(newTrip));

    // Add to all trips list
    const existingTrips = localStorage.getItem('voyara_all_trips');
    const allTrips = existingTrips ? JSON.parse(existingTrips) : [];
    allTrips.push(newTrip);
    localStorage.setItem('voyara_all_trips', JSON.stringify(allTrips));

    navigate("/trip-created");
  };

  return (
    <div className="planner-page-layout">
      <div className="planner-card">
        <h1 className="planner-title">Plan Your Trip</h1>
        <p className="planner-subtitle">Fill in the details below to create your perfect itinerary.</p>

        <form onSubmit={handleSubmit}>
          <div className="planner-grid">
            <div className="field">
              <label>From (Source)</label>
              <input name="from" placeholder="e.g. New York" required onChange={handleChange} />
            </div>
            <div className="field">
              <label>To (Destination)</label>
              <input name="to" placeholder="e.g. Bali, Indonesia" required onChange={handleChange} />
            </div>
            <div className="field">
              <label>Start Date</label>
              <input name="startDate" type="date" required onChange={handleChange} />
            </div>
            <div className="field">
              <label>End Date</label>
              <input name="endDate" type="date" required onChange={handleChange} />
            </div>
            <div className="field">
              <label>Travelers</label>
              <input name="travelers" type="number" min="1" defaultValue="1" onChange={handleChange} />
            </div>
            <div className="field">
              <label>Budget (₹ INR)</label>
              <input name="budget" type="number" placeholder="e.g. 50000" onChange={handleChange} />
            </div>
            
            <div className="field full">
              <label>Additional Notes</label>
              <textarea 
                name="notes" 
                placeholder="Any preferences, allergies, must-see places..." 
                rows="4" 
                onChange={handleChange} 
              />
            </div>
          </div>

          <button type="submit" className="plan-btn">Create Trip Plan</button>
        </form>
      </div>
    </div>
  );
};

export default Planner;