import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Share from '../components/Share';
import './TripCreated.css';

const TripCreated = () => {
  const [tripData, setTripData] = useState(null);
  const navigate = useNavigate();

  const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  };

  const handleItineraryClick = () => {
    const days = calculateDays(tripData.startDate, tripData.endDate);
    const currentTrip = {
      to: tripData.to,
      from: tripData.from,
      days: days,
      startDate: tripData.startDate,
      endDate: tripData.endDate
    };
    localStorage.setItem('currentTrip', JSON.stringify(currentTrip));
    navigate('/itinerary');
  };

  useEffect(() => {
    // Retrieve the data saved from the Planner page
    const savedTrip = localStorage.getItem("voyara_trip");
    if (savedTrip) {
      setTripData(JSON.parse(savedTrip));
    }
  }, []);

  if (!tripData) return <div className="loading">Loading trip details...</div>;

  return (
    <div className="trip-page-layout">
      <h1 className="main-title">Plan Your Trip</h1>
      <p className="main-subtitle">Fill in the details below to create your perfect itinerary.</p>

      <div className="success-card">
        {/* The Airplane Icon Circle */}
        <div className="icon-circle">
          <span className="airplane-icon">✈</span>
        </div>

        <h2 className="success-title">Trip Created!</h2>
        <p className="success-message">
          Your trip from <strong>{tripData.from}</strong> to <strong>{tripData.to}</strong> is planned from {tripData.startDate} to {tripData.endDate}.
        </p>

        {/* The Pinkish Data Summary Box */}
        <div className="info-summary-box">
          <p><strong>Travelers:</strong> {tripData.travelers}</p>
          <p><strong>Budget:</strong> ₹{tripData.budget}</p>
          <p><strong>Notes:</strong> {tripData.notes || "None"}</p>
        </div>

        <Share tripData={tripData} />

        <button className="itinerary-btn" onClick={handleItineraryClick}>
          Build Day-by-Day Itinerary
        </button>

        <Link to="/planner" className="back-link">Plan Another Trip</Link>
      </div>
    </div>
  );
};

export default TripCreated;