import React, { useState } from 'react';
import { PiMapPin, PiStar, PiCalendarBlank } from "react-icons/pi";
import './Mainbody.css';

const ActivitiesSearch = ({ onAddActivity }) => {
  const [searchQuery, setSearchQuery] = useState('new');
  const [languageCode, setLanguageCode] = useState('en-us');
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Function to handle API call
  const searchActivities = async () => {
    setLoading(true);
    setError(null);
    setSearchPerformed(true);

    try {
      const baseUrl = 'https://booking-com15.p.rapidapi.com/api/v1/attraction/searchLocation';
      const params = new URLSearchParams({
        query: searchQuery,
        languagecode: languageCode
      });

      const url = `${baseUrl}?${params}`;
      const options = {
        method: 'GET',
        headers: {
          'x-rapidapi-key': 'ea73ea5d81mshca578569d7b19a2p1f85bdjsn22a7fbcb1ff5',
          'x-rapidapi-host': 'booking-com15.p.rapidapi.com'
        }
      };

      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Use products array from response
      if (data && data.data && Array.isArray(data.data.products)) {
        setActivities(data.data.products);
      } else {
        setActivities([]);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching activities:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    searchActivities();
  };

 // For Activities
const handleAddActivity = (activity) => {
  const activities = getStoredItems('travel_activities');
  activities.push(activity);
  localStorage.setItem('travel_activities', JSON.stringify(activities));
};


function getStoredItems(keys) {
  try {
    const data = localStorage.getItem(keys);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Activity Search</h1>
        
        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-grow">
              <label className="block text-sm font-medium text-gray-700 mb-1">Search Activities</label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="Enter activity or location"
              />
            </div>
            
            <div className="w-full md:w-40">
              <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
              <select
                value={languageCode}
                onChange={(e) => setLanguageCode(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="en-us">English</option>
                <option value="es-es">Spanish</option>
                <option value="fr-fr">French</option>
                <option value="de-de">German</option>
              </select>
            </div>
            
            <button
              type="submit"
              className="w-full md:w-auto bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Search Activities'}
            </button>
          </form>
        </div>
        
        {/* Results Section */}
        {searchPerformed && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Search Results</h2>
            
            {loading && (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            )}
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-md mb-4">
                <p>Error: {error}</p>
                <p className="text-sm mt-2">Please check your API key and parameters.</p>
              </div>
            )}
            
            {!loading && !error && activities.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No activities found. Try a different search term.</p>
              </div>
            )}
            
            {!loading && !error && activities.length > 0 && (
              <div className="activities-list">
                {activities.map((activity, index) => (
                  <div key={index} className="activity-card">
                    <img
                      className="activity-card-image"
                      src={"https://placehold.co/232x246"}
                      alt={activity.title}
                    />
                    <div className="activity-card-details">
                      <div className="activity-card-name">{activity.title}</div>
                      <div className="activity-card-desc">
                        {activity.cityName}, {activity.countryCode.toUpperCase()}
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
                      <div className="activity-card-day-tag">Day 1</div>
                      <button
                        className="activity-card-add"
                        onClick={() => handleAddActivity(activity)}
                        type="button"
                      >
                        Add
                      </button>
                    </div>
                    <div className="activity-card-side">
                      <div className="activity-card-side-icon">
                        <div className="activity-card-side-icon-bg" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivitiesSearch;