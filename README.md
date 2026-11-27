# Convivencia 360 · Presentación interactiva

Experiencia web de **14 escenas** con personajes 3D, motion design y un **recorrido animado de un caso** (escena 8) del anteproyecto *“Desarrollo de un sistema de información web para la gestión y seguimiento de casos de bienestar y convivencia estudiantil en instituciones educativas”* (Universidad Católica de Pereira, octubre de 2026).

Autores: Sebastián Patiño, Kevin Quiroga y Sophia Vanegas.

## Tecnologías

React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion (Framer Motion) · Lucide React · SVG y Canvas animados. Los personajes y escenarios son ilustraciones vectoriales propias animadas con CSS y Motion; la profundidad 3D se logra con perspectiva CSS, sin Three.js, para mantener la carga ligera.

Paleta clara (marfil, azul marino, azul, teal y salvia) tomada de la imagen de referencia. La versión oscura anterior quedó en la etiqueta git `v1-oscura`.

## Ejecutar en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev        # servidor de desarrollo en http://localhost:5173
npm run build      # verificación de tipos + compilación en dist/
npm run preview    # sirve la compilación de producción
```

## Controles

| Acción | Teclado / ratón |
| --- | --- |
| Siguiente / anterior paso | `→` `←`, `Espacio`, botones inferiores o deslizar en móvil (cada escena se construye por pasos) |
| Saltar de escena | `RePág` / `AvPág` |
| Primera / última | `Inicio` / `Fin` |
| Índice de secciones | `M` o el botón de cuadrícula |
| Pantalla completa | `F` o el botón de expandir |
| Cerrar paneles | `Esc` |

Cada diapositiva tiene su URL (`/#/01` … `/#/15`), así que recargar mantiene la escena actual.

## Estructura

```
src/
  App.tsx                    controlador global (navegación, escenario 16:9, transiciones)
  components/
    animations/              revelado por máscara, conteo, luces y partículas ambientales
    navigation/              barra de progreso, controles, índice
    transitions/             transiciones de cámara entre escenas
    ui/                      encabezado de escena y notas de fuente
  data/                      guion, módulos del alcance, bibliografía
  hooks/                     navegación, escala del escenario, pantalla completa
  components/illustrations/  personajes, colegio, oficina y expediente (SVG animado)
  simulator/                 escena 3D y datos ficticios del recorrido de un caso
  three/                     motor 3D: personajes, colegio, oficina y escenas (React Three Fiber)
  slides/Slide01…Slide15.tsx una escena por componente
  styles/index.css           tema (paleta y tipografías)
```

El escenario se diseña a 1920×1080 y se escala para mantener la proporción 16:9 en cualquier pantalla. Se respeta la preferencia del sistema de movimiento reducido.

## Despliegue

Configurado para Vercel (`vercel.json`): `npm run build`, salida en `dist/`.

## Recorrido de un caso (escena 8)

Historia animada en 3D, en seis pasos, de un caso ficticio que atraviesa los módulos del alcance: reporte, clasificación normativa, asignación de responsables, seguimiento, alerta y escalamiento, cierre e indicadores. Los datos son ficticios e ilustrativos.

## Nota de contenido

Todo el contenido proviene del documento del anteproyecto. Las cifras de contexto (SIUCE, Procuraduría, Secretaría de Educación) y los resultados de antecedentes se presentan con su fuente y no se atribuyen al sistema propuesto. El apartado 4.6 del documento repite la descripción de Reportes e Indicadores; la presentación lo señala y solo muestra las notificaciones y alertas respaldadas en los apartados 4.1 y 4.4.
