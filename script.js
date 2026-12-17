/**
 * =========================================================
 * LUXERA — SCRIPT
 * Boutique femme / commande par Web3Forms
 * =========================================================
 * Pour modifier la boutique, touchez surtout la section
 * "PRODUITS" juste en dessous.
 * =========================================================
 */

/* ---------------------------------------------------------
   RÉGLAGES
   --------------------------------------------------------- */
const WEB3FORMS_ACCESS_KEY = "f3287688-963c-47af-bd74-fd052d7ed028";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const SHOP_PHONE = "0780248016";
const SHOP_PHONE_TEL = "tel:0780248016";
const SHOP_WHATSAPP = "https://wa.me/213780248016";

/* ---------------------------------------------------------
   PRODUITS
   - code   : le nom / code affiché
   - photos : liste des images dans le dossier images/
   - colors : liste des couleurs (nom + valeur CSS)
   - sizes  : tailles disponibles pour CE vêtement
   - price  : prix en DA (laisser "" pour ne rien afficher)
   --------------------------------------------------------- */
const PRODUCTS = [
  {
    code: "HH008",
    photos: ["images/HH008/1-1.PNG", "images/HH008/1-2.PNG", "images/HH008/1-3.PNG", "images/HH008/1-4.PNG", "images/HH008/1-5.PNG"],
    colors: [
      { name: "Noir",  value: "#1c1c1c" },
      { name: "Blanc", value: "#f3eeea" },
      { name: "Bleu",  value: "#6f8fae" },
      { name: "Café",  value: "#7a5a42" }
    ],
    sizes: ["Taille unique"],
    price: ""
  },
  {
    code: "K557",
    photos: ["images/K557/3-1.jpg", "images/K557/3-2.jpg", "images/K557/3-3.jpg", "images/K557/3-4.jpg", "images/K557/3-5.jpg"],
    colors: [
      { name: "Noir",        value: "#1c1c1c" },
      { name: "Abricot",     value: "#e8c7a8" },
      { name: "Café clair",  value: "#c8a88a" },
      { name: "Blanc cassé", value: "#f1e9df" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "W8256",
    photos: ["images/W8256/4-1.jpg", "images/W8256/4-2.jpg", "images/W8256/4-3.jpg", "images/W8256/4-4.jpg", "images/W8256/4-5.jpg"],
    colors: [
      { name: "Noir et blanc", value: "linear-gradient(135deg, #1f1f1f 0 50%, #f3eeea 50% 100%)" },
      { name: "Rose",          value: "#d8a7b6" },
      { name: "Vert",          value: "#7e9a7a" },
      { name: "Beige",         value: "#d8c7ae" },
      { name: "Blanc",         value: "#f3eeea" },
      { name: "Violet",        value: "#8a6a93" }
    ],
    sizes: ["S", "M", "L", "XL"],
    price: ""
  },
  {
    code: "MS-03",
    photos: ["images/MS-03/6-1.jpg", "images/MS-03/6-2.jpg", "images/MS-03/6-3.jpg", "images/MS-03/6-4.jpg", "images/MS-03/6-5.jpg", "images/MS-03/6-6.jpg", "images/MS-03/6-7.jpg"],
    colors: [
      { name: "Abricot", value: "#e8c7a8" },
      { name: "Rouge",   value: "#c44747" },
      { name: "Café",    value: "#7a5a42" },
      { name: "Noir",    value: "#1c1c1c" },
      { name: "Blanc",   value: "#f3eeea" }
    ],
    sizes: ["Taille unique"],
    price: ""
  },
  {
    code: "OSM016",
    photos: ["images/OSM016/7-1.jpg", "images/OSM016/7-2.jpg", "images/OSM016/7-3.jpg", "images/OSM016/7-4.jpg", "images/OSM016/7-5.jpg"],
    colors: [
      { name: "Bordeaux", value: "#6f2f3a" },
      { name: "Marron",   value: "#6b4a36" },
      { name: "Camel",    value: "#c79a67" },
      { name: "Noir",     value: "#1c1c1c" }
    ],
    sizes: ["S/M", "L/XL"],
    price: ""
  },
  {
    code: "QF9026",
    photos: ["images/QF9026/11-1.jpg", "images/QF9026/11-2.jpg", "images/QF9026/11-3.jpg"],
    colors: [
      { name: "Blanc", value: "#f3eeea" },
      { name: "Beige", value: "#d8c7ae" },
      { name: "Noir",  value: "#1c1c1c" }
    ],
    sizes: ["Taille unique
