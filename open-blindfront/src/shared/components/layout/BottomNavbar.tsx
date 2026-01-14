import { NavLink } from "react-router-dom";
import { FaHome, FaMapMarkedAlt, FaMapMarkerAlt } from "react-icons/fa";
import { MdEmergency } from "react-icons/md";

export default function BottomNavbar() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" aria-label="Inicio">
        <FaHome />
      </NavLink>

      <NavLink to="/navigation" aria-label="Guía">
        <FaMapMarkedAlt />
      </NavLink>

      <NavLink to="/localization" aria-label="Ubicación">
        <FaMapMarkerAlt />
      </NavLink>

      <NavLink to="/emergency-contacts" aria-label="Emergencia">
        <MdEmergency />
      </NavLink>
    </nav>
  );
}
