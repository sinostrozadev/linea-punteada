# Notas — bolivia-puerto-arica (C, mié 09-12 18:00)

- **Fórmula: `clasica`, no `directa`.** El zod de `directa` corta en 230 palabras y la C pide 270–330; la única fórmula que el
  esquema acepta a ese largo es `clasica` (300–480), que además exige: una escena `mito`, un `giro` que empiece con
  "Y aquí está el giro", `hoy` al final y `fuenteEnVoz`. Por eso el guion tiene exactamente 300 palabras (mínimo de clasica,
  dentro de 270–330) y:
  - la escena `mito` está redactada como hecho plano, sin "dicen que" ni "la verdad es más rara";
  - el giro arranca con "Y aquí está el giro:" (andamiaje que el brief prohíbe, pero el esquema lo exige). Si se quiere quitar,
    hace falta un tercer valor de `formula` (p. ej. `larga`) en `src/plantillas/comun/guion.ts`; no lo toqué (fuera de mi carpeta).
- `vozRitmo` +12 %: ~132 s estimados a ritmo base → ~118 s reales.
- **Video de 1925** (`File:Tacna y Arica (1925).webm`, dominio público, 61 min): `desdeSeg: 300` elegido a ciegas; revisar el
  extracto con `npx tsx scripts/videos.mts bajar "File:Tacna y Arica (1925).webm" --desde 300 --dur 5` antes del render
  (si cae en un intertítulo, mover `desdeSeg`). El pie dice "FILME DE 1925": no se presenta como 1904.
- Cifras: "tres de cada cuatro toneladas" es estimación de prensa (DF 2025: 75 %; Mundo Marítimo 2023: 76 %; Los Tiempos: 81 %);
  "más de un millón de toneladas" es la cifra oficial boliviana (ASP-B 2024: 1.200.807 t). Miden cosas distintas (total del
  puerto vs carga gestionada por ASP-B), por eso no se combinan.
- Almacenaje gratuito: las fuentes discrepan en los plazos (365/60 días, en un sentido u otro) → la voz no da días.

- Ronda 2: cambios del revisor aplicados salvo el giro y la escena `mito` (los mantiene el orquestador, AVISO 2 del BRIEF).
  El filme de 1925 lleva pie "PROPAGANDA CHILENA · 1925"; sigue pendiente revisar `desdeSeg: 300`.
