HEAD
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
=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
33e15bc (Premier commit - Projet Mon Café)
