import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import About from "./pages/About";
import Admin from "./pages/Admin";
import AgentProfile from "./pages/AgentProfile";
import Agents from "./pages/Agents";
import Contact from "./pages/Contact";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import Login from "./pages/Login";
import PropertyMapSearch from "./pages/PropertyMapSearch";
import PropertyDetails from "./pages/PropertyDetails";
import PropertyListings from "./pages/PropertyListings";
import Register from "./pages/Register";
import ScheduleVisit from "./pages/ScheduleVisit";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="properties" element={<PropertyListings />} />
        <Route path="properties/:id" element={<PropertyDetails />} />
        <Route path="map-search" element={<PropertyMapSearch />} />
        <Route path="schedule-visit" element={<ScheduleVisit />} />
        <Route path="agents" element={<Agents />} />
        <Route path="agents/:id" element={<AgentProfile />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
