import React, {useState} from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";


//New Way: Navbar is stored in here. this layout will be the second element shown inside the body when the DOM loads. This will be passed as a prop to the parent route component (found in app component) so that all the routes can be connected. When a user is on any of those routes, they will show up in the main element thanks to the Outlet component allowing those routes to be shown
export default function MainLayout() {

  const location = useLocation();

  const [load, setLoad] = useState(true)
  const toggle = () => setLoad(load => !load);

  return (
    <div className="main-layout">
      <header id='main-header'>
        <h1>Space Travel</h1>
        <p>Exploring the Solar System... and beyond!</p>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="spacecrafts">Spacecrafts</NavLink>

          <NavLink to="cat">cat</NavLink>
          <NavLink to='planets'> Planets </NavLink>
          
        </nav>
      </header>
      <main>
          <Outlet />
      </main>
    </div>
  );
}
