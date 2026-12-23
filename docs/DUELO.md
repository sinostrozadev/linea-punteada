# Duelo por rounds (desde 2026-12-22)

Dos países, un marcador y un documento por punto. Vale en el Short (`frontera`) y en el `largo`. Código: `src/plantillas/comun/duelo.ts`
(contrato, tiempos, SFX) y `comun/visuales/Marcador.tsx` (capas). Modelos: `contenido/borradores/{frontera,largo}-duelo-peru-chile.json`.

- `props.duelo = { a: { pais: "PE", nombre: "PERÚ" }, b: { pais: "CL", nombre: "CHILE" } }`. Países: CL, AR, BO, PE.
- En el Short cada round empieza en la escena con `round: "LA PAPA"`. En el largo, cada capítulo es un round (sin `siguiente`).
- `punto: { para: "a" | "b" | "ambos" | "publico", en: "Punto", texto: "≤ 34 caracteres" }`: suma en esa palabra.
- `habla: "a" | "b"`: la línea la dice la bandera, con otra voz sintética. Es un personaje: resume la postura del país. Una cita real se
  atribuye en la línea del narrador ("eso lo dijo de verdad, en 2008…").
- Reglas que exige el validador: el marcador termina en EMPATE y el último punto es `publico`. El canal no declara ganador.
- Reglas del guion: cada punto tiene fuente en `contenido/verificaciones/`; ninguna batalla ni muerto vale un punto; si un tercer país
  comparte el hecho (Bolivia y el Titicaca), se dice.
- Duración del largo: más de 8:00 y hasta 630 s desde el segundo duelo (el validador acepta desde 330 s). Umbrales y cómo revertir: `docs/DECISIONES.md` 2026-12-22 y 23.
- **Fotos con marcador:** en 16:9 las fotos "contenido" van debajo del marcador (`arriba` en `Medios.tsx`). Mirar las hojas de `fotogramas.yml` antes de
  mandar la pieza a `contenido/semana/`: el 22-12 el marcador tapaba las caras de Grau y Cochrane y ningún validador lo vio.
- **Mapa actual, hecho antiguo:** si el lugar cambió de país, la etiqueta lo dice ("IQUIQUE · PERÚ EN 1879").
- **Descripción:** tope de 4.900 bytes. Máximo unas 17 fuentes con texto corto, para que quepan todos los créditos CC BY.
