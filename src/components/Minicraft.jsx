import React from 'react'

export default function Minicraft({info}) {
  
  const {name, id, capacity} = info
  
  return (
    <div className="minicraft">
      <p>{name.toUpperCase().substring(0,7)}</p>
      <p>Capacity:</p>
      <p>{capacity}</p>
    </div>
  )
}

