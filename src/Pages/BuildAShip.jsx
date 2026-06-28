import React from 'react'
import { Form, useNavigate, Link, useActionData, redirect } from 'react-router-dom'
import SpaceTravelApi from '../services/SpaceTravelApi';

function BuildAShip() {
  const data = useActionData(); // can be used for error handling
  const nav = useNavigate()
  
  return (
    <div className="ship-form">
      <h3>Create Ship</h3>
      <p>Need a ship, we'll make one! Tell us more about it below.</p>
      <Form method='post' action='/spacecrafts/create-ship'>
        <label htmlFor='ship-name'><span>Name</span></label>
          <input type="text" id='ship-name' name="name" required placeholder='Name' />
        
        <label htmlFor='ship-capacity'><span>Capacity:</span></label>          
          <input id='ship-capacity' type="number" name="capacity" required min={0}/>
        
        <label htmlFor='ship-description'><span>Description:</span></label>          
          <textarea name="description" id='ship-description' required placeholder='Decribe the ship'></textarea>
        
        <button>Submit</button>
        {data && data.error && <p>{data.error}</p>}
      </Form>

      <p id='exit-form' onClick={() => nav(-1)}>Go back to previous page</p>
    </div>
  )
}

export default BuildAShip


//action function (asynchronous)
export const contactAction = async ({request}) => {

  //data submitted is passed into the request object
  console.log(request)
  const data = await request.formData();//gets the submission data from request object

  const submission = {
    name: data.get('name'), 
    capacity: Number(data.get('capacity')), 
    description: data.get('description')
  }

  

  //send post request to some external api
  console.log(submission)
  const res = await SpaceTravelApi.buildSpacecraft(submission)
  

  //redirect user back spacecrafts page
  return redirect('/spacecrafts')
}