import { Outlet } from "react-router-dom";
import Header from "./shared/components/layout/Header";
import BottomNavbar from "./shared/components/layout/BottomNavbar";
import "./App.css";

export default function App() {
  return (
    <div className="app-wrapper">
      <div className="phone-frame">
        <Header />

        <main className="app-main">
          <Outlet />
        </main>

        <BottomNavbar />
      </div>
    </div>
  );
}
