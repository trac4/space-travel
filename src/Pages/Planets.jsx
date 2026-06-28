import React, {useEffect, useState} from 'react'
import { useLoaderData, } from 'react-router-dom'
import SpaceTravelApi from '../services/SpaceTravelApi'
import PlanetCard from '../components/PlanetCard';
import pingContext from '../Context/pingContext';


export default function Planets() {
    const planets = useLoaderData(); //grabs planet data from api so that planet cards can be loaded
    
    //establishing useContext for all rendered components so that the placing of one ship to a different planet works as intended (NAMES MUST MATCH THE ONES OF THE API QUERY)
    const [spacecraftId, setSpaceCraftId] = useState(null);
    const [targetPlanetId, setPlanetId] = useState(null);

    // console.log(spacecraftId, targetPlanetId);

    //update spacecraftid function
    const scId = (id) => setSpaceCraftId(prevScId => id);
    //update planetId function
    const pId = (id) => setPlanetId(prevPId => id);

    const [message, setMessage] = useState('') //displays on top of button once it is clicked, displays information regarding launch

    // only dispatch a ship to a planet if both of their IDs were found
    const dispatch = async () => {
      if (spacecraftId && (targetPlanetId !== null)) {
        setMessage("Starting dispatch, please wait...");
        try {
          const res = await SpaceTravelApi.sendSpacecraftToPlanet({
            spacecraftId,
            targetPlanetId,
          });
          //an error message received is posted on screen indicating the ship is on the planet the user wants it to dispatch to. otherwise the dispatch can be completed, and the page is refreshed.
          res.data ? setMessage(res.data.message) : window.location.reload();
        } finally {
          setPlanetId(null);
          setSpaceCraftId(null);
        }
      }
    };

    const launchable = Boolean(spacecraftId) && (targetPlanetId !== null)

    return (
        <pingContext.Provider value={{scId, pId}}>
        <div>

            <span style={{display: 'block'}}>{message}</span> 
            <button style={{margin: '15px 0'}} disabled = {!launchable} onClick={dispatch}>{!launchable? 'Click on an a ship icon and planet pic to send the ship there' : 'Dispatch ship'}</button>

            <div
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '30px'
            }}>
                <p>PLANETS</p>
                <p>SHIPS AT PLANET</p>
            </div>

            {planets.map(planet => 
                <PlanetCard key = {planet.id} planet = {planet}/>
            )}
        </div>
        </pingContext.Provider>
  )
}

//planet loader that grabs planet data from api
export const planetLoader =  async () => {
 const res = await SpaceTravelApi.getPlanets();
 
//  console.log(res.data)
 
 return (res.data)
}