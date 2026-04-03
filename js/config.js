// ============================================
//  CONFIGURACION DE JUEGOS
//  Para agregar/quitar juegos, edita este array.
//  Para imagenes locales usa: "games/mi-imagen.jpg"
//  Para URLs externas usa la URL completa.
//  Para juegos sin imagen, usa image: null y fallbackColor.
// ============================================
const GAMES = [
  {
    title: "NieR: Automata",
    genre: "Action RPG",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/524220/header.jpg"
  },
  {
    title: "Final Fantasy VII Remake",
    genre: "JRPG",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2362030/header.jpg"
  },
  {
    title: "Persona 3 Reload",
    genre: "JRPG",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg"
  },
  {
    title: "Persona 4 Golden",
    genre: "JRPG",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1113000/header.jpg"
  },
  {
    title: "Persona 5 Royal",
    genre: "JRPG",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg"
  },
  {
    title: "Final Fantasy X / X-2",
    genre: "JRPG",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359870/header.jpg"
  },
  {
    title: "Mega Man 11",
    genre: "Action Platformer",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/742300/header.jpg"
  },
  {
    title: "Mega Man X Legacy Collection",
    genre: "Action Platformer",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/743890/header.jpg"
  },
  {
    title: "The Legend of Zelda",
    genre: "Action Adventure",
    image: null,
    fallbackColor: "linear-gradient(135deg, #1a5c1a 0%, #2d8a2d 40%, #f5c518 100%)"
  },
  {
    title: "Expedition 33",
    genre: "RPG",
    image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2424000/header.jpg"
  }
];

// Duracion de cada slide en milisegundos
const SLIDE_DURATION = 8000;

// Cantidad de barras del visualizer
const VISUALIZER_BAR_COUNT = 20;

// Cantidad de particulas flotantes
const PARTICLE_COUNT = 15;
