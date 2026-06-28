import React, {useContext} from 'react'
import pingContext from '../Context/pingContext'

export default function Minicraft({info}) {
  
  const {name, id, capacity} = info
  const {scId} = useContext(pingContext); //function so that clicking on it dispatches its ID to the Planet component


  return (
    <div className="minicraft" onClick={() => scId(id)}>
      <p>{name.toUpperCase().substring(0,7)}</p>
      <p>Capacity:</p>
      <p>{capacity}</p>
    </div>
  )
}

