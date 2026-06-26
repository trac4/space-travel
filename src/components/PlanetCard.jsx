import React, {useEffect, useState} from 'react'
import SpaceTravelApi from '../services/SpaceTravelApi';
import Minicraft from './Minicraft'; //serves to show mini cards in here

export default function PlanetCard({planet}) {
const {
        name,
        id,
        currentPopulation: pop,
        pictureUrl: pic,
        } = planet;
        
    const [ships, setShips] = useState(null)
    useEffect(() => {
        async function getShips() {
            const res = await SpaceTravelApi.getSpacecrafts();
            console.log(res);
            setShips(res.data)
        }

        getShips()

    }, [])

    console.log(ships)

    const shown = ships?.filter(ship => ship.currentLocation === id)
    .map(ship => <Minicraft info = {ship} key={ship.id}/>)
  
    

    return (
    <div className='planet-card'>
        <div className='planet-info'>
            <img className='planet-pic' src={pic} alt={name}/>
            <p>{name.toUpperCase()} (current pop: {pop})</p>
        </div>

        <div className='ships-at-planet'>
            {/* {ships?.map(ship => 
                <p>{ship.name}</p>
            )} */}

            {shown? shown : 'loading'}
        </div>
    </div>
  )
}
