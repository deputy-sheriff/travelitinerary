import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar/Navbar';
import MainBody from './Body/Mainbody';
import Withside from './Body/withside';
import './output.css';
import HotelSearch from './Body/Hotelsearch';
import FlightSearch from './Body/Flightsearch';
import ActivitiesSearch from './Body/Activitiessearch';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route element={<Withside />}>
            <Route index element={<MainBody />} />
            <Route path="/hotel-search" element={<HotelSearch />} />
            <Route path="/flight-search" element={<FlightSearch />} />
            <Route path="/activities-search" element={<ActivitiesSearch />} />
            {/* Add more routes here if needed */}
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
