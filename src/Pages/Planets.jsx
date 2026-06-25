import React from 'react'
import { useLoaderData } from 'react-router-dom'
import SpaceTravelApi from '../services/SpaceTravelApi'
import PlanetCard from '../components/PlanetCard';

function Planets() {
  
    const planets = useLoaderData();
    return (
    
    <div>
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
  )
}

export default Planets

export const planetLoader =  async () => {
 const res = await SpaceTravelApi.getPlanets();
 
 console.log(res.data)
 
 return (res.data)
}