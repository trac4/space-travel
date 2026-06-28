import React from 'react'
import { useParams, useLoaderData, Link, useNavigate } from 'react-router-dom'
import SpaceTravelApi from '../services/SpaceTravelApi'

/* page for the details of each ship */

export default function Spacecraft() {
    const { id } = useParams() //id of ship grabbed from the detail loader for dynamic routing

    const shipInfo = useLoaderData(); // ship info grabbed from the api
    console.log(shipInfo)

    //feature to show user which planet a ship is at based on planet id (aka the value of the currentLocation property)
    let planet;
    switch (shipInfo.currentLocation) {
      case 0:
        planet = 'Mercury';
        break;
      case 1:
        planet = 'Venus';
        break;
      case 2:
        planet = 'Earth';
        break;
      case 3:
        planet = 'Mars';
        break;
      case 4:
        planet = 'Jupiter';
        break;
      case 5:
        planet = 'Saturn';
        break;
      case 6:
        planet = 'Uranus';
        break;
      case 7:
        planet = 'Neptune';
        break;
    }

  return (
    <article>
        <h2>{shipInfo.name.toUpperCase()}</h2>
        <p>{shipInfo.description}</p>
        <p>Seats {shipInfo.capacity}</p>
        <p>Currently at: {planet}</p>
        <Link to= '/spacecrafts'>Previous Page</Link>
    </article>
  )
}


//loader that grabs id plus ship data based on the id given to the api
export const detailLoader = async ({params}) => {

 const {id} = params
 const res = await SpaceTravelApi.getSpacecraftById({id});

 console.log(res.data)

 return res.data
}