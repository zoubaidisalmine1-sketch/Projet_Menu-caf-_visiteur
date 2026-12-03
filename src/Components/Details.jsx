import React from 'react'
/* useState fct pour modifier les données du composant */
import { useState } from "react";

const Details = (props) => {
const [DetailsVisibles, setDetailsVisibles]=useState(false)
// fct pour basculer l'etat de True vers False
const basculerEtat = () => {
    setDetailsVisibles(!DetailsVisibles)
}
  return (
    <div className="card" onClick={basculerEtat}>
      <button>
        {DetailsVisibles ? "cacher détails" : "afficher détails"}
      </button>
      {DetailsVisibles && (
        <div className="details">
          <p> {props.description}</p>
          <p>Prix : {props.prix} DT</p>
          
        </div>
      )}
    </div>
  )
}

export default Details
