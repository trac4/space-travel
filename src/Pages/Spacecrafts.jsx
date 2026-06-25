import React, {useContext} from 'react'
import { useLoaderData, Link } from 'react-router-dom'
import SpaceTravelApi from '../services/SpaceTravelApi'
import SpacecraftCard from '../components/SpacecraftCard';
// import { useEffect, useState } from 'react'

function Spacecrafts() {

  const spacecrafts = useLoaderData();
  console.log(spacecrafts)

  

 
   return (
    
    <section>
      <Link to = 'create-ship'>Create one here!</Link>
        {spacecrafts.map(sc =>
            <SpacecraftCard key = {sc.id} id = {sc.id} 
            name = {sc.name} capacity = {sc.capacity} />
) }
    </section>
  )
}

export default Spacecrafts


export const spaceCraftLoader = async () => {
 const res = await SpaceTravelApi.getSpacecrafts();

 console.log(res.data)

 return res.data
}