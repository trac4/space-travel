import SpaceTravelApi from "../services/SpaceTravelApi";
import React, { useState, useContext } from "react";
import { redirect } from "react-router-dom";


export default function destroy({id}) {

    

  async function destroy() {
    try {
        const res = await SpaceTravelApi.destroySpacecraftById({id})
    console.log(res)
    } finally {
        window.location.reload()
    }
    
  }

    return (
    <button onClick={destroy} disabled= {id === 'prispax'}>destroy</button>
  )
}
