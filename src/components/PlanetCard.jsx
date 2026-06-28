import React, {useEffect, useState, useContext} from 'react'
import SpaceTravelApi from '../services/SpaceTravelApi';
import Minicraft from './Minicraft'; //serves to show mini cards in here
import pingContext from '../Context/pingContext';

export default function PlanetCard({planet}) {
    //info grabbed from the loader of Planets component that passed the following (destructured) as a prop: 
    const {
        name,
        id,
        currentPopulation: pop,
        pictureUrl: pic,
        } = planet;
    
    //useEffect to get ships from api when page is loaded
    const [ships, setShips] = useState(null)
    useEffect(() => {
        async function getShips() {
            const res = await SpaceTravelApi.getSpacecrafts();
            // console.log(res);
            setShips(res.data)
        }

        getShips()

    }, [])

    // console.log(ships)

    //for each planet's card, the list of ships is then filtered to remove ships not on that planet. The ones that are get their information shown as minicards (named Minicraft component)
    const shown = ships?.filter(ship => ship.currentLocation === id)
    .map(ship => <Minicraft info = {ship} key={ship.id}/>)
  
    const {pId} = useContext(pingContext); //function so that clicking on a picture dispatches its ID to the Planet component

    return (
    <div className='planet-card'>
        
        <div className='planet-info' onClick={() => pId(id)}>
            <img className='planet-pic' src={pic} alt={name}/>
            <p>{name.toUpperCase()} (current pop: {pop})</p>
        </div>

        <div className='ships-at-planet'>
            {shown? shown : 'loading'}
        </div>

    </div>
  )
}
