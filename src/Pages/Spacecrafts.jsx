import React, {useContext} from 'react'
import { useLoaderData, Link } from 'react-router-dom'
import SpaceTravelApi from '../services/SpaceTravelApi'
import SpacecraftCard from '../components/SpacecraftCard';
// import { useEffect, useState } from 'react'

export default function Spacecrafts() {
  const spacecrafts = useLoaderData(); //data from spacecraftLoader is used to generate cards for each spacecraft

  return (
    <section>
      <Link to="create-ship">Create one here!</Link>
      {spacecrafts.map((sc) => (
        <SpacecraftCard
          key={sc.id}
          id={sc.id}
          name={sc.name}
          capacity={sc.capacity}
        />
      ))}
    </section>
  );
}



//grabs the spacecrafts from the api
export const spaceCraftLoader = async () => {
 const res = await SpaceTravelApi.getSpacecrafts();
 return res.data
}