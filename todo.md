# Registro de acciones — Checkmate

Fecha: 2026-05-15

Resumen de acciones realizadas durante la sesión:

- Creado `TODO.md` en la raíz del repositorio con las tareas solicitadas (intervalos, Node LTS, dependencias, linter) y pasos sugeridos.
- Actualizada la validación del intervalo mínimo en `client/src/Validation/monitor.ts` de 15000 ms (15s) a 1000 ms (1s).
- Añadidas opciones de frecuencia en el formulario de creación de monitores en `client/src/Pages/CreateMonitor/index.tsx`: 1s, 2s, 5s, 10s (manteniendo las opciones previas).
- Añadidas traducciones para las nuevas opciones en `client/src/locales/en.json` y `client/src/locales/es.json`.
- Marcada la tarea "Revisar intervalos de consulta" como completada en la lista de TODO interna.
- Actualizada la base a Node 24.15 en `server/package.json`, Dockerfiles, documentación y workflows de CI.
- Creado el flujo local multiarch para `server` y `dist-mono`, con `docker compose` validado en ARM.
- Añadido `apt-get upgrade -y` en los Dockerfiles de servidor para mantener las capas base al día al construir imágenes.

Archivos modificados (resumen):

- `TODO.md` (nuevo)
- `todo.md` (este archivo, nuevo)
- `client/src/Validation/monitor.ts` (validación `interval`)
- `client/src/Pages/CreateMonitor/index.tsx` (selector de frecuencias)
- `client/src/locales/en.json` (nuevas claves de frecuencia)
- `client/src/locales/es.json` (nuevas claves de frecuencia)

Próximos pasos sugeridos:

- Ejecutar la aplicación en local y probar la creación/edición de monitores con intervalos de 1s/2s/5s/10s.
- Actualizar el resto de archivos de locales si quieres soporte completo en todos los idiomas.
- Proceder con la tarea 2: actualizar Node a la última LTS.

Tareas (estado)

- [x] Revisar intervalos de consulta — validación y UI actualizadas (1s,2s,5s,10s).
- [x] Actualizar Node a LTS — completado (Node 24.15 en `server/package.json`, Dockerfiles y workflows).
- [x] Probar despliegue local multiarch — completado (stack `server` y `dist-mono` validado en ARM).
- [x] Actualizar dependencias base — completado (actualización de paquetes base en Dockerfiles de servidor).
- [ ] Revisiones de linter — pendiente.
- [x] Registrar acciones en `todo.md` — completado (este fichero).

Propuestas de mejora (priorizadas)

1. CI Caching: añadir cache para `node_modules` y cache para `docker buildx` en workflows (reduce tiempos de CI).
2. Dockerfile lint: ejecutar `hadolint` en CI y fallar job si hay errores críticos.
3. ESLint/Prettier en CI: checks en PRs y job opcional de autofix.
4. Escaneo de imágenes con Trivy: añadir job que escanee imágenes antes o después del push y falle si hay vulnerabilidades HIGH/CRITICAL.
5. Etiquetado de imágenes: publicar `:latest`, `:version` y `:sha` (short) y crear manifest multi-arch.
6. Dependabot: habilitar `dependabot.yml` para `npm` y GitHub Actions updates.
7. Smoke tests en CI: job ligero que levanta contenedores y hace un healthcheck HTTP básico.
8. Releases automáticas: introducir `semantic-release` o `release-drafter` para changelogs y tags.
9. Optimizar Dockerfiles: usar usuario no-root, minimizar capas, remover dependencias de build en runtime.
10. Governance: añadir `CODEOWNERS`, recomendaciones de branch protection y checklist de PR.
11. Documentación: pasos para crear PAT para GHCR y permisos (añadido en `.github/workflows/README.md`).
12. Auditoría de dependencias: `npm audit` + plan de upgrades/pins.

Prioridad sugerida para implementación:
- Corto plazo: 1,2,4 (cache, hadolint, trivy)
- Medio plazo: 3,5,6,7 (lint CI, tagging, dependabot, smoke tests)
- Largo plazo: 8,9,10,12 (releases, optimizaciones, governance, audit)
