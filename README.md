# Projet_Menu-cafe_visiteur
Un simple projet React "Café" qui affiche la liste des boissons dans un café ainsi que leurs détails , le contact du café , et statistiques basiques
**** arborescence du projet ****
projet /
• public /
  • caramel_macchiato.jpg
  • coffee.jpg
  • coffee_shop.jpg
  • espresso_court.jpg
  • iced_coffee.jpg
  • mango.jpg
  • matcha.jpg
  • logo.png  # logo du café
  • favicon.svg
  • icons.svg

• src /
  • Components /
    • Navbar.jsx  # parent + Outlet
    • CarteBoisson.jsx  # carte d'une boisson
    • Details.jsx  # description + prix
    • ListeCafe.jsx  # liste café
    • ListeMeilleursVentes.jsx  # meilleures ventes
  • Pages /
    • Accueil.jsx  # route / index:true
    • Catalogue.jsx  # route /catalog
    • Contact.jsx  # route /contact
    • Statistiques.jsx  # route /stat
    • NotFound.jsx  # route * 404
  • App.jsx  # createBrowserRouter
  • App.css  # styles
  • index.css  # thème café
  • main.jsx  # createRoot

• .gitignore
• .oxlintrc.json
• index.html
• package.json
• package-lock.json
