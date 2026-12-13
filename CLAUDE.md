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

## Contexto de trabajo e historico

Seccion agregada el 13/12/2026. Este repositorio es publico: aca no van claves ni datos de personas.

Como leerla:

- Sin marca: verificado el 13/12/2026 contra los archivos y el historial de git.
- **(notas)**: viene de notas de sesiones anteriores o de lo que dijo Tolma; no esta verificado.

### Estado del repo

- El repo tiene un solo commit, del 03/04/2026: el overlay de Twitch separado en modulos (`index.html`, `css/overlay.css`, `js/config.js`, `js/overlay.js`).
- No hay build ni despliegue: son archivos estaticos que se abren en OBS como Browser Source.
- `AGENTS.md` no habla de este proyecto: es el texto de un plugin de herramientas de codigo. No tomarlo como reglas de Radio Gamer.
- **(notas)** El trabajo posterior a abril no esta subido aca: vive en la compu de Tolma. Antes de cambiar algo, pedir que se suba esa version. Editar sobre lo que hay en GitHub pisaria meses de trabajo.

### Lo que falta subir (notas)

- Un modo radio 24/7 (`radio.html`, `js/radio.js`, `css/radio.css`) con una tarjeta de "sonando ahora". La fuente se elige con `RADIO_SOURCE` en `js/config.js`: una playlist de YouTube o SoundCloud. `RADIO_YT_PLAYLISTS` es una lista de playlists que rotan.
- La galeria rediseñada: cada juego de `GAMES` lleva el `appid` de Steam (fondo difuminado y caratula); los que no estan en Steam usan `monogram` y `fallbackColor`.
- OBS quedo con un perfil y una escena propios para la radio, aparte del perfil de Twitch.

### Decisiones y motivos (notas)

- La radio suena 24 horas con musica de videojuegos, y la idea es transmitir a la vez en Kick, YouTube y Twitch.
- Octubre de 2026: la radio sigue reproduciendo una playlist de YouTube, no archivos locales. El fondo es un video en loop y la galeria de juegos se integra a la tarjeta de "sonando ahora".
- 23/10/2026: Tolma genera sus propios temas y videos cortos de personajes. Los videos van en loop en un recuadro central, con un reproductor que pasa las canciones.
- Se dejo el lofi por versiones en piano: con el beat lofi la melodia original se perdia.
- Regla del recuadro: cuando suena un tema de una franquicia, se ve el loop de ese personaje. El resto puede ir al azar.

### Trampas (notas)

- En el navegador interno de OBS, muchos slides con blur apilados congelan la imagen. Los slides inactivos llevan `visibility: hidden` ademas de `opacity: 0`.

### Pendientes

- Subir a este repo la version actual que esta en la compu de Tolma.
- Poner al dia la parte de arriba de este archivo, que todavia describe solo el overlay de Twitch.
