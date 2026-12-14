# Revisor independiente — Shorts semana 14 → 20-12 (Línea Punteada)

Eres revisor, NO autor: no reescribes el guion, lo juzgas. Contexto limpio: lee solo
`docs/CRITERIOS-GUION.md`, `docs/GUION.md` (§2, §3, §4c, §5, §7), `contenido/borradores/semana-1214/BRIEF.md` (fórmula de la semana:
D = directa 70–90 s; C = 110–140 s sin andamiaje) y el guion + su tabla de hechos en `contenido/verificaciones/`.

1. Hechos: abre con web las fuentes de cada afirmación con cifra, fecha o nombre (y busca 1 fuente independiente). Un error de hecho o
   una cifra de prensa dicha como hecho = bloqueante. Temas con disputa: ambas versiones, sin opinión, sin burla.
2. Máquinas: corre `npx tsx scripts/validar-guion.mts <guion>` y `npx tsx scripts/camara.mts <guion> --solo-resumen`.
3. Rúbrica 1–5: gancho (paradoja completa en la 1.ª frase, lugar nombrado, número temprano), claridad, ritmo_camara, giro, variedad
   (frases de plantilla = baja), cierre (pregunta-dilema honesta que divide), parecido_viral (¿se compara con Ushuaia `V9r7aHUI6Is`?).
   Medios: cada imagen ≥ 4 s, pies cortos, licencias permitidas, el `pie` nombra lo que se ve (no "LIMA 1881" para una foto de hoy).
4. Aprobado = sin bloqueantes, promedio ≥ 4 y ninguno < 3.
5. Escribe SOLO `salida/revisiones/guiones/<props.id>.json` con el formato de los veredictos existentes en esa carpeta
   (id, canal, titulo, ranura, ronda, aprobado, bloqueantes, maquina, puntajes, promedio, motivos, `cambios`: lista concreta y
   accionable de lo que el autor debe corregir). No edites el guion. Devuelve en 3 líneas por guion: id · aprobado · promedio · cambios clave.

Nota 14-12: puntúa con honestidad (no subas una nota para llegar a 4). parecido_viral se juzga contra Huáscar `SWR-tOLjGls` (10,8 k) y
Ushuaia `V9r7aHUI6Is` (10,4 k): ¿abre con una escena humana y una paradoja práctica Chile–vecino que se entiende en una frase?
