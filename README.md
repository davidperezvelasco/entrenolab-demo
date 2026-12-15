# TrainLab — demo estática

Demo pública de **TrainLab**, una aplicación para entrenadores de fútbol: pizarra táctica, biblioteca de ejercicios, sesiones, plantilla, partidos, economía y vídeos.

**URL:** <https://davidperezvelasco.github.io/entrenolab-demo/>

> Este repositorio contiene solo el artefacto estático de demostración. La aplicación comercial y su código fuente viven en el repositorio privado `EntrenoLab-Comercial`. El nombre del repositorio y la URL de GitHub Pages conservan todavía el identificador anterior `entrenolab-demo`.

## Qué se puede probar

- Registro e inicio de sesión local y creación de un equipo.
- Inicio con asistencia, forma reciente, próxima sesión, próximo partido y pendientes.
- Pizarra táctica con campos, formaciones, jugadores, material, dibujo, fases y exportación PNG.
- Biblioteca de ejercicios y sesiones con bloques, orden, asistencia e impresión/PDF del navegador.
- Plantilla, partidos con resultado y asistencia, multas/pagos/gastos y vídeos locales con marcadores.
- Ajustes con varios equipos, cambio de equipo y eliminación de cuenta.

En esta build de demostración la cuenta y los datos se guardan **solo en el navegador** (localStorage e IndexedDB). No hay backend conectado, no se envía información a ningún servidor y no se incluyen datos reales de menores ni de clubes. Para empezar de cero, elimina la cuenta desde Ajustes o borra los datos del sitio en el navegador.

Las páginas legales son plantillas de piloto y no constituyen documentos definitivos de venta.

## Capturas

Generadas con un script Playwright reproducible sobre la app actual, con datos sintéticos, a 1280 px y 390 px.

| Pantalla | Escritorio (1280) | Móvil (390) |
| --- | --- | --- |
| Acceso | [1280-00-acceso.png](capturas/1280-00-acceso.png) | [390-00-acceso.png](capturas/390-00-acceso.png) |
| Inicio | [1280-01-inicio.png](capturas/1280-01-inicio.png) | [390-01-inicio.png](capturas/390-01-inicio.png) |
| Sesiones | [1280-02-sesiones.png](capturas/1280-02-sesiones.png) | [390-02-sesiones.png](capturas/390-02-sesiones.png) |
| Sesión | [1280-03-sesion.png](capturas/1280-03-sesion.png) | [390-03-sesion.png](capturas/390-03-sesion.png) |
| Pizarra | [1280-04-pizarra.png](capturas/1280-04-pizarra.png) | [390-04-pizarra.png](capturas/390-04-pizarra.png) |
| Biblioteca | [1280-05-biblioteca.png](capturas/1280-05-biblioteca.png) | [390-05-biblioteca.png](capturas/390-05-biblioteca.png) |
| Plantilla | [1280-06-plantilla.png](capturas/1280-06-plantilla.png) | [390-06-plantilla.png](capturas/390-06-plantilla.png) |
| Partidos | [1280-07-partidos.png](capturas/1280-07-partidos.png) | [390-07-partidos.png](capturas/390-07-partidos.png) |
| Economía | [1280-08-economia.png](capturas/1280-08-economia.png) | [390-08-economia.png](capturas/390-08-economia.png) |
| Vídeos | [1280-09-videos.png](capturas/1280-09-videos.png) | [390-09-videos.png](capturas/390-09-videos.png) |
| Ajustes | [1280-10-ajustes.png](capturas/1280-10-ajustes.png) | [390-10-ajustes.png](capturas/390-10-ajustes.png) |

![Inicio en escritorio](capturas/1280-01-inicio.png)

![Pizarra en móvil](capturas/390-04-pizarra.png)

## Publicación

El contenido de la raíz se publica en GitHub Pages desde la rama `main`. `404.html` es una copia de `index.html` para que las rutas internas de la aplicación funcionen al entrar directamente o al recargar.
