import React from "react";
import Details from "./Details";

const CarteBoisson = (props) => {
  return (
    <section className="card h-100 shadow-sm">
      <img src={props.imgsrc} class="card-img-top" alt={props.nom} style={{ height: '250px', objectFit: 'cover', width: '100%' }}  />
      <div class="card-body">
        <h4 class="card-title">{props.nom}</h4>
        <Details description={props.description} prix={props.prix}/>
        
         
      </div>
    </section>
  );
};

export default CarteBoisson;
