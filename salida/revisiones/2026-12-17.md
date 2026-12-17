# Revisión 2026-12-17 · ritual del jueves en la nube (semana 21 → 27-12) · BLOQUEADO POR RED

## Detectado
- **La sesión en la nube no tiene acceso a la web.** El proxy rechaza con HTTP 403 ("this session's network settings don't allow this
  host") memoriachilena.gob.cl, commons.wikimedia.org, es.wikipedia.org, bcn.cl, icj-cij.org, latercera.com, inym.org.ar, bcr.com.ar,
  google.com. WebFetch da ENOTFOUND. Solo responden GitHub (api.github.com, raw.githubusercontent.com) y los resúmenes de WebSearch.
- Sin abrir fuentes no se cumple "cada hecho verificado con fuente primaria" ni la comprobación de fotos en Commons, y el revisor
  independiente tampoco puede verificar. Regla del ritual: "Sin web o una fuente caída: esa afirmación no entra" → **0 guiones aprobados**.
- Se lanzaron 15 autores (13 Shorts, tráiler y largo); el primero en terminar reportó el bloqueo y se detuvieron todos sin dejar archivos.
- Métricas (api.json 17-12): 201 suscriptores (meta 1.000), 5 h de largos en 365 días (meta 4.000), 136.910 vistas de Shorts en 90 días.
  Últimos 7 días publicados: Gracias a la vida 11.003 (12:00, D) · Perú muelle en Arica 2.711 a 1 día (18:00) · Grau y Prat 1.776 ·
  Eiffel en Arica 1.456 · Copa América 1.410 · Libros de Lima 1.333 (58,7 % visto) · Covadonga 43 (recién publicado).
  Mejor: Gracias a la vida (obra chilena que hizo famosa una argentina: el patrón "objeto de un país en manos del otro", 36 comentarios).
  Peor de los maduros: Libros de Lima (tema de devolución ya cerrado, sin dilema vivo).
- **Lectura del A/B de duración (pre-registrada para hoy, DECISIONES 07-12):** semana 07 → 14-12, ≥ 72 h. Mediana 12:00 directa = 1.496
  (8 piezas); 18:00 clásica = 1.568 (7 piezas, sin el tráiler). Razón 1,05×, bajo el umbral de 1,3× → **los Shorts quedan en directa**.

## Mejorado
- Nada publicado. Se dejó escrita la lectura del A/B y el plan de temas de la semana (abajo) para que la sesión que retome no lo rehaga.

## Herramientas exploradas
- Prueba de red de la sesión (curl a 9 dominios): solo GitHub pasa.

## Agregado
- `docs/DECISIONES.md`: lectura del A/B (directa en todos los Shorts) y el bloqueo de red del ritual en la nube.
- `docs/PLAN-SEMANAL.md`: sección de la semana 21 → 27-12 con las 15 ranuras **vacías** y los temas propuestos.

## Pendiente
- **URGENTE (Santiago):** la semana 21 → 27-12 no tiene ningún guion. Hay que correr el ritual en una sesión con web: local, o cambiar
  la política de red del entorno de la rutina "LP · ritual del jueves" a acceso completo (o permitir al menos memoriachilena.gob.cl,
  bcn.cl, commons.wikimedia.org, upload.wikimedia.org, *.wikipedia.org, icj-cij.org, gob.cl, gob.pe, argentina.gob.ar, la prensa de
  Chile, Perú, Argentina y Bolivia). Plazo: los Shorts del lun 21-12 12:00 necesitan estar en `contenido/semana/` con ≥ 150 min de
  margen para el render (idealmente antes del dom 20-12).
- Carátula del largo: no se pidió (no hay largo aprobado).
- Plan B: no existe ninguna pieza aprobada sin fecha en reserva (todas las aprobadas del 14-12 ya están programadas).

## Cumplimiento
- No se produjo ni subió nada; no hay guiones sin verificar en el repo. Ninguna afirmación de hecho entró sin fuente abierta.
