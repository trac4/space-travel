import React from 'react'
import { Link } from 'react-router-dom'
import Destroy from './destroy'

function SpacecraftCard({id, name, capacity}) {
  return (
    <div className='spacecraft-card'>
      <div className='spacecraft-card-title'><h2>{name.toUpperCase()}</h2></div>
      
      <p>Capacity: {capacity}</p>
      <Link to={id}> About ship </Link>
      <Destroy id = {id}></Destroy>
    </div>
  )
}

export default SpacecraftCard