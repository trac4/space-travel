import { Link } from "react-router-dom";

import React from 'react'

function NotFound() {
  return (
    <div id="e404">
        <h1>404</h1>
        <p>Page was either not found or deleted. Return <Link to='/'>home</Link></p>
    </div>
  )
}

export default NotFound