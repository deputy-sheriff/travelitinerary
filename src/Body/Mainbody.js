import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <-- Add this import
import './Mainbody.css';
import { PiArrowRight, PiRoadHorizon, PiAirplaneInFlight, PiAirplaneTakeoff, PiAirplaneLanding, PiSuitcaseRolling, PiFilmSlate, PiForkKnife, PiUsb, PiWarehouse, PiMapPin, PiStar, PiBedFill, PiSwimmingPool, PiWine, PiCalendarBlank, PiTrash, PiAirplane, PiFileText } from "react-icons/pi";
import { MdHeight } from 'react-icons/md';

// Utility functions for localStorage
const getStoredItems = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const setStoredItems = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items));
};

function Mainbody() {
  const navigate = useNavigate();

  // State for each type
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [activities, setActivities] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    setFlights(getStoredItems('travel_flights'));
    setHotels(getStoredItems('travel_hotels'));
    setActivities(getStoredItems('travel_activities'));

    // Listen for changes from other tabs/pages
    const syncHandler = () => {
      setFlights(getStoredItems('travel_flights'));
      setHotels(getStoredItems('travel_hotels'));
      setActivities(getStoredItems('travel_activities'));
    };
    window.addEventListener('storage', syncHandler);
    return () => window.removeEventListener('storage', syncHandler);
  }, []);

  // Remove handlers
  const removeFlight = (idx) => {
    const updated = flights.filter((_, i) => i !== idx);
    setFlights(updated);
    setStoredItems('travel_flights', updated);
  };

  const removeHotel = (idx) => {
    const updated = hotels.filter((_, i) => i !== idx);
    setHotels(updated);
    setStoredItems('travel_hotels', updated);
  };

  const removeActivity = (idx) => {
    const updated = activities.filter((_, i) => i !== idx);
    setActivities(updated);
    setStoredItems('travel_activities', updated);
  };

  return (
    <div className="mainbody-root">
      {/* Decorative Header */}
      <div className="mainbody-header">
        <img src={require('./Images/pietro-de-grandi-T7K4aEPoGGk-unsplash.jpg')} alt="header" style={{ height: '300px', width: '100%' }} />
      </div>

      {/* Trip Summary Section */}
      <div className="trip-summary-section">
        <div className="trip-summary-dates-row">
          <PiCalendarBlank size={20} color="#0E1535" />
          <span className="trip-summary-date">21 March 2024</span>
          <PiArrowRight size={20} color="#0E1535" />
          <span className="trip-summary-date">21 April 2024</span>
        </div>
        
        <div className="trip-summary-title">Bahamas Family Trip</div>
        <div className="trip-summary-location-row">
          <span className="trip-summary-location">New York, United States of America</span>
          <span className="trip-summary-divider">|</span>
          <span className="trip-summary-type">Solo Trip</span>
        </div>

        {/* Add Cards Section - place here after Solo Trip */}
        <div className="add-cards-row">
          <div className="add-card add-card-activities">
            <div className="add-card-title">Activities</div>
            <div className="add-card-desc">
              Build, personalize, and optimize your itineraries with our trip planner.
            </div>
            <div
              className="add-card-btn add-card-btn-activities"
              onClick={() => navigate('/activities-search')}
            >
              Add Activities
            </div>
          </div>
          <div className="add-card add-card-hotels">
            <div className="add-card-title">Hotels</div>
            <div className="add-card-desc">
              Build, personalize, and optimize your itineraries with our trip planner.
            </div>
            <div
              className="add-card-btn add-card-btn-hotels"
              onClick={() => navigate('/hotel-search')}
            >
              Add Hotels
            </div>
          </div>
          <div className="add-card add-card-flights">
            <div className="add-card-title">Flights</div>
            <div className="add-card-desc">
              Build, personalize, and optimize your itineraries with our trip planner.
            </div>
            <div
              className="add-card-btn add-card-btn-flights"
              onClick={() => navigate('/flight-search')}
            >
              Add Flights
            </div>
          </div>
        </div>

        <div className="trip-summary-itinerary-row">
          <span className="trip-summary-itinerary-title">Trip itineraries</span>
        </div>
        <div className="trip-summary-itinerary-desc">Your trip itineraries are placed here</div>
      </div>

      {/* Flights Section */}
      <div className="flights-section">
        <div className="flights-title-row">
          <div className="flights-title">
            <div className="flights-title-icon">
              <PiAirplaneInFlight size={20} color="#0E1535" />
            </div>
            <div className="flights-title-text">Flights</div>
          </div>
          <button
            className="section-add-btn"
            onClick={() => navigate('/flight-search')}
          >
            Add Flights
          </button>
        </div>
        <div className="flights-list">
          {flights.length === 0 ? (
            <div className="empty-card-ui">
              <div className="empty-card-icon">
                <PiAirplane size={48} color="#0D6EFD" />
              </div>
              <div className="empty-card-title">No Response</div>
              <button
                className="empty-card-btn"
                onClick={() => navigate('/flight-search')}
              >
                Add Flight
              </button>
            </div>
          ) : (
            flights.map((flight, idx) => {
              const leg = flight.legs?.[0] || {};
              const airlineLogo =
                leg.carriers?.[0]?.logo && leg.carriers[0].logo !== ""
                  ? leg.carriers[0].logo
                  : require('./Images/american_airlines_symbol.svg.png');
              return (
                <div key={idx} className="flight-card">
                  <div className="flight-card-details-with-trash">
                    <div className="flight-card-details">
                      <div className="flight-card-details-logo">
                        <img src={airlineLogo} alt="Airline Logo" />
                      </div>
                      <div className="flight-card-details-info">
                        <div className="flight-card-details-airline">{leg.carriers?.[0]?.name || "Airline"}</div>
                        <div className="flight-card-details-row">
                          <div className="flight-card-details-code">{leg.flightNumber || "N/A"}</div>
                          <div className="flight-card-details-dot">
                            <div className="flight-card-details-dot-bg" />
                          </div>
                          <div className="flight-card-details-tag">
                            <div className="flight-card-details-tag-text">{flight.cabinClass || "Economy"}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="flight-card-details-with-trash">
                    <div
                      className="flight-card-side"
                      onClick={() => removeFlight(idx)}
                    >
                      <div className="flight-card-side-icon">
                        <PiTrash size={24} color="#9E0A05" title="Remove from cart" />
                      </div>
                    </div>
                  </div>
                  </div>
                  <div className="flight-card-time flight-card-time-depart">
                    <div className="flight-card-time-main">{leg.departure ? new Date(leg.departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--:--"}</div>
                    <div className="flight-card-time-date">{leg.departure ? new Date(leg.departure).toLocaleDateString([], { weekday: 'short', day: '2-digit', month: 'short' }) : "--"}</div>
                  </div>
                  <div className="flight-card-time flight-card-time-arrive">
                    <div className="flight-card-time-main">{leg.arrival ? new Date(leg.arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--:--"}</div>
                    <div className="flight-card-time-date">{leg.arrival ? new Date(leg.arrival).toLocaleDateString([], { weekday: 'short', day: '2-digit', month: 'short' }) : "--"}</div>
                  </div>
                  <div className="flight-card-direct">{leg.stops === 0 ? 'Direct' : `${leg.stops || 0} Stop(s)`}</div>
                  <div className="flight-card-code flight-card-code-from">{leg.departureAirport?.code || "N/A"}</div>
                  <div className="flight-card-code flight-card-code-to">{leg.arrivalAirport?.code || "N/A"}</div>
                  <div className="flight-card-progress-bg" />
                  <div className="flight-card-progress-fg" />
                  <div className="flight-card-duration">Duration: {leg.durationInMinutes ? `${Math.floor(leg.durationInMinutes / 60)}h ${leg.durationInMinutes % 60}m` : "N/A"}</div>
                  <div className="flight-card-icon flight-card-icon-from">
                    <PiAirplaneTakeoff size={20} color="#0E1535" />
                  </div>
                  <div className="flight-card-icon flight-card-icon-to">
                    <PiAirplaneLanding size={20} color="#0E1535" />
                  </div>
                  <div className="flight-card-price">
                    <div className="flight-card-price-icon">
                      <img src={require('./Images/CurrencyNgn.png')} alt="Naira Symbol" />
                    </div>
                    <div className="flight-card-price-value">
                      {flight.price?.amount
                        ? new Intl.NumberFormat('en-US', { style: 'currency', currency: flight.price.currency || 'USD' }).format(flight.price.amount)
                        : "N/A"}
                    </div>
                  </div>
                  <div className="flight-card-facilities-label">Facilities:</div>
                  <div className="flight-card-tabs">
                    <div className="flight-card-tab">Flight details</div>
                    <div className="flight-card-tab">Price details</div>
                  </div>
                  <div className="flight-card-facilities">
                    <div className="facility">
                      <div className="facility-icon">
                        <PiSuitcaseRolling size={20} color="#0E1535" />
                      </div>
                      <div className="facility-info">
                        <div className="facility-text">Baggage: 20kg, </div>
                        <div className="facility-text">Cabin Baggage: 8kg</div>
                      </div>
                    </div>
                    <div className="facility">
                      <div className="facility-icon">
                        <PiFilmSlate size={20} color="#0E1535" />
                      </div>
                      <div className="facility-info">
                        <div className="facility-text">In flight entertainment</div>
                      </div>
                    </div>
                    <div className="facility">
                      <div className="facility-icon">
                        <PiForkKnife size={20} color="#0E1535" />
                      </div>
                      <div className="facility-info">
                        <div className="facility-text">In flight meal</div>
                      </div>
                    </div>
                    <div className="facility">
                      <div className="facility-icon">
                        <PiUsb size={20} color="#0E1535" />
                      </div>
                      <div className="facility-info">
                        <div className="facility-text">USB Port</div>
                      </div>
                    </div>
                  </div>
                  <div className="flight-card-divider flight-card-divider1"></div>
                  <div className="flight-card-divider flight-card-divider2"></div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Hotels Section */}
      <div className="hotels-section">
        <div className="hotels-title-row">
          <div className="hotels-title">
            <div className="hotels-title-icon">
              <PiWarehouse size={20} color="#0E1535" />
            </div>
            <div className="hotels-title-text">Hotels</div>
          </div>
          <button
            className="section-add-btn"
            onClick={() => navigate('/hotel-search')}
          >
            Add Hotels
          </button>
        </div>
        <div className="hotels-list">
          {hotels.length === 0 ? (
            <div className="empty-card-ui">
              <div className="empty-card-icon">
                <PiWarehouse size={48} color="#0D6EFD" />
              </div>
              <div className="empty-card-title">No Response</div>
              <button
                className="empty-card-btn"
                onClick={() => navigate('/hotel-search')}
              >
                Add Hotel
              </button>
            </div>
          ) : (
            hotels.map((hotel, idx) => {
              const hotelImage =
                hotel.photoUrls && hotel.photoUrls.length > 0 && hotel.photoUrls[0] !== ""
                  ? hotel.photoUrls[0]
                  : "https://placehold.co/232x224";
              return (
                <div key={idx} className="hotel-card">
                  <img
                    className="hotel-card-image"
                    src={hotelImage}
                    alt={hotel.name}
                  />
                  <div className="hotel-card-details-with-trash">
                    <div className="hotel-card-details">
                      <div className="hotel-card-name">{hotel.name}</div>
                      <div className="hotel-card-address">{hotel.address || hotel.city || "No address available"}</div>
                      <div className="hotel-card-price-row">
                        <span className="hotel-card-price-value">
                          {hotel.priceBreakdown?.grossPrice?.value
                            ? new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: hotel.priceBreakdown.grossPrice.currency || 'USD'
                              }).format(hotel.priceBreakdown.grossPrice.value)
                            : "N/A"}
                        </span>
                      </div>
                      <div className="hotel-card-price-info">
                        <div className="hotel-card-total-price">
                          {hotel.priceBreakdown?.grossPrice?.value
                            ? `Total Price: ${new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: hotel.priceBreakdown.grossPrice.currency || 'USD'
                              }).format(hotel.priceBreakdown.grossPrice.value)}`
                            : "Total Price: N/A"}
                        </div>
                        <div className="hotel-card-room-info">
                          {hotel.roomType || "Room info not available"}
                        </div>
                      </div>
                      <div className="hotel-card-info-row">
                        <div className="hotel-card-info-item">
                          <PiMapPin size={16} color="#0E1535" />
                          <span className="hotel-card-info-link">Show in map</span>
                        </div>
                        {hotel.reviewScore && (
                          <div className="hotel-card-info-item">
                            <PiStar size={16} color="#FFC107" />
                            <span className="hotel-card-info-rating">{hotel.reviewScore} ({hotel.reviewCount || "0"})</span>
                          </div>
                        )}
                        <div className="hotel-card-info-item">
                          <PiBedFill size={16} color="#0E1535" />
                          <span className="hotel-card-info-room">{hotel.roomType || "Room"}</span>
                        </div>
                      </div>
                      <div className="hotel-card-facilities-row">
                        <div className="hotel-card-facilities-label">Facilities:</div>
                        <div className="hotel-card-facilities-list">
                          <div className="hotel-card-facility">
                            <PiSwimmingPool size={16} color="#0E1535" />
                            <span className="hotel-card-facility-text">Pool</span>
                          </div>
                          <div className="hotel-card-facility">
                            <PiWine size={16} color="#0E1535" />
                            <span className="hotel-card-facility-text">Bar</span>
                          </div>
                        </div>
                        <div className="hotel-card-facilities-list">
                          <div className="hotel-card-facility">
                            <PiCalendarBlank size={16} color="#0E1535" />
                            <span className="hotel-card-facility-text">
                              Check In: {hotel.checkIn || "N/A"}
                            </span>
                          </div>
                          <div className="hotel-card-facility">
                            <PiCalendarBlank size={16} color="#0E1535" />
                            <span className="hotel-card-facility-text">
                              Check Out: {hotel.checkOut || "N/A"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="hotel-card-tabs">
                        <div className="hotel-card-tab">Hotel details</div>
                        <div className="hotel-card-tab">Price details</div>
                      </div>
                    </div>
                    <div class="flight-card-details-with-trash">
                    <div
                      className="hotel-card-side"
                      onClick={() => removeHotel(idx)}
                    >
                      <div className="hotel-card-side-icon">
                        <PiTrash size={24} color="#9E0A05" title="Remove from cart" />
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Activities Section */}
      <div className="activities-section">
        <div className="activities-title-row">
          <div className="activities-title">
            <div className="activities-title-icon">
              <PiRoadHorizon size={24} color="#0D6EFD" />
            </div>
            <div className="activities-title-text">Activities</div>
          </div>
          <button
            className="section-add-btn"
            onClick={() => navigate('/activities-search')}
          >
            Add Activities
          </button>
        </div>
        <div className="activities-list">
          {activities.length === 0 ? (
            <div className="empty-card-ui">
              <div className="empty-card-icon">
                <PiFileText size={48} color="#0D6EFD" />
              </div>
              <div className="empty-card-title">No Response</div>
              <button
                className="empty-card-btn"
                onClick={() => navigate('/activities-search')}
              >
                Add Activities
              </button>
            </div>
          ) : (
            activities.map((activity, idx) => {
              const activityImage =
                activity.imageUrl && activity.imageUrl !== ""
                  ? activity.imageUrl
                  : "https://placehold.co/232x246";
              return (
                <div key={idx} className="activity-card">
                  <img
                    className="activity-card-image"
                    src={activityImage}
                    alt={activity.title}
                  />
                  <div className="activity-card-details-with-trash">
                    <div className="activity-card-details">
                      <div className="activity-card-name">{activity.title}</div>
                      <div className="activity-card-desc">
                        {activity.cityName}, {activity.countryCode?.toUpperCase()}
                      </div>
                      <div className="activity-card-price-row">
                        <span className="activity-card-price-value">
                          {activity.price ? activity.price : "Price not available"}
                        </span>
                      </div>
                      <div className="activity-card-time-info">
                        {activity.date ? activity.date : "Date not available"}
                      </div>
                      <div className="activity-card-info-row">
                        <div className="activity-card-info-item">
                          <PiMapPin size={16} color="#0D6EFD" />
                          <span className="activity-card-info-link">Directions</span>
                        </div>
                        <div className="activity-card-info-item">
                          <PiStar size={16} color="#F4B93E" />
                          <span className="activity-card-info-rating">
                            {activity.rating ? activity.rating : "4.5 (N/A)"}
                          </span>
                        </div>
                        <div className="activity-card-info-item">
                          <PiCalendarBlank size={16} color="#344054" />
                          <span className="activity-card-info-duration">
                            {activity.duration ? activity.duration : "1 Hour"}
                          </span>
                        </div>
                      </div>
                      <div className="activity-card-included-row">
                        <span className="activity-card-included-label">What's Included:</span>
                        <span className="activity-card-included-item">
                          {activity.taxonomySlug ? activity.taxonomySlug.replace(/-/g, ' ') : "See details"}
                        </span>
                        <span className="activity-card-included-link">See more</span>
                      </div>
                      <div className="activity-card-tabs">
                        <div className="activity-card-tab">Activity details</div>
                        <div className="activity-card-tab">Price details</div>
                      </div>
                    </div>
                    <div
                      className="activity-card-side"
                      onClick={() => removeActivity(idx)}
                    >
                      <div className="activity-card-side-icon">
                        <PiTrash size={24} color="#9E0A05" title="Remove from cart" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default Mainbody;