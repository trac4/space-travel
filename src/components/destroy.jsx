import SpaceTravelApi from "../services/SpaceTravelApi";
import React, { useState, useContext } from "react";
import { redirect } from "react-router-dom";

//button to destroy a ship based off of the id it gets
export default function destroy({ id }) {
  async function demolish() {
    try {
      const res = await SpaceTravelApi.destroySpacecraftById({ id });
      console.log(res);
    } finally {
      window.location.reload();
    }
  }

  return <button onClick={demolish}>Destroy</button>;
}
