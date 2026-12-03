import React from "react";
import CarteBoisson from "./CarteBoisson";
// classe flèchée
const ListeMeilleursVentes = () => {
  const boissons = [
    {
      id: 1,
      nom: "Caramel Macchiato",
      description:
        "-------------------------------------------------------------",
      imgsrc: "caramel_macchiato.jpg",
    },

    {
      id: 2,
      nom: "Espresso Hot Shot",
      description:
        "-------------------------------------------------------------",
      imgsrc: "espresso_court.jpg",
    },
    {
      id: 3,
      nom: "Matcha Cold Drink",
      description:
        "-------------------------------------------------------------",
      imgsrc: "matcha.jpg",
    },
  ];
  return (
    <div className="container mt-4">
      <div className="row g-4">
        {boissons.map((boisson) => (
          <div className="col-12 col-md-4" key={boisson.id}>
            <CarteBoisson
              nom={boisson.nom}
              description={boisson.description}
              imgsrc={boisson.imgsrc}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListeMeilleursVentes;
