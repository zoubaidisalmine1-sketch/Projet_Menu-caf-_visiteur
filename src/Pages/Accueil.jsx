import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import * as bootstrap from 'bootstrap';
import ListeCafe from "../Components/ListeCafe";
import ListeMeilleursVentes from "../Components/ListeMeilleursVentes";

const Accueil = () => {

  // --- DÉFILEMENT AUTOMATIQUE ---
  useEffect(() => {
    const monElement = document.getElementById('monCarrousel');
    if (monElement) {
      new bootstrap.Carousel(monElement, {
        interval: 4000,
        ride: 'carousel',
        pause: false
      });
    }
  }, []);

  return (
    <div>
      {/* ================= 1. CARROUSEL PLEIN ÉCRAN - HAUTEUR FIXE ================= */}
      <div
        id="monCarrousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="4000"
        style={{ height: "700px", overflow: "hidden", width: "100%" }}
      >

        {/* Petits points en bas */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#monCarrousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#monCarrousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#monCarrousel" data-bs-slide-to="2"></button>
        </div>

        {/* Les 3 images - TOUTES LA MÊME HAUTEUR */}
        <div className="carousel-inner" style={{ height: "700px" }}>

          <div className="carousel-item active" style={{ height: "700px" }}>
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
              className="d-block w-100 h-100"
              style={{ objectFit: "cover" }}
              alt="Café"
            />
            <div className="carousel-caption">
              <h1>Bienvenue chez Mon Café ☕</h1>
              <h2>Les meilleures boissons, faites avec amour</h2>
              <NavLink to="catalog" className="btn btn-light">Voir le Catalogue</NavLink>
            </div>
          </div>

          <div className="carousel-item" style={{ height: "700px" }}>
            <img
              src="https://images.unsplash.com/photo-1541167760496-1628856ab772"
              className="d-block w-100 h-100"
              style={{ objectFit: "cover" }}
              alt="Latte"
            />
            <div className="carousel-caption">
              <h1>Notre Latte Art</h1>
              <p>Un dessin dans chaque tasse</p>
            </div>
          </div>

          <div className="carousel-item" style={{ height: "700px" }}>
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24"
              className="d-block w-100 h-100"
              style={{ objectFit: "cover" }}
              alt="Café cosy"
            />
            <div className="carousel-caption">
              <h1>Un endroit cosy</h1>
              <p>Viens te détendre avec nous</p>
            </div>
          </div>

        </div>

        {/* Flèches < > */}
        <button className="carousel-control-prev" type="button" data-bs-target="#monCarrousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#monCarrousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
      <div>
        <h2 className="text-center">Nos Meilleures Ventes</h2>
        <ListeMeilleursVentes/>
      </div>

            {/* ================= À PROPOS AVEC PHOTO À CÔTÉ ================= */}
      <div className="container mt-5 mb-5 p-4 bg-light rounded">
        <div className="row align-items-center">

          {/* 1. COLONNE PHOTO - À GAUCHE */}
          <div className="col-12 col-md-6">
            <img
              src="us.jpg"
              alt="Notre café"
              className="img-fluid rounded"
              style={{ height: "300px", objectFit: "cover", width: "100%" }}
            />
          </div>

          {/* 2. COLONNE TEXTE - À DROITE */}
          <div className="col-12 col-md-6 text-center text-md-start mt-3 mt-md-0">
            <h2>💛 À Propos De Nous</h2>
            <p>
              Bienvenue chez Mon Café, un petit café chaleureux où chaque boisson est préparée avec amour.
              Venez déguster nos cafés, nos milkshakes et nos chocolats dans une ambiance cosy, avec vos amis ou en famille.
            </p>
            <p><b>Horaires :</b> Tous les jours de 8h à 22h</p>
            <Link to="/contact" className="btn btn-dark">Contacter Nous</Link>
          </div>

        </div>
      </div>
      
   
    </div>

    

      
  );
};

export default Accueil;