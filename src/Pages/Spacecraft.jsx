import React from 'react'
import { useParams, useLoaderData, Link, useNavigate } from 'react-router-dom'
import SpaceTravelApi from '../services/SpaceTravelApi'




export default function Spacecraft() {
    const { id } = useParams()

    const shipInfo = useLoaderData();
    console.log(shipInfo)
  return (
    <article>
        <h2>{shipInfo.name.toUpperCase()}</h2>
        <p>{shipInfo.description}</p>
        <p>Seats {shipInfo.capacity}</p>
        <Link to= '/spacecrafts'>Previous Page</Link>
    </article>
  )
}



export const detailLoader = async ({params}) => {

 const {id} = params
 const res = await SpaceTravelApi.getSpacecraftById({id});

 console.log(res.data)

 return res.data
}