import React, { useState } from 'react'

export default function Contact() {

  const [nom, setNom] = useState("")
  const [message, setMessage] = useState("")
  const [envoye, setEnvoye] = useState(false)

  const envoyerMessage = (e) => {
    e.preventDefault() // pour ne pas recharger la page
    if (nom === "" || message === "") {
      alert("S'il te plaît, remplis ton nom et ton message !")
      return
    }
    setEnvoye(true)
  }

  return (
    <div className="container mt-5 mb-5">
      <h1 className="text-center">Contactez-Nous ☕</h1>
      <p className="text-center text-muted">Une question ? Une réservation ? Écris-nous, on te répond vite !</p>

      <div className="row g-4 mt-4">

        {/* 1. NOS INFOS */}
        <div className="col-12 col-md-5">
          <div className="card p-4 h-100 shadow-sm">
            <h3>Nos Coordonnées</h3>
            <hr />

            <p>📍 <strong>Adresse :</strong><br />
              Avenue Habib Bourguiba, Sousse, Tunisie</p>

            <p>📞 <strong>Téléphone :</strong><br />
              +216 73 000 000</p>

            <p>📧 <strong>Email :</strong><br />
              contact@moncafe.tn</p>

            <p>🕐 <strong>Horaires :</strong><br />
              Lundi - Samedi : 7h00 - 23h00<br />
              Dimanche : 8h00 - 23h00</p>

            <p>📱 <strong>Suivez-nous :</strong><br />
              Instagram : @moncafe.tn <br />
              Facebook : Mon Café</p>
          </div>
        </div>

        {/* 2. FORMULAIRE */}
        <div className="col-12 col-md-7">
          <div className="card p-4 shadow-sm">
            <h3>Envoie-nous un message</h3>

            {envoye ? (
              <div className="alert alert-success mt-3">
                Merci {nom} ! ❤️ Ton message a bien été envoyé, on te répond très vite !
              </div>
            ) : (
              <form onSubmit={envoyerMessage} className="mt-3">

                <label>Ton Nom :</label>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Ex : Salmin"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                />

                <label>Ton Email :</label>
                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Ex : salmin@gmail.com"
                />

                <label>Sujet :</label>
                <select className="form-control mb-3">
                  <option>Question</option>
                  <option>Réservation</option>
                  <option>Réclamation</option>
                  <option>Autre</option>
                </select>

                <label>Ton Message :</label>
                <textarea
                  className="form-control mb-3"
                  rows="4"
                  placeholder="Écris ton message ici..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>

                <button className="btn btn-dark w-100">Envoyer le message</button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}