import React from 'react'

export default function statistiques() {

  const boissons = [
    { id: 1, nom: "Pink Spring Milkshake", prix: 28, categorie: "cold" },
    { id: 2, nom: "Tiramisu Velvet Cold Brew", prix: 25, categorie: "cold" },
    { id: 3, nom: "Matcha Cold Drink", prix: 23, categorie: "cold" },
    { id: 4, nom: "Espresso Shot", prix: 9.800, categorie: "hot" },
    { id: 5, nom: "Hot Black Coffee", prix: 4.200, categorie: "hot" },
    { id: 6, nom: "Honey Iced Coffee", prix: 19.9, categorie: "cold" },
    { id: 7, nom: "Pumpkin Spice Latte", prix: 22.5, categorie: "hot" },
    { id: 8, nom: "Caramel Macchiato", prix: 24.800, categorie: "hot" },
    { id: 9, nom: "Mango Cold Drink", prix: 18.900, categorie: "cold" },
  ];

  // --- CALCULS ---
  const total = boissons.length;

  const hot = boissons.filter((b) => b.categorie === "hot");
  const cold = boissons.filter((b) => b.categorie === "cold");

  // Somme des prix
  let somme = 0;
  boissons.forEach((b) => {
    somme = somme + Number(b.prix);
  });
  const moyenne = (somme / total).toFixed(2);

  // Plus chère / Moins chère
  let plusChere = boissons[0];
  let moinsChere = boissons[0];

  boissons.forEach((b) => {
    if (Number(b.prix) > Number(plusChere.prix)) {
      plusChere = b;
    }
    if (Number(b.prix) < Number(moinsChere.prix)) {
      moinsChere = b;
    }
  });

  return (
    <div
      className="py-5"
      style={{
        minHeight: "100vh",
        backgroundColor: "#ede2ce",
        backgroundImage: `
          radial-gradient(ellipse at top left, #faf3e4, transparent 65%),
          radial-gradient(rgba(105, 76, 45, 0.08) 0.6px, transparent 0.6px)
        `,
        backgroundSize: "100% 100%, 4px 4px",
        color: "#49382c",
      }}
    >
      <div className="container my-3">
        {/* En-tête */}
        <div className="text-center mb-5">
          <p
            className="small fw-semibold mb-2"
            style={{ letterSpacing: "3px", color: "#76543b" }}
          >
            UN REGARD SUR NOTRE CARTE
          </p>

          <h1
            className="display-5 mb-3"
            style={{
              fontFamily: "Georgia, serif",
              color: "#49382c",
            }}
          >
            Les chiffres ont du goût.
          </h1>

          <p className="mb-0" style={{ color: "#6d604e" }}>
            Tout sur notre menu, en chiffres !
          </p>

          <div
            className="mx-auto mt-4"
            style={{
              width: "65px",
              height: "3px",
              backgroundColor: "#a17c55",
              borderRadius: "3px",
            }}
          />
        </div>

        {/* Indicateurs */}
        <div className="row g-4">
          {[
            {
              label: "Boissons au total",
              value: total,
              description: "Une carte pour toutes les envies",
            },
            {
              label: "Boissons chaudes",
              value: hot.length,
              description: "Une pause pleine de douceur",
            },
            {
              label: "Boissons froides",
              value: cold.length,
              description: "Une touche de fraîcheur",
            },
            {
              label: "Prix moyen",
              value: `${moyenne} DT`,
              description: "Le plaisir à prix doux",
            },
          ].map((stat) => (
            <div className="col-12 col-sm-6 col-lg-3" key={stat.label}>
              <div
                className="card h-100 rounded-4"
                style={{
                  backgroundColor: "#fff8e9",
                  border: "1px solid #d9c9af",
                  boxShadow: "0 4px 12px rgba(92, 65, 35, 0.05)",
                }}
              >
                <div className="card-body p-4">
                  <p
                    className="fw-medium mb-3"
                    style={{ color: "#6d604e" }}
                  >
                    {stat.label}
                  </p>

                  <h2
                    className="mb-3"
                    style={{
                      fontFamily: "Georgia, serif",
                      fontSize: "2.5rem",
                      color: "#634832",
                    }}
                  >
                    {stat.value}
                  </h2>

                  <p className="small mb-0" style={{ color: "#74644f" }}>
                    {stat.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Boissons remarquables */}
        <div className="row g-4 mt-1">
          <div className="col-12 col-md-6">
            <div
              className="card h-100 rounded-4"
              style={{
                backgroundColor: "#67482f",
                border: "1px solid #67482f",
                color: "#fff7e9",
              }}
            >
              <div className="card-body p-4 p-lg-5">
                <p
                  className="small fw-semibold mb-3"
                  style={{ letterSpacing: "2px", color: "#f0dfc3" }}
                >
                  LA PLUS GOURMANDE
                </p>

                <h2
                  className="h3 mb-3"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {plusChere.nom}
                </h2>

                <p className="mb-4" style={{ color: "#f0dfc3" }}>
                  Le petit plaisir qui voit grand.
                </p>

                <div
                  className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3"
                  style={{ borderTop: "1px solid #a17c55" }}
                >
                  <span className="small">La plus chère</span>
                  <span className="fs-4 fw-semibold">
                    {Number(plusChere.prix).toFixed(2)} DT
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div
              className="card h-100 rounded-4"
              style={{
                backgroundColor: "#e8d6b7",
                border: "1px solid #d3bd98",
                color: "#53402d",
              }}
            >
              <div className="card-body p-4 p-lg-5">
                <p
                  className="small fw-semibold mb-3"
                  style={{ letterSpacing: "2px", color: "#6e593b" }}
                >
                  LE PETIT PRIX
                </p>

                <h2
                  className="h3 mb-3"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {moinsChere.nom}
                </h2>

                <p className="mb-4" style={{ color: "#6e593b" }}>
                  L’essentiel, tout simplement.
                </p>

                <div
                  className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3"
                  style={{ borderTop: "1px solid #c5ae88" }}
                >
                  <span className="small">La moins chère</span>
                  <span className="fs-4 fw-semibold">
                    {Number(moinsChere.prix).toFixed(2)} DT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center small mt-5 mb-0" style={{ color: "#6d604e" }}>
          Fait avec soin. Servi avec le sourire.
        </p>
      </div>
    </div>
  )
}