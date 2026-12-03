import React, { useState } from "react";
import CarteBoisson from "./CarteBoisson";
// classe flèchée
const ListeCafe = () => {
  const boissons = [
    {
      id: 1,
      nom: "Pink Spring Milkshake",
      description:
        "-------------------------------------------------------------",
      imgsrc: "rose_milkshake.jpg",
      prix:"28",
      categorie: "cold",
    },
    {
      id: 2,
      nom: "Tiramisu Velvet Cold Brew",
      description:
        "-------------------------------------------------------------",
      imgsrc: "tiramisu_coffee.jpg",
      prix:"25",
      categorie: "cold",
    },
    {
      id: 3,
      nom: "Natural Matcha Cold Drink",
      description:
        "-------------------------------------------------------------",
      imgsrc: "matcha.jpg",
      prix:"23",
      categorie: "cold",
    },
    {
      id: 4,
      nom: "Espresso Shot",
      description:
        "-------------------------------------------------------------",
      imgsrc: "espresso_court.jpg",
      prix:"9.800",
      categorie: "hot",
    },
    {
      id: 5,
      nom: "Hot Black Coffee",
      description:
        "-------------------------------------------------------------",
      imgsrc: "coffee.jpg",
      prix:"4.200",
      categorie: "hot",
    },
    {
      id: 6,
      nom: "Iced Coffee ",
      description:
        "-------------------------------------------------------------",
      imgsrc: "iced_coffee.jpg",
      prix:"19.9",
      categorie: "cold",
    },
    {
      id: 7,
      nom: "Pumpkin Hot Latte",
      description:
        "-------------------------------------------------------------",
      imgsrc: "pumpkin_latte.jpg",
      prix:"22.5",
      categorie: "hot",
    },
    {
      id: 8,
      nom: "Caramel Macchiato",
      description:
        "-------------------------------------------------------------",
      imgsrc: "caramel_macchiato.jpg",
      prix:"24.800",
      categorie: "hot",
    },
    {
      id: 9,
      nom: "Mango Cold   Drink",
      description:
        "-------------------------------------------------------------",
      imgsrc: "mango.jpg",
      prix:"18.900",
      categorie: "cold",
    },
  ];
  let boissonsFiltrees = boissons;

  // 1. Le filtre, au début c'est "tout"
  const [filtre, setFiltre] = useState("tout");

  // 2. On filtre DIRECTEMENT sur la liste déjà créée
  if (filtre === "hot") {
    boissonsFiltrees = boissons.filter(
      (boisson) => boisson.categorie === "hot",
    );
  }

  if (filtre === "cold") {
    boissonsFiltrees = boissons.filter(
      (boisson) => boisson.categorie === "cold",
    );
  }
  

  return (
    <div className="container mt-4">
      {/* BOUTONS FILTRE */}
      <div className="text-center mb-4">
        {/* BOUTON TOUT */}
        <button className="btn btn-dark mx-1" onClick={() => setFiltre("tout")}>
          Tout Voir
        </button>

        {/* BOUTON HOT */}
        <button className="btn btn-dark mx-1" onClick={() => setFiltre("hot")}>
          🔥 Hot Drinks
        </button>

        {/* BOUTON COLD */}
        <button className="btn btn-dark mx-1" onClick={() => setFiltre("cold")}>
          🧊 Cold Drinks
        </button>
      </div>

      {/* TA MÊME BOUCLE, MAIS SUR LA LISTE FILTRÉE */}
      <div className="row g-4">
        {boissonsFiltrees.map((boisson) => (
          <div className="col-12 col-md-4" key={boisson.id}>
            <CarteBoisson
              nom={boisson.nom}
              description={boisson.description}
              imgsrc={boisson.imgsrc}
              prix={boisson.prix}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListeCafe;
