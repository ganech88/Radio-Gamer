# CLAUDE.md

## Proyecto

**Radio Gamer** es un stream overlay para Twitch, optimizado para OBS Studio a 1920x1080px. Muestra una galeria rotativa de juegos, reloj en vivo, visualizador de audio y area de chat.

Canal: [twitch.tv/ganech88](https://twitch.tv/ganech88)

## Como usar

1. **En navegador**: abrir `index.html` directamente
2. **En OBS Studio**: agregar como Browser Source con resolucion 1920x1080

## Estructura

```
index.html          — HTML (solo estructura, sin logica ni estilos)
css/overlay.css     — Estilos + animaciones CSS
js/config.js        — Configuracion de juegos (GAMES array) y constantes
js/overlay.js       — Logica: galeria, reloj, particulas, visualizer
stream_overlay.html — Version original monolitica (legacy)
```

## Agregar o modificar juegos

Editar el array `GAMES` en `js/config.js`:

```js
{
  title: "Nombre del Juego",
  genre: "Genero",
  image: "https://url-de-imagen.jpg"  // o null para usar fallback
  fallbackColor: "linear-gradient(...)" // opcional
}
```

Las imagenes de Steam usan el formato:
`https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/{APP_ID}/header.jpg`

## Constantes configurables (js/config.js)

| Constante | Default | Descripcion |
|-----------|---------|-------------|
| `SLIDE_DURATION` | 8000 | Milisegundos entre slides |
| `VISUALIZER_BAR_COUNT` | 20 | Barras por visualizador |
| `PARTICLE_COUNT` | 15 | Particulas flotantes |

## Stack

- HTML5 + CSS3 + Vanilla JavaScript (ES6+)
- Google Fonts: Orbitron (display), Inter (body)
- Sin dependencias ni build system
