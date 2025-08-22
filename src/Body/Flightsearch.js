import React, { useState } from 'react';
import { PiAirplaneTakeoff, PiAirplaneLanding, PiSuitcaseRolling, PiFilmSlate, PiForkKnife, PiUsb } from "react-icons/pi";
import './Mainbody.css';

const FlightSearch = ({ onAddFlight }) => {
  const [searchParams, setSearchParams] = useState({
    fromId: 'BOM.AIRPORT',
    toId: 'DEL.AIRPORT',
    departDate: '2025-08-21',
    returnDate: '2025-09-07',
    stops: '1',
    pageNo: '1',
    adults: '1',
    children: '0,17',
    sort: 'BEST',
    cabinClass: 'ECONOMY',
    currency_code: 'AED'
  });
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Function to handle API call
  const searchFlights = async () => {
    setLoading(true);
    setError(null);
    setSearchPerformed(true);
    
    try {
      // Construct URL with query parameters
      const baseUrl = 'https://booking-com15.p.rapidapi.com/api/v1/flights/searchFlights';
      const params = new URLSearchParams({
        fromId: searchParams.fromId,
        toId: searchParams.toId,
        departDate: searchParams.departDate,
        returnDate: searchParams.returnDate,
        stops: searchParams.stops,
        pageNo: searchParams.pageNo,
        adults: searchParams.adults,
        children: searchParams.children,
        sort: searchParams.sort,
        cabinClass: searchParams.cabinClass,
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
      
      if (data && data.data && data.data.flights) {
        setFlights(data.data.flights);
      } else {
        setFlights([]);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching flights:', err);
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
    searchFlights();
  };

  // Format currency
  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  // Format duration
  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  // For Flights
const handleAddFlight = (flight) => {
  const flights = getStoredItems('travel_flights');
  flights.push(flight);
  localStorage.setItem('travel_flights', JSON.stringify(flights));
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
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Flight Search</h1>
        
        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From (Airport Code)</label>
              <input
                type="text"
                name="fromId"
                value={searchParams.fromId}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="e.g., BOM.AIRPORT"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To (Airport Code)</label>
              <input
                type="text"
                name="toId"
                value={searchParams.toId}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
                placeholder="e.g., DEL.AIRPORT"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Departure Date</label>
              <input
                type="date"
                name="departDate"
                value={searchParams.departDate}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Return Date</label>
              <input
                type="date"
                name="returnDate"
                value={searchParams.returnDate}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Stops</label>
              <select
                name="stops"
                value={searchParams.stops}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="0">Non-stop</option>
                <option value="1">1 Stop</option>
                <option value="2">2+ Stops</option>
              </select>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Cabin Class</label>
              <select
                name="cabinClass"
                value={searchParams.cabinClass}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="ECONOMY">Economy</option>
                <option value="PREMIUM_ECONOMY">Premium Economy</option>
                <option value="BUSINESS">Business</option>
                <option value="FIRST">First Class</option>
              </select>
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
            
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                disabled={loading}
              >
                {loading ? 'Searching...' : 'Search Flights'}
              </button>
            </div>
          </form>
        </div>
        
        {/* Results Section */}
        {searchPerformed && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Flight Search Results</h2>
            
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
            
            {!loading && !error && flights.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No flights found. Try different search parameters.</p>
              </div>
            )}
            
            {!loading && !error && flights.length > 0 && (
              <div className="flights-list">
                {flights.map((flight, index) => {
                  const leg = flight.legs[0];
                  return (
                    <div key={index} className="flight-card">
                      <div className="flight-card-side">
                        <div className="flight-card-side-icon">
                          <div className="flight-card-side-icon-bg" />
                        </div>
                      </div>
                      <div className="flight-card-details">
                        <div className="flight-card-details-logo">
                          <img src={leg.carriers[0].logo || require('./Images/american_airlines_symbol.svg.png')} alt="Airline Logo" />
                        </div>
                        <div className="flight-card-details-info">
                          <div className="flight-card-details-airline">{leg.carriers[0].name}</div>
                          <div className="flight-card-details-row">
                            <div className="flight-card-details-code">{leg.flightNumber}</div>
                            <div className="flight-card-details-dot">
                              <div className="flight-card-details-dot-bg" />
                            </div>
                            <div className="flight-card-details-tag">
                              <div className="flight-card-details-tag-text">{searchParams.cabinClass.replace('_', ' ')}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flight-card-time flight-card-time-depart">
                        <div className="flight-card-time-main">{new Date(leg.departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                        <div className="flight-card-time-date">{new Date(leg.departure).toLocaleDateString([], { weekday: 'short', day: '2-digit', month: 'short' })}</div>
                      </div>
                      <div className="flight-card-time flight-card-time-arrive">
                        <div className="flight-card-time-main">{new Date(leg.arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                        <div className="flight-card-time-date">{new Date(leg.arrival).toLocaleDateString([], { weekday: 'short', day: '2-digit', month: 'short' })}</div>
                      </div>
                      <div className="flight-card-direct">{leg.stops === 0 ? 'Direct' : `${leg.stops} Stop(s)`}</div>
                      <div className="flight-card-code flight-card-code-from">{leg.departureAirport.code}</div>
                      <div className="flight-card-code flight-card-code-to">{leg.arrivalAirport.code}</div>
                      <div className="flight-card-progress-bg" />
                      <div className="flight-card-progress-fg" />
                      <div className="flight-card-duration">Duration: {formatDuration(leg.durationInMinutes)}</div>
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
                          {formatCurrency(flight.price.amount, searchParams.currency_code)}
                        </div>
                      </div>
                      <div className="flight-card-facilities-label">Facilities:</div>
                      <div className="flight-card-tabs">
                        <div className="flight-card-tab">Flight details</div>
                        <div className="flight-card-tab">Price details</div>
                      </div>
                      <button
                        className="flight-card-add"
                        onClick={() => onAddFlight && handleAddFlight(flight)}
                        type="button"
                      >
                        Add to cart
                      </button>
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
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightSearch;