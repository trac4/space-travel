import React from "react";
import {  Outlet,  } from "react-router-dom";


//New Way: Navbar is stored in here. this layout will be the second element shown inside the body when the DOM loads. This will be passed as a prop to the parent route component (found in app component) so that all the routes can be connected. When a user is on any of those routes, they will show up in the main element thanks to the Outlet component allowing those routes to be shown
export default function SpacecraftLayout() {

  return (
    <>
    <Outlet/>
    </>
  );
}