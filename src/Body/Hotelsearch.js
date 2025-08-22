import React, { useState, useEffect } from 'react';
import { PiMapPin, PiStar, PiBedFill, PiSwimmingPool, PiWine, PiCalendarBlank } from "react-icons/pi";
import './Mainbody.css';

const HotelSearch = ({ onAddToCart }) => {
  const [searchParams, setSearchParams] = useState({
    dest_id: '-2092174',
    search_type: 'CITY',
    arrival_date: '2025-08-22',
    departure_date: '2025-09-07',
    adults: 1,
    children_age: '0,17',
    room_qty: 1,
    page_number: 1,
    languagecode: 'en-us',
    currency_code: 'AED'
  });
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Function to handle API call
  const searchHotels = async () => {
    setLoading(true);
    setError(null);
    setSearchPerformed(true);
    
    try {
      // Construct URL with query parameters
      const baseUrl = 'https://booking-com15.p.rapidapi.com/api/v1/hotels/searchHotels';
      const params = new URLSearchParams({
        dest_id: searchParams.dest_id,
        search_type: searchParams.search_type,
        arrival_date: searchParams.arrival_date,
        departure_date: searchParams.departure_date,
        adults: searchParams.adults,
        children_age: searchParams.children_age,
        room_qty: searchParams.room_qty,
        page_number: searchParams.page_number,
        units: 'metric',
        temperature_unit: 'c',
        languagecode: searchParams.languagecode,
        currency_code: searchParams.currency_code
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
      
      if (data && data.data && data.data.hotels) {
        setHotels(data.data.hotels);
      } else {
        setHotels([]);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching hotels:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    searchHotels();
  };

const handleAddToCartClick = (hotel) => {
  const hotels = getStoredItems('travel_hotels');
  hotels.push(hotel.property); // <-- Only push hotel.property!
  localStorage.setItem('travel_hotels', JSON.stringify(hotels));
};

function getStoredItems(keys) {
  try {
    const data = localStorage.getItem(keys);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

  // Format currency
  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Hotel Search</h1>
        
        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination ID</label>
              <input
                type="text"
                name="dest_id"
                value={searchParams.dest_id}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="Destination ID"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
              <input
                type="date"
                name="arrival_date"
                value={searchParams.arrival_date}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
              <input
                type="date"
                name="departure_date"
                value={searchParams.departure_date}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Adults</label>
              <input
                type="number"
                name="adults"
                value={searchParams.adults}
                onChange={handleInputChange}
                min="1"
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rooms</label>
              <input
                type="number"
                name="room_qty"
                value={searchParams.room_qty}
                onChange={handleInputChange}
                min="1"
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select
                name="currency_code"
                value={searchParams.currency_code}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="AED">AED</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
              <select
                name="languagecode"
                value={searchParams.languagecode}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="en-us">English</option>
                <option value="es-es">Spanish</option>
                <option value="fr-fr">French</option>
                <option value="de-de">German</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                disabled={loading}
              >
                {loading ? 'Searching...' : 'Search Hotels'}
              </button>
            </div>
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
            
            {!loading && !error && hotels.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No hotels found. Try different search parameters.</p>
              </div>
            )}
            
            {!loading && !error && hotels.length > 0 && (
              <div className="hotels-list">
                {hotels.map((hotel, idx) => {
                  const prop = hotel.property;
                  return (
                    <div key={idx} className="hotel-card">
                      <img
                        className="hotel-card-image"
                        src={prop.photoUrls && prop.photoUrls.length > 0 ? prop.photoUrls[0] : "https://placehold.co/232x224"}
                        alt={prop.name}
                      />
                      <div className="hotel-card-details">
                        <div className="hotel-card-name">{prop.name}</div>
                        <div className="hotel-card-address">{prop.address || prop.city || "No address available"}</div>
                        <div className="hotel-card-price-row">
                          
                          <span className="hotel-card-price-value">
                            {prop.priceBreakdown?.grossPrice?.value
                              ? formatCurrency(prop.priceBreakdown.grossPrice.value, prop.priceBreakdown.grossPrice.currency || searchParams.currency_code)
                              : "N/A"}
                          </span>
                        </div>
                        <div className="hotel-card-price-info">
                          <div className="hotel-card-total-price">
                            {prop.priceBreakdown?.grossPrice?.value
                              ? `Total Price: ${formatCurrency(prop.priceBreakdown.grossPrice.value, prop.priceBreakdown.grossPrice.currency || searchParams.currency_code)}`
                              : "Total Price: N/A"}
                          </div>
                          
                        </div>
                        <div className="hotel-card-info-row">
                          <div className="hotel-card-info-item">
                            <PiMapPin size={16} color="#0E1535" />
                            <span className="hotel-card-info-link">Show in map</span>
                          </div>
                          {prop.reviewScore && (
                            <div className="hotel-card-info-item">
                              <PiStar size={16} color="#FFC107" />
                              <span className="hotel-card-info-rating">{prop.reviewScore} ({prop.reviewCount || "0"})</span>
                            </div>
                          )}
                          <div className="hotel-card-info-item">
                            <PiBedFill size={16} color="#0E1535" />
                            <span className="hotel-card-info-room">{prop.roomType || "Room"}</span>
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
                                Check In: {searchParams.arrival_date}
                              </span>
                            </div>
                            <div className="hotel-card-facility">
                              <PiCalendarBlank size={16} color="#0E1535" />
                              <span className="hotel-card-facility-text">
                                Check Out: {searchParams.departure_date}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="hotel-card-tabs">
                          <div className="hotel-card-tab">Hotel details</div>
                          <div className="hotel-card-tab">Price details</div>
                        </div>
                        <button
                          className="hotel-card-add-cart"
                          onClick={() => handleAddToCartClick(hotel)}
                        >
                          Add to cart
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HotelSearch;