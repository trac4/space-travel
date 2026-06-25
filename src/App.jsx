import styles from "./App.module.css";
import { createBrowserRouter,
  Route, 
  // Link, <-- NavLink used instead for dynamic styling purposes 
  NavLink, 
  createRoutesFromElements,
  RouterProvider} from "react-router-dom";
  import MainLayout from "./Layouts/MainLayout";
  import SpacecraftLayout from "./Layouts/SpacecraftLayout";
import Homepage from "./Pages/Homepage";
import NotFound from "./Pages/NotFound";


import Spacecrafts, {spaceCraftLoader} from "./Pages/Spacecrafts";
import Spacecraft, { detailLoader } from "./Pages/Spacecraft";

import Planets, { planetLoader } from "./Pages/planets";
import BuildAShip, {contactAction} from "./Pages/BuildAShip";




  const router = createBrowserRouter (
  createRoutesFromElements(
    <Route path="/" element = {<MainLayout/>}>
      <Route index element= {<Homepage/>}/>

      <Route path="spacecrafts" element = {<SpacecraftLayout/>}>
        <Route index element={<Spacecrafts/>} loader = {spaceCraftLoader}/>
        
        <Route path = ':id' element = {<Spacecraft/>} loader={detailLoader}/>


        <Route path="create-ship" element = {<BuildAShip/>} action={contactAction}/>
      </Route>


      <Route path="planets" element = {<Planets/>} loader={planetLoader}/>



    <Route path = '*' element = {<NotFound/>}/>
    </Route>
  ))

function App ()
{
  return (
    <RouterProvider router={router}/>
  );
}

export default App;
